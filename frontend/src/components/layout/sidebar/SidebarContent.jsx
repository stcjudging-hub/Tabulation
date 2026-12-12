import SidebarHeader from './SidebarHeader';
import CompetitionContext from './CompetitionContext';
import SidebarItem from './SidebarItem';
import SidebarGroup from './SidebarGroup';
import SidebarFooter from './SidebarFooter';
import { NAV } from './navConfig';

/**
 * The one sidebar body, rendered by both the desktop rail and the mobile drawer
 * from the same NAV config. Header and footer stay put; only the nav scrolls.
 */
export default function SidebarContent({
  collapsed = false, activeItem, activeGroupId, contestName, institutionName,
  dark, setDark, onToggle, onClose, closeRef, onNavigate,
}) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <SidebarHeader collapsed={collapsed} onToggle={onToggle} onClose={onClose} closeRef={closeRef} />

      {!collapsed && <CompetitionContext contestName={contestName} institutionName={institutionName} />}

      <nav aria-label="Admin navigation" className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3 py-3">
        {NAV.map((entry) =>
          entry.type === 'group' ? (
            <SidebarGroup
              key={entry.id}
              group={entry}
              activeId={activeItem?.id}
              containsActive={activeGroupId === entry.id}
              collapsed={collapsed}
              onNavigate={onNavigate}
            />
          ) : (
            <SidebarItem
              key={entry.id}
              item={entry}
              active={activeItem?.id === entry.id}
              collapsed={collapsed}
              onNavigate={onNavigate}
            />
          )
        )}
      </nav>

      <SidebarFooter collapsed={collapsed} dark={dark} setDark={setDark} />
    </div>
  );
}
