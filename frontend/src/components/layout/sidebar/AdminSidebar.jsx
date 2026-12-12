import SidebarContent from './SidebarContent';

// Desktop/tablet sidebar: sticky, full-height, expanded (240px) or icon rail (68px).
export default function AdminSidebar({ collapsed, ...rest }) {
  return (
    <aside
      data-collapsed={collapsed}
      className={`sticky top-0 hidden h-screen shrink-0 border-r border-[var(--border)] bg-[var(--surface)] transition-[width] duration-200 ease-out md:block ${
        collapsed ? 'w-[68px]' : 'w-60'
      }`}
    >
      <SidebarContent collapsed={collapsed} {...rest} />
    </aside>
  );
}
