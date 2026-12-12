import { Menu } from 'lucide-react';

// Phone-only header: opens the navigation drawer and shows the current page.
const MobileTopBar = ({ title, menuOpen = false, onOpenMenu, menuRef }) => (
  <div className="fixed inset-x-0 top-0 z-40 flex items-center gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3 md:hidden">
    <button
      ref={menuRef}
      type="button"
      onClick={onOpenMenu}
      aria-label="Open navigation menu"
      aria-expanded={menuOpen}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface2)] text-[var(--text2)] transition-colors duration-150 hover:bg-[var(--border)]"
    >
      <Menu size={18} strokeWidth={1.75} aria-hidden="true" />
    </button>
    <div className="min-w-0 flex-1 truncate text-sm font-medium text-[var(--text1)]">
      {title || 'Menu'}
    </div>
  </div>
);

export default MobileTopBar;
export { MobileTopBar };
