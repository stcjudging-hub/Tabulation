import {
  LayoutDashboard, Info, UsersRound, ClipboardList, Users, SlidersHorizontal,
  Trophy, ChartNoAxesCombined, Sparkles, History, Settings, Layers, Wrench,
} from 'lucide-react';

// Single source of truth for the admin navigation. The expanded sidebar, the
// collapsed sidebar (tooltips + flyouts) and the mobile drawer all render this.
//
// Item: { id, label, icon, to, tab? }
//   tab  → a Dashboard section (/admin/dashboard?tab=<tab>)
//   else → a route matched by pathname.
// Group: { id, label, icon, children: Item[] }
//
// This only controls what is *shown*. Authorization is enforced by the
// route guards (AdminProtectedRoute) and the backend, never by this list.
const DASH = '/admin/dashboard';

export const NAV = [
  { type: 'item', id: 'overview', label: 'Overview', icon: LayoutDashboard, to: `${DASH}?tab=overview`, tab: 'overview' },
  {
    type: 'group', id: 'competition', label: 'Competition', icon: Layers,
    children: [
      { id: 'contest',     label: 'Contest Info', icon: Info,              to: `${DASH}?tab=contest`,     tab: 'contest' },
      { id: 'contestants', label: 'Contestants',  icon: UsersRound,        to: `${DASH}?tab=contestants`, tab: 'contestants' },
      { id: 'criteria',    label: 'Criteria',     icon: ClipboardList,     to: `${DASH}?tab=criteria`,    tab: 'criteria' },
      { id: 'judges',      label: 'Judges',       icon: Users,             to: `${DASH}?tab=judges`,      tab: 'judges' },
      { id: 'system',      label: 'System',       icon: SlidersHorizontal, to: `${DASH}?tab=system`,      tab: 'system' },
    ],
  },
  {
    type: 'group', id: 'results', label: 'Results', icon: Trophy,
    children: [
      { id: 'leaderboard', label: 'Leaderboard',     icon: Trophy,              to: '/admin/leaderboard' },
      { id: 'agreement',   label: 'Judge Agreement', icon: ChartNoAxesCombined, to: '/admin/agreement' },
    ],
  },
  {
    type: 'group', id: 'administration', label: 'Administration', icon: Wrench,
    children: [
      { id: 'ai',       label: 'AI Prompt', icon: Sparkles, to: `${DASH}?tab=ai`, tab: 'ai' },
      { id: 'history',  label: 'History',   icon: History,  to: '/admin/history' },
      { id: 'settings', label: 'Settings',  icon: Settings, to: '/admin/settings' },
    ],
  },
];

export const flatItems = NAV.flatMap((n) => (n.type === 'group' ? n.children : [n]));

// Active state comes from the router (pathname + ?tab=), never from hardcoded flags.
export function isItemActive(item, pathname, tabParam) {
  if (item.tab) return pathname === DASH && (tabParam || 'overview') === item.tab;
  return pathname === item.to;
}

export function findActive(pathname, tabParam) {
  for (const n of NAV) {
    if (n.type === 'group') {
      const child = n.children.find((c) => isItemActive(c, pathname, tabParam));
      if (child) return { item: child, groupId: n.id };
    } else if (isItemActive(n, pathname, tabParam)) {
      return { item: n, groupId: null };
    }
  }
  return { item: null, groupId: null };
}
