import { useRef } from 'react';
import { AdminSidebar, MobileSidebar, useSidebar, useInstitutionName } from '../components/layout/sidebar/index.js';
import { MobileTopBar } from '../components/layout/MobileTopBar';
import { useTheme } from '../context/ThemeContext';
import { useContestContext } from '../context/ContestContext';
import { usePresence } from '../hooks/usePresence';

// Shared admin workspace: sidebar (rail / expanded / drawer) + content area.
// Active navigation comes from the router, so pages no longer pass it in
// (activeNav / setActiveNav / drawerActiveNav / activeSettings are accepted for
// backwards compatibility and ignored).
export default function AdminLayout({ wide = false, children }) {
  usePresence('admin');
  const { dark, setDark } = useTheme();
  const { contestName } = useContestContext();
  const institutionName = useInstitutionName();
  const sb = useSidebar();
  const openerRef = useRef(null);

  const shared = {
    activeItem: sb.activeItem,
    activeGroupId: sb.activeGroupId,
    contestName,
    institutionName,
    dark,
    setDark,
    onNavigate: sb.closeMobile,
  };

  return (
    <div className="flex min-h-screen bg-[var(--bg)]">
      <AdminSidebar collapsed={sb.collapsed} onToggle={sb.toggleCollapsed} {...shared} />
      <MobileSidebar open={sb.mobileOpen} onClose={sb.closeMobile} openerRef={openerRef} {...shared} />

      <main className="flex min-w-0 flex-1 flex-col">
        <MobileTopBar
          title={sb.activeItem?.label}
          menuOpen={sb.mobileOpen}
          onOpenMenu={sb.openMobile}
          menuRef={openerRef}
        />

        <div
          className={`mx-auto w-full min-w-0 max-w-[1920px] flex-1 px-4 pb-[88px] pt-[72px] md:px-6 md:pb-9 md:pt-9 lg:px-8 2xl:px-10 ${
            wide ? '3xl:max-w-[2560px] 4xl:max-w-[3200px]' : ''
          }`}
        >
          {children}
        </div>
      </main>
    </div>
  );
}
