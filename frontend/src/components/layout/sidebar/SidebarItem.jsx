import { Link } from 'react-router-dom';
import SidebarTooltip from './SidebarTooltip';
import { ICON_PROPS } from './iconProps';

const base =
  'relative flex h-10 w-full items-center rounded-md text-[13px] transition-colors duration-150 ' +
  'text-[var(--text2)] hover:bg-[var(--surface2)] hover:text-[var(--text1)]';
const activeCls =
  'bg-[var(--accent-lt)] !text-[var(--accent)] ' +
  "before:absolute before:left-0 before:top-2 before:bottom-2 before:w-0.5 before:rounded-full before:bg-[var(--accent)]";

/**
 * One navigation link. Renders icon + label, or icon only (with tooltip) when
 * the sidebar is collapsed. `nested` items are indented and use regular weight.
 */
export default function SidebarItem({ item, active, collapsed = false, nested = false, onNavigate }) {
  const Icon = item.icon;
  const iconOnly = collapsed && !nested;
  return (
    <SidebarTooltip label={item.label} enabled={iconOnly}>
      <Link
        to={item.to}
        aria-current={active ? 'page' : undefined}
        aria-label={iconOnly ? item.label : undefined}
        onClick={() => onNavigate?.(item)}
        className={`${base} ${iconOnly ? 'justify-center' : 'gap-3 px-3'} ${nested && !active ? 'font-normal' : 'font-medium'} ${active ? activeCls : ''}`}
      >
        {Icon && !nested && <Icon {...ICON_PROPS} className="shrink-0" />}
        {!iconOnly && <span className="min-w-0 flex-1 truncate">{item.label}</span>}
      </Link>
    </SidebarTooltip>
  );
}
