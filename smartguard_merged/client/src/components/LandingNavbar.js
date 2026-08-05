import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const LandingNavbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    const onResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener('scroll',  onScroll,  { passive: true });
    window.addEventListener('resize',  onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const navLinks = [
    ['Features',     'features'    ],
    ['How It Works', 'how-it-works'],
    ['Testimonials', 'testimonials'],
    ['Contact',      'contact'     ],
  ];

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'var(--nav-scrolled-bg)' : 'transparent',
      backdropFilter: scrolled ? 'blur(14px)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--color-border)' : '1px solid transparent',
      transition: 'background 300ms ease, border-color 300ms ease',
    }}>
      <div style={{ maxWidth: '1140px', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', height: '68px', gap: '8px' }}>

        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '9px', textDecoration: 'none', flex: '0 0 auto' }}
          onMouseEnter={e => e.currentTarget.style.opacity = '.8'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
          <div style={{ width: 34, height: 34, borderRadius: '9999px', background: 'var(--color-brand-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'transform 220ms cubic-bezier(0.34,1.56,0.64,1), box-shadow 220ms' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.1)'; e.currentTarget.style.boxShadow = 'var(--shadow-glow)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none'; }}>
            <Shield size={16} color="var(--color-text-inverse)" />
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem', color: 'var(--color-text-primary)', letterSpacing: '-0.01em' }}>
            ExpiryGuard
          </span>
        </Link>

        {/* Desktop nav links */}
        {!isMobile && (
          <div style={{ flex: 1, display: 'flex', justifyContent: 'center', gap: '4px' }}>
            {navLinks.map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)}
                style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '8px 14px', borderRadius: '8px', fontSize: '0.875rem', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-body)', transition: 'color 150ms, background 150ms' }}
                onMouseEnter={e => { e.currentTarget.style.color = 'var(--color-text-primary)'; e.currentTarget.style.background = 'rgba(200,245,58,.06)'; }}
                onMouseLeave={e => { e.currentTarget.style.color = 'var(--color-text-secondary)'; e.currentTarget.style.background = 'transparent'; }}>
                {label}
              </button>
            ))}
          </div>
        )}

        {/* Desktop CTA + toggle */}
        {!isMobile && (
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginLeft: 'auto' }}>
            <ThemeToggle />
            <Link to="/login"    className="btn btn-outline btn-sm">Login</Link>
            <Link to="/register" className="btn btn-primary btn-sm">Get Started</Link>
          </div>
        )}

        {/* Mobile right side */}
        {isMobile && (
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ThemeToggle />
            <button onClick={() => setMenuOpen(!menuOpen)}
              style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--color-text-primary)', display: 'flex', padding: '4px', transition: 'transform 200ms' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        )}
      </div>

      {/* Mobile dropdown */}
      {isMobile && menuOpen && (
        <div style={{ background: 'var(--color-bg-surface)', borderTop: '1px solid var(--color-border)', padding: '16px 24px 20px', animation: 'fadeUp 0.2s ease' }}>
          {navLinks.map(([label, id]) => (
            <button key={id} onClick={() => scrollTo(id)}
              style={{ display: 'block', width: '100%', textAlign: 'left', background: 'transparent', border: 'none', cursor: 'pointer', padding: '10px 0', fontSize: '0.95rem', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-body)', borderBottom: '1px solid var(--color-border-muted)', transition: 'color 150ms, padding-left 150ms' }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--color-brand-primary)'; e.currentTarget.style.paddingLeft = '6px'; }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--color-text-secondary)'; e.currentTarget.style.paddingLeft = '0'; }}>
              {label}
            </button>
          ))}
          <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
            <Link to="/login"    className="btn btn-outline btn-sm" style={{ flex: 1, justifyContent: 'center' }}>Login</Link>
            <Link to="/register" className="btn btn-primary btn-sm" style={{ flex: 1, justifyContent: 'center' }}>Get Started</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default LandingNavbar;