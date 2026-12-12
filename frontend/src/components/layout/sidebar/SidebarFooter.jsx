import { LogOut, Moon, Sun } from 'lucide-react';
import { logoutRemote, clearAdminSession } from '../../../services/session';
import SidebarTooltip from './SidebarTooltip';
import { ICON_PROPS } from './iconProps';

// Real authenticated admin, as stored by the login flow. Nothing is invented.
function readAdmin() {
  try { return JSON.parse(localStorage.getItem('adminUser') || 'null') || {}; } catch { return {}; }
}
const initials = (name) =>
  String(name || '').trim().split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || 'A';

const row =
  'flex h-10 w-full items-center rounded-md text-[13px] font-medium transition-colors duration-150 ' +
  'text-[var(--text2)] hover:bg-[var(--surface2)] hover:text-[var(--text1)]';

function handleLogout() {
  logoutRemote('admin');       // fire-and-forget; signs out this device only
  clearAdminSession();
  window.location.href = '/login';
}

// Theme toggle + compact account row (initials, name, role, sign out).
export default function SidebarFooter({ collapsed, dark, setDark }) {
  const admin = readAdmin();
  const name = admin.name || 'Administrator';
  const ThemeIcon = dark ? Moon : Sun;
  const themeLabel = dark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <div className="space-y-1 border-t border-[var(--border)] p-3">
      <SidebarTooltip label={themeLabel} enabled={collapsed}>
        <button
          type="button"
          onClick={() => setDark(!dark)}
          aria-pressed={!!dark}
          aria-label={themeLabel}
          className={`${row} ${collapsed ? 'justify-center' : 'gap-3 px-3'}`}
        >
          <ThemeIcon {...ICON_PROPS} className="shrink-0" />
          {!collapsed && <span className="truncate">{dark ? 'Dark mode' : 'Light mode'}</span>}
        </button>
      </SidebarTooltip>

      <div className={`flex items-center ${collapsed ? 'flex-col gap-1' : 'gap-2.5 px-1 pt-1'}`}>
        <span
          aria-hidden="true"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent-lt)] text-xs font-semibold text-[var(--accent)]"
          title={collapsed ? name : undefined}
        >
          {initials(name)}
        </span>
        {!collapsed && (
          <div className="min-w-0 flex-1 leading-tight">
            <div className="truncate text-[13px] font-medium text-[var(--text1)]" title={name}>{name}</div>
            <div className="text-[11px] text-[var(--text3)]">Administrator</div>
          </div>
        )}
        <SidebarTooltip label="Sign out">
          <button
            type="button"
            onClick={handleLogout}
            aria-label="Sign out"
            className="flex h-8 w-8 items-center justify-center rounded-md text-[var(--text3)] transition-colors duration-150 hover:bg-[var(--red-lt)] hover:text-[var(--red)]"
          >
            <LogOut {...ICON_PROPS} />
          </button>
        </SidebarTooltip>
      </div>
    </div>
  );
}
