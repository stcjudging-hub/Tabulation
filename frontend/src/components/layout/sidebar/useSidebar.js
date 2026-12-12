import { useCallback, useEffect, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { findActive } from './navConfig';

const KEY = 'admin.sidebar.collapsed';   // non-sensitive UI preference only
export const MOBILE_MAX = 768;           // < 768px  → off-canvas drawer
const AUTO_COLLAPSE_MAX = 1280;          // 768–1279 → icon rail unless the user chose

const readPref = () => {
  try { const v = localStorage.getItem(KEY); return v === null ? null : v === '1'; } catch { return null; }
};

// Sidebar state: responsive mode, persisted collapse preference, mobile drawer,
// and the router-derived active item/group.
export function useSidebar() {
  const [width, setWidth] = useState(() => window.innerWidth);
  const [pref, setPref] = useState(readPref);          // null = follow viewport default
  // The drawer is open only for the navigation entry it was opened on, so any
  // route change (even to the same URL) closes it without an effect.
  const [openFor, setOpenFor] = useState(null);
  const location = useLocation();
  const [params] = useSearchParams();

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const isMobile = width < MOBILE_MAX;
  const collapsed = !isMobile && (pref ?? width < AUTO_COLLAPSE_MAX);

  const toggleCollapsed = useCallback(() => {
    const next = !collapsed;
    setPref(next);
    try { localStorage.setItem(KEY, next ? '1' : '0'); } catch { /* storage unavailable */ }
  }, [collapsed]);

  const mobileOpen = isMobile && openFor === location.key;
  const openMobile  = useCallback(() => setOpenFor(location.key), [location.key]);
  const closeMobile = useCallback(() => setOpenFor(null), []);

  const { item: activeItem, groupId: activeGroupId } = findActive(location.pathname, params.get('tab'));

  return {
    isMobile, collapsed, toggleCollapsed,
    mobileOpen, openMobile, closeMobile,
    activeItem, activeGroupId,
  };
}
