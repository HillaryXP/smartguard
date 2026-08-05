import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Shield, LayoutDashboard, Plus, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate         = useNavigate();
  const location         = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleLogout = () => { logout(); toast.success('Logged out'); navigate('/'); };
  const isActive = (path) => location.pathname === path;

  const linkStyle = (path) => ({
    display: 'flex', alignItems: 'center', gap: '6px',
    padding: '6px 12px', borderRadius: '8px',
    textDecoration: 'none', fontSize: '0.875rem', fontWeight: 500,
    transition: 'all 180ms ease',
    background: isActive(path) ? 'var(--color-brand-subtle)' : 'transparent',
    color:      isActive(path) ? 'var(--color-brand-primary)' : 'var(--color-text-secondary)',
  });

  return (
    <nav className="dash-nav" style={{
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
      background: 'var(--color-bg-surface)',
      boxShadow: scrolled ? '0 1px 20px rgba(0,0,0,.15)' : 'none',
    }}>
      <div style={{ maxWidth: '1140px', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', gap: '8px', height: '64px' }}>

        {/* Logo */}
        <Link to="/dashboard"
          style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', marginRight: '8px', flexShrink: 0 }}
          onMouseEnter={e => e.currentTarget.style.opacity = '.8'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
          <div style={{ width: 32, height: 32, borderRadius: '9999px', background: 'var(--color-brand-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'box-shadow 200ms, transform 200ms' }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-glow)'; e.currentTarget.style.transform = 'scale(1.08)'; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'scale(1)'; }}>
            <Shield size={16} color="var(--color-text-inverse)" />
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1rem', color: 'var(--color-text-primary)', letterSpacing: '-0.01em' }}>
            ExpiryGuard
          </span>
        </Link>

        {/* Nav links */}
        <div style={{ display: 'flex', gap: '4px', flex: 1 }}>
          {[
            { to: '/dashboard',   icon: <LayoutDashboard size={15} />, label: 'Dashboard' },
            { to: '/add-product', icon: <Plus size={15} />,            label: 'Add Product' },
          ].map(({ to, icon, label }) => (
            <Link key={to} to={to} style={linkStyle(to)}
              onMouseEnter={e => { if (!isActive(to)) { e.currentTarget.style.background = 'var(--color-bg-elevated)'; e.currentTarget.style.color = 'var(--color-text-primary)'; }}}
              onMouseLeave={e => { if (!isActive(to)) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--color-text-secondary)'; }}}>
              {icon}{label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {user && (
            <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', whiteSpace: 'nowrap' }}>
              Hi, {user.name?.split(' ')[0]}
            </span>
          )}

          {/* Theme toggle */}
          <ThemeToggle />

          {/* Profile */}
          <Link to="/profile" title="Profile"
            style={{ width: 34, height: 34, borderRadius: '9999px', background: 'var(--color-bg-elevated)', border: `1.5px solid ${isActive('/profile') ? 'var(--color-brand-primary)' : 'var(--color-border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: isActive('/profile') ? 'var(--color-brand-primary)' : 'var(--color-text-secondary)', textDecoration: 'none', transition: 'all 180ms' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--color-brand-primary)'; e.currentTarget.style.color = 'var(--color-brand-primary)'; e.currentTarget.style.transform = 'scale(1.1)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = isActive('/profile') ? 'var(--color-brand-primary)' : 'var(--color-border)'; e.currentTarget.style.color = isActive('/profile') ? 'var(--color-brand-primary)' : 'var(--color-text-secondary)'; e.currentTarget.style.transform = 'scale(1)'; }}>
            <User size={15} />
          </Link>

          {/* Logout */}
          <button onClick={handleLogout} title="Log out"
            style={{ width: 34, height: 34, borderRadius: '9999px', background: 'transparent', border: '1.5px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)', cursor: 'pointer', transition: 'all 180ms' }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--chip-dead-txt)'; e.currentTarget.style.borderColor = 'var(--chip-dead-bdr)'; e.currentTarget.style.background = 'var(--chip-dead-bg)'; e.currentTarget.style.transform = 'scale(1.1)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--color-text-muted)'; e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'scale(1)'; }}>
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;