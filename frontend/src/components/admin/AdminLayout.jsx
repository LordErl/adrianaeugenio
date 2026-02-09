import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  LayoutDashboard,
  UtensilsCrossed,
  Users,
  CalendarDays,
  Image,
  MessageSquare,
  Star,
  LogOut,
  Menu,
  X,
  Home
} from 'lucide-react';
import { Button } from '../ui/button';

const navItems = [
  { path: '/admin', icon: LayoutDashboard, label: 'Dashboard', exact: true },
  { path: '/admin/menu', icon: UtensilsCrossed, label: 'Cardápio' },
  { path: '/admin/leads', icon: Users, label: 'Leads' },
  { path: '/admin/calendar', icon: CalendarDays, label: 'Agenda' },
  { path: '/admin/gallery', icon: Image, label: 'Galeria' },
  { path: '/admin/testimonials', icon: Star, label: 'Depoimentos' },
];

export const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#FAF7F2' }}>
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 lg:translate-x-0 lg:static lg:inset-auto ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ backgroundColor: '#1B4332' }}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="px-6 py-6 flex items-center justify-between">
            <div>
              <span className="font-display text-lg font-semibold block" style={{ color: '#FAF7F2' }}>
                Adriana Eugênio
              </span>
              <span className="text-[9px] uppercase tracking-[0.3em]" style={{ color: '#C9A96E' }}>
                Painel Admin
              </span>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden" style={{ color: '#FAF7F2' }}>
              <X size={20} />
            </button>
          </div>

          <div className="h-px mx-6" style={{ backgroundColor: 'rgba(201,169,110,0.15)' }} />

          {/* Nav */}
          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.exact}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm font-light transition-all duration-300 ${
                    isActive
                      ? 'font-medium'
                      : ''
                  }`
                }
                style={({ isActive }) => ({
                  backgroundColor: isActive ? 'rgba(201,169,110,0.15)' : 'transparent',
                  color: isActive ? '#C9A96E' : 'rgba(250,247,242,0.6)'
                })}
              >
                <item.icon size={18} strokeWidth={1.5} />
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Bottom */}
          <div className="px-4 pb-6 space-y-3">
            <a
              href="/"
              className="flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm font-light transition-all duration-300"
              style={{ color: 'rgba(250,247,242,0.6)' }}
            >
              <Home size={18} strokeWidth={1.5} />
              Ver Site
            </a>
            <div className="h-px" style={{ backgroundColor: 'rgba(201,169,110,0.15)' }} />
            {user && (
              <div className="px-3 py-2">
                <p className="text-xs font-medium truncate" style={{ color: '#FAF7F2' }}>{user.name}</p>
                <p className="text-[10px] truncate" style={{ color: 'rgba(250,247,242,0.5)' }}>{user.email}</p>
              </div>
            )}
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm font-light w-full transition-all duration-300"
              style={{ color: 'rgba(250,247,242,0.5)' }}
            >
              <LogOut size={18} strokeWidth={1.5} />
              Sair
            </button>
          </div>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <main className="flex-1 min-h-screen">
        {/* Top bar */}
        <div className="sticky top-0 z-30 glass px-6 py-3 flex items-center justify-between">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden" style={{ color: '#1B4332' }}>
            <Menu size={22} strokeWidth={1.5} />
          </button>
          <div className="hidden lg:block" />
          <div className="flex items-center gap-3">
            {user?.picture && (
              <img src={user.picture} alt="" className="w-8 h-8 rounded-full object-cover" />
            )}
          </div>
        </div>

        {/* Page content */}
        <div className="p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
