import React from 'react';
import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';

const Footer = () => (
  <footer style={{ background: 'var(--color-bg-surface)', borderTop: '1px solid var(--color-border)', padding: '48px 0 24px' }}>
    <div style={{ maxWidth: '1140px', margin: '0 auto', padding: '0 24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', marginBottom: '40px' }}>
        {/* Brand */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <div style={{ width: 30, height: 30, borderRadius: '9999px', background: 'var(--color-brand-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'transform 220ms cubic-bezier(0.34,1.56,0.64,1), box-shadow 220ms' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.12)'; e.currentTarget.style.boxShadow = 'var(--shadow-glow)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none'; }}>
              <Shield size={14} color="var(--color-text-inverse)" />
            </div>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1rem', color: 'var(--color-text-primary)' }}>ExpiryGuard</span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', lineHeight: 1.7 }}>
            Smart expiry tracking for everyone.
          </p>
        </div>

        {/* Links */}
        <div>
          <p style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: '14px' }}>Navigation</p>
          {[['Features','/#features'],['How It Works','/#how-it-works'],['Login','/login'],['Register','/register']].map(([label, to]) => (
            <div key={label} style={{ marginBottom: '8px' }}>
              <Link to={to} style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', textDecoration: 'none', transition: 'color 150ms, padding-left 150ms', display: 'inline-block' }}
                onMouseEnter={e => { e.currentTarget.style.color = 'var(--color-brand-primary)'; e.currentTarget.style.paddingLeft = '4px'; }}
                onMouseLeave={e => { e.currentTarget.style.color = 'var(--color-text-secondary)'; e.currentTarget.style.paddingLeft = '0'; }}>
                {label}
              </Link>
            </div>
          ))}
        </div>

        {/* Tech */}
        <div>
          <p style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: '14px' }}>Built With</p>
          <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
            Node.js, React, MongoDB<br />and IoT principles.
          </p>
        </div>
      </div>

      <div style={{ borderTop: '1px solid var(--color-border-muted)', paddingTop: '20px', textAlign: 'center' }}>
        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
          © 2025 ExpiryGuard. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
