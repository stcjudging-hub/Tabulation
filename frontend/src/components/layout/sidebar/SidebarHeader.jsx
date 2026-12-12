import { PanelLeftClose, PanelLeftOpen, X } from 'lucide-react';
import { APP_NAME } from '../../../config/branding';
import SidebarTooltip from './SidebarTooltip';
import { ICON_PROPS } from './iconProps';

const btn =
  'flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[var(--text3)] ' +
  'transition-colors duration-150 hover:bg-[var(--surface2)] hover:text-[var(--text1)]';

// Application title (text only) + collapse control (desktop) or close (mobile).
export default function SidebarHeader({ collapsed, onToggle, onClose, closeRef }) {
  if (collapsed) {
    return (
      <div className="flex h-14 items-center justify-center border-b border-[var(--border)]">
        <SidebarTooltip label="Expand sidebar">
          <button type="button" onClick={onToggle} aria-label="Expand sidebar" aria-expanded={false} className={btn}>
            <PanelLeftOpen {...ICON_PROPS} />
          </button>
        </SidebarTooltip>
      </div>
    );
  }
  return (
    <div className="flex h-14 items-center justify-between gap-2 border-b border-[var(--border)] pl-4 pr-3">
      <span
        className="min-w-0 truncate text-base font-semibold tracking-tight text-[var(--text1)]"
        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        title={APP_NAME}
      >
        {APP_NAME}
      </span>
      {onClose ? (
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close menu" className={btn}>
          <X {...ICON_PROPS} />
        </button>
      ) : (
        <button type="button" onClick={onToggle} aria-label="Collapse sidebar" aria-expanded className={btn}>
          <PanelLeftClose {...ICON_PROPS} />
        </button>
      )}
    </div>
  );
}
