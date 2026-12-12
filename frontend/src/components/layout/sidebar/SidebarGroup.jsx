import { useId, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import SidebarItem from './SidebarItem';
import { ICON_PROPS } from './iconProps';
import SidebarFlyout from './SidebarFlyout';
import SidebarTooltip from './SidebarTooltip';

const headBase =
  'relative flex h-10 w-full items-center rounded-md text-[13px] font-medium transition-colors duration-150 ' +
  'text-[var(--text2)] hover:bg-[var(--surface2)] hover:text-[var(--text1)]';

/**
 * Expandable navigation group.
 *  - expanded sidebar: chevron header + animated child list with a guide line
 *  - collapsed sidebar: icon button that opens a floating flyout
 * A group opens automatically when navigation lands inside it, but never closes
 * on its own while the user is viewing one of its pages.
 */
export default function SidebarGroup({ group, activeId, containsActive, collapsed, onNavigate }) {
  const [state, setState] = useState({ open: containsActive, seen: containsActive });
  const [flyout, setFlyout] = useState(false);
  const anchorRef = useRef(null);
  const panelId = useId();
  const Icon = group.icon;

  // Expand when the route moves INTO this group; never collapse it on its own.
  if (containsActive !== state.seen) {
    setState((s) => ({ open: containsActive ? true : s.open, seen: containsActive }));
  }
  const open = state.open;
  const setOpen = (fn) => setState((s) => ({ ...s, open: typeof fn === 'function' ? fn(s.open) : fn }));
  // Flyout is a collapsed-mode concept.
  if (!collapsed && flyout) setFlyout(false);

  if (collapsed) {
    return (
      <div ref={anchorRef}>
        <SidebarTooltip label={group.label} enabled={!flyout}>
          <button
            type="button"
            aria-haspopup="true"
            aria-expanded={flyout}
            aria-label={group.label}
            onClick={() => setFlyout((v) => !v)}
            className={`${headBase} justify-center ${containsActive ? 'bg-[var(--accent-lt)] !text-[var(--accent)]' : ''}`}
          >
            <Icon {...ICON_PROPS} />
          </button>
        </SidebarTooltip>
        {flyout && (
          <SidebarFlyout
            anchorRef={anchorRef}
            group={group}
            activeId={activeId}
            onClose={() => setFlyout(false)}
            onNavigate={onNavigate}
          />
        )}
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={`${headBase} gap-3 px-3`}
      >
        <Icon {...ICON_PROPS} className="shrink-0" />
        <span className="min-w-0 flex-1 truncate text-left">{group.label}</span>
        <ChevronDown
          size={14}
          aria-hidden="true"
          className={`shrink-0 text-[var(--text3)] transition-transform duration-200 ${open ? '' : '-rotate-90'}`}
        />
      </button>

      <div
        id={panelId}
        className={`grid transition-[grid-template-rows] duration-200 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden" inert={!open}>
          <ul className="ml-[21px] mt-0.5 space-y-0.5 border-l border-[var(--border)] pl-2">
            {group.children.map((child) => (
              <li key={child.id}>
                <SidebarItem item={child} nested active={child.id === activeId} onNavigate={onNavigate} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
