import { useEffect, useLayoutEffect, useRef } from 'react';
import SidebarItem from './SidebarItem';

/**
 * Floating submenu shown beside a collapsed group icon. Click-driven (works on
 * touch), closes on outside click / Escape / navigation, arrow keys move focus,
 * and the panel is clamped to the viewport.
 */
export default function SidebarFlyout({ anchorRef, group, activeId, onClose, onNavigate }) {
  const panelRef = useRef(null);

  // Position beside the anchor, clamped to the viewport (direct DOM write: no extra render).
  useLayoutEffect(() => {
    const a = anchorRef.current?.getBoundingClientRect();
    const el = panelRef.current;
    if (!a || !el) return;
    el.style.top = Math.max(8, Math.min(a.top, window.innerHeight - el.offsetHeight - 8)) + 'px';
    el.style.left = a.right + 8 + 'px';
  }, [anchorRef]);

  // Move focus into the flyout once, when it opens.
  useEffect(() => { panelRef.current?.querySelector('a')?.focus(); }, []);

  useEffect(() => {
    const onDown = (e) => {
      if (panelRef.current?.contains(e.target) || anchorRef.current?.contains(e.target)) return;
      onClose();
    };
    const onKey = (e) => {
      if (e.key === 'Escape') { onClose(); anchorRef.current?.querySelector('button')?.focus(); }
    };
    const onResize = () => onClose();
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [anchorRef, onClose]);

  const onArrow = (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const links = [...panelRef.current.querySelectorAll('a')];
    const i = links.indexOf(document.activeElement);
    const next = e.key === 'ArrowDown' ? (i + 1) % links.length : (i - 1 + links.length) % links.length;
    links[next]?.focus();
  };

  return (
    <div
      ref={panelRef}
      role="group"
      aria-label={group.label}
      onKeyDown={onArrow}
      style={{ position: 'fixed', top: 0, left: 0 }}
      className="z-[100] w-52 max-w-[calc(100vw-5rem)] rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-[var(--shadow-md)]"
    >
      <div className="px-2.5 pb-1 pt-1.5 text-[11px] font-medium text-[var(--text3)]">{group.label}</div>
      {group.children.map((child) => (
        <SidebarItem
          key={child.id}
          item={child}
          nested
          active={child.id === activeId}
          onNavigate={(it) => { onNavigate?.(it); onClose(); }}
        />
      ))}
    </div>
  );
}
