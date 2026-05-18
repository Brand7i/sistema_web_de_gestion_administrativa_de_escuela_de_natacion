import { ReactNode } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import './MainLayout.css';

interface MainLayoutProps {
  children: ReactNode;
}

const navItems = [
  { to: '/', label: 'Dashboard', icon: 'grid' },
  { to: '/students', label: 'Estudiantes', icon: 'students' },
  { to: '/courses', label: 'Cursos', icon: 'book' },
  { to: '/enrollments', label: 'Inscripciones', icon: 'clipboard' },
  { to: '/payments', label: 'Pagos', icon: 'card' },
  { to: '/reports', label: 'Reportes', icon: 'report' },
  { to: '/settings', label: 'Configuración', icon: 'settings' },
];

function AppIcon() {
  return (
    <svg viewBox="0 0 64 64" className="brand-wave" aria-hidden="true">
      <path d="M13 20c4 4 10 4 14 0s10-4 14 0 10 4 14 0" />
      <path d="M13 30c4 4 10 4 14 0s10-4 14 0 10 4 14 0" />
      <path d="M13 40c4 4 10 4 14 0s10-4 14 0 10 4 14 0" />
    </svg>
  );
}

function NavIcon({ kind }: { kind: string }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

  switch (kind) {
    case 'grid':
      return <svg viewBox="0 0 24 24"><rect x="4" y="4" width="6" height="6" rx="1.5" {...common} /><rect x="14" y="4" width="6" height="6" rx="1.5" {...common} /><rect x="4" y="14" width="6" height="6" rx="1.5" {...common} /><rect x="14" y="14" width="6" height="6" rx="1.5" {...common} /></svg>;
    case 'students':
      return <svg viewBox="0 0 24 24"><path d="M8.5 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" {...common} /><path d="M15.5 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" {...common} /><path d="M3.5 19c0-2.5 2.6-4.5 5-4.5s5 2 5 4.5" {...common} /><path d="M12.5 18.5c.5-1.8 2.3-3.2 4.4-3.2 2.1 0 3.8 1.1 4.1 3" {...common} /></svg>;
    case 'book':
      return <svg viewBox="0 0 24 24"><path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h11v16H7a2.5 2.5 0 0 0-2.5 2.5Z" {...common} /><path d="M18 19V3" {...common} /></svg>;
    case 'clipboard':
      return <svg viewBox="0 0 24 24"><rect x="6" y="5" width="12" height="15" rx="2" {...common} /><path d="M9 5.5h6a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v.5a1 1 0 0 0 1 1Z" {...common} /><path d="M9 10h6M9 14h6" {...common} /></svg>;
    case 'card':
      return <svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2" {...common} /><path d="M3.5 10h17" {...common} /></svg>;
    case 'report':
      return <svg viewBox="0 0 24 24"><path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" {...common} /><path d="M14 3.5V8h4" {...common} /><path d="M9 12h6M9 16h5" {...common} /></svg>;
    default:
      return <svg viewBox="0 0 24 24"><path d="M12 3 4 7v5c0 5 3.5 8 8 9 4.5-1 8-4 8-9V7l-8-4Z" {...common} /></svg>;
  }
}

function HeaderIcons() {
  return (
    <>
      <button type="button" className="topbar-icon" aria-label="Notificaciones">
        <svg viewBox="0 0 24 24"><path d="M12 4a4 4 0 0 0-4 4v2.2c0 .7-.2 1.3-.6 1.9L6 14.5h12l-1.4-2.4c-.4-.6-.6-1.2-.6-1.9V8a4 4 0 0 0-4-4Z" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" /><path d="M10 18a2 2 0 0 0 4 0" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" /></svg>
        <span className="notification-dot" />
      </button>
      <button type="button" className="topbar-icon" aria-label="Perfil">
        <svg viewBox="0 0 24 24"><path d="M12 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" fill="none" stroke="currentColor" strokeWidth="1.9" /><path d="M5.5 20a6.5 6.5 0 0 1 13 0" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" /></svg>
      </button>
    </>
  );
}

function getPageTitle(pathname: string) {
  const item = navItems.find((entry) => entry.to === pathname);
  return item ? item.label : 'Dashboard';
}

export function MainLayout({ children }: MainLayoutProps) {
  const { appName, currentUser, logout } = useAppContext();
  const location = useLocation();
  const title = getPageTitle(location.pathname);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-mark">
            <AppIcon />
          </div>
          <div>
            <h1>{appName}</h1>
            <p>Sistema de Gestión</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}
            >
              <span className="sidebar-link-icon"><NavIcon kind={item.icon} /></span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-user">
          <div className="sidebar-user-avatar">{currentUser.charAt(0).toUpperCase() || 'A'}</div>
          <div>
            <strong>Admin</strong>
            <p>{currentUser || 'admin@aquaschool.com'}</p>
          </div>
        </div>
      </aside>

      <div className="content-shell">
        <header className="topbar">
          <h2>{title}</h2>
          <div className="topbar-actions">
            <div className="search-box">
              <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="1.9" /><path d="m20 20-3.2-3.2" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" /></svg>
              <input type="text" placeholder="Buscar..." />
            </div>
            <HeaderIcons />
            <button type="button" className="logout-inline" onClick={logout}>Salir</button>
          </div>
        </header>

        <main className="content-area">
          {children}
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
