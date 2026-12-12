import { useRef, useState } from 'react';

// Label shown beside an icon-only control. Fixed-positioned so the sidebar's
// scroll container never clips it. Shown on hover AND keyboard focus.
export default function SidebarTooltip({ label, enabled = true, children, className = '' }) {
  const ref = useRef(null);
  const [pos, setPos] = useState(null);

  const show = () => {
    if (!enabled || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setPos({ top: r.top + r.height / 2, left: r.right + 8 });
  };
  const hide = () => setPos(null);

  return (
    <span
      ref={ref}
      className={`block ${className}`}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}
      {enabled && pos && (
        <span
          role="tooltip"
          style={{ position: 'fixed', top: pos.top, left: pos.left, transform: 'translateY(-50%)' }}
          className="pointer-events-none z-[100] whitespace-nowrap rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-xs font-medium text-[var(--text1)] shadow-[var(--shadow-md)]"
        >
          {label}
        </span>
      )}
    </span>
  );
}
