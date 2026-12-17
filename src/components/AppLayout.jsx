import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth.jsx';

const NAV = [
  { label: 'Overview', items: [
    { to: '/dashboard', icon: 'bi-grid-1x2', text: 'Dashboard' },
    { to: '/products', icon: 'bi-box-seam', text: 'Products', badge: 5 },
    { to: '/customers', icon: 'bi-people', text: 'Customers' },
  ] },
  { label: 'Sales', items: [
    { to: '/orders', icon: 'bi-bag-check', text: 'Orders' },
    { to: '/categories', icon: 'bi-tags', text: 'Categories' },
    { to: '/reports', icon: 'bi-bar-chart-line', text: 'Reports' },
  ] },
  { label: 'Account', items: [
    { to: '/settings', icon: 'bi-gear', text: 'Settings' },
  ] },
];

export default function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem('shop_sidebar') === '1');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => setMobileOpen(false), [pathname]);
  useEffect(() => localStorage.setItem('shop_sidebar', collapsed ? '1' : '0'), [collapsed]);

  const initials = user.name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
  const signOut = () => { logout(); navigate('/login'); };

  return (
    <div className={`app-shell ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
      <aside className="sidebar" aria-label="Primary navigation">
        <div className="brand">
          <span className="wordmark font-display"><i className="bi bi-hexagon-fill me-2" /><span>Shop</span></span>
          <span className="brand-mark"><i className="bi bi-hexagon-fill" /></span>
          <button className="btn-sidebar-icon d-none d-lg-grid" onClick={() => setCollapsed(true)} aria-label="Collapse sidebar">
            <i className="bi bi-chevron-double-left" />
          </button>
        </div>

        <nav className="sidebar-scroll">
          {collapsed && (
            <button className="btn-sidebar-icon mx-auto mb-2 d-none d-lg-grid" onClick={() => setCollapsed(false)} aria-label="Expand sidebar">
              <i className="bi bi-chevron-double-right" />
            </button>
          )}
          {NAV.map((g) => (
            <div key={g.label}>
              <div className="nav-label">{g.label}</div>
              {g.items.map((n) => (
                <NavLink key={n.to} to={n.to} className="nav-link" title={collapsed ? n.text : undefined}>
                  <i className={`bi ${n.icon}`} />
                  <span>{n.text}</span>
                  {n.badge ? <span className="badge-count">{n.badge}</span> : null}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-chip">
            <div className="avatar">{initials}</div>
            <div className="meta flex-grow-1">
              <div className="n">{user.name}</div>
              <div className="o">{user.email}</div>
            </div>
            <button className="btn-sidebar-icon btn-logout-full" onClick={signOut} title="Sign out" aria-label="Sign out">
              <i className="bi bi-box-arrow-right" />
            </button>
          </div>
          <button className="btn-sidebar-icon btn-logout-icon" onClick={signOut} title="Sign out" aria-label="Sign out">
            <i className="bi bi-box-arrow-right" />
          </button>
        </div>
      </aside>
      <div className="sidebar-backdrop" onClick={() => setMobileOpen(false)} />

      <div className="main-area">
        <header className="topbar">
          <button className="icon-btn d-lg-none" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <i className="bi bi-list fs-5" />
          </button>
          <div className="search-box d-none d-sm-block">
            <i className="bi bi-search" />
            <input className="form-control" placeholder="Search products, orders, customers..." />
          </div>
          <div className="ms-auto d-flex align-items-center gap-2">
            <button className="icon-btn" aria-label="Help"><i className="bi bi-question-circle" /></button>
            <button className="icon-btn" aria-label="Notifications"><i className="bi bi-bell" /><span className="dot" /></button>
          </div>
        </header>
        <div className="page"><Outlet /></div>
      </div>
    </div>
  );
}
