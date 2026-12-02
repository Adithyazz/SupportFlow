import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Ticket, PlusCircle, LogOut, MessageSquareMore, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AppShell() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const links = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/tickets', label: 'Tickets', icon: Ticket },
    ...(user?.role === 'CUSTOMER' ? [{ to: '/new-ticket', label: 'New ticket', icon: PlusCircle }] : []),
    ...(user?.role === 'ADMIN' ? [{ to: '/tickets', label: 'All tickets', icon: Users }] : []),
  ];

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark"><MessageSquareMore size={23} strokeWidth={2.5} /></span>
        <span>Support<span className="brand-accent">Flow</span></span>
      </div>
      <div className="workspace-label">WORKSPACE</div>
      <nav aria-label="Main navigation">
        {links.map(link => <NavLink key={link.label} to={link.to} end={link.to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <link.icon size={19} strokeWidth={2} />{link.label}
        </NavLink>)}
      </nav>
      <div className="sidebar-bottom">
        <div className="user-mini">
          <div className="avatar">{user?.name?.slice(0, 1).toUpperCase()}</div>
          <div><strong>{user?.name}</strong><small>{user?.role?.toLowerCase()}</small></div>
        </div>
        <button className="logout-button" onClick={() => { logout(); navigate('/login'); }} aria-label="Sign out" title="Sign out"><LogOut size={18} /></button>
      </div>
    </aside>
    <main className="main-area">
      <header className="topbar">
        <div><span className="eyebrow">CUSTOMER SUPPORT WORKSPACE</span><h1>Good to see you, {user?.name?.split(' ')[0]}</h1></div>
        <div className="topbar-right"><span className="online-dot"/><span>Workspace active</span><div className="avatar avatar-small">{user?.name?.slice(0, 1).toUpperCase()}</div></div>
      </header>
      <div className="page-content"><Outlet /></div>
    </main>
  </div>;
}
