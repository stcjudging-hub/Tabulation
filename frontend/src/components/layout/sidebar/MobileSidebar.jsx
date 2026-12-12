import { useEffect, useRef } from 'react';
import SidebarContent from './SidebarContent';

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Off-canvas navigation drawer for phones. Backdrop, close button, Escape,
 * focus trap + focus restore to the opener, and background scroll lock.
 */
export default function MobileSidebar({ open, onClose, openerRef, ...rest }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const opener = openerRef?.current;
    const onKey = (e) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key !== 'Tab') return;
      const els = [...panelRef.current.querySelectorAll(FOCUSABLE)].filter((el) => !el.closest('[inert]'));
      if (!els.length) return;
      const first = els[0], last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      opener?.focus();
    };
  }, [open, onClose, openerRef]);

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-[80] bg-black/40 transition-opacity duration-200 md:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-y-0 left-0 z-[90] w-[min(18rem,85vw)] border-r border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-md)] transition-[transform,visibility] duration-200 ease-out md:hidden ${
          open ? 'visible translate-x-0' : 'invisible -translate-x-full'
        }`}
      >
        <SidebarContent collapsed={false} onClose={onClose} closeRef={closeRef} {...rest} />
      </aside>
    </>
  );
}
