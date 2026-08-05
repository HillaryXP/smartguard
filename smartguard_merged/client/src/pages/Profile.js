import React, { useEffect, useState } from 'react';
import { User, Mail, Calendar, Package, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { formatDate } from '../utils/dateHelpers';
import useScrollReveal from '../hooks/useScrollReveal';
import api from '../utils/api';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({ total:0, active:0, expiring_soon:0, expired:0 });
  const pageRef = useScrollReveal();

  useEffect(() => {
    api.get('/products/stats/summary').then(r => setStats(r.data)).catch(() => {});
  }, []);

  const handleLogout = () => { logout(); toast.success('Logged out'); navigate('/'); };

  return (
    <div style={{ minHeight:'100vh', background:'var(--color-bg-base)' }}>
      <Navbar />
      <main ref={pageRef} style={{ maxWidth:'600px', margin:'0 auto', padding:'40px 24px' }}>

        <div style={{ marginBottom:'32px' }} className="anim-fade-up">
          <p className="eyebrow" style={{ marginBottom:'6px' }}>Account</p>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'2rem', fontWeight:800, lineHeight:1.1, letterSpacing:'-0.02em' }}>
            Your <span style={{ fontStyle:'italic', color:'var(--color-brand-primary)' }}>Profile</span>
          </h1>
        </div>

        {/* Avatar + info */}
        <div className="k-card reveal" style={{ borderRadius:'16px', marginBottom:'20px' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'20px', marginBottom:'24px' }}>
            <div style={{ width:64, height:64, borderRadius:'9999px', background:'var(--color-brand-subtle)', border:'2px solid var(--color-brand-muted)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, transition:'transform 250ms cubic-bezier(0.34,1.56,0.64,1), box-shadow 250ms' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.08)'; e.currentTarget.style.boxShadow = 'var(--shadow-glow)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none'; }}>
              <span style={{ fontFamily:'var(--font-display)', fontSize:'1.4rem', fontWeight:800, color:'var(--color-brand-primary)' }}>
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <h2 style={{ fontFamily:'var(--font-display)', fontSize:'1.25rem', fontWeight:800, marginBottom:'4px' }}>{user?.name}</h2>
              <span className="chip chip-brand" style={{ fontSize:'0.7rem' }}>Free Account</span>
            </div>
          </div>

          {[
            { icon: User,     label:'Name',         value: user?.name },
            { icon: Mail,     label:'Email',         value: user?.email },
            { icon: Calendar, label:'Member since',  value: formatDate(user?.createdAt) },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} style={{ display:'flex', alignItems:'center', gap:'14px', padding:'12px 0', borderBottom:'1px solid var(--color-border-muted)', transition:'background 150ms', borderRadius:'6px' }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(200,245,58,.03)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
              <div style={{ width:36, height:36, borderRadius:'9999px', background:'var(--color-bg-elevated)', border:'1px solid var(--color-border)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, transition:'border-color 200ms, color 200ms' }}>
                <Icon size={15} color="var(--color-text-muted)" />
              </div>
              <div>
                <p style={{ fontSize:'0.7rem', fontWeight:600, letterSpacing:'0.08em', textTransform:'uppercase', color:'var(--color-text-muted)', marginBottom:'2px' }}>{label}</p>
                <p style={{ fontSize:'0.9rem', color:'var(--color-text-primary)', fontWeight:500 }}>{value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="k-card reveal reveal-d1" style={{ borderRadius:'16px', marginBottom:'20px' }}>
          <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1rem', fontWeight:700, marginBottom:'16px', display:'flex', alignItems:'center', gap:'8px' }}>
            <Package size={16} color="var(--color-brand-primary)" /> Product Summary
          </h3>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'12px', textAlign:'center' }}>
            {[
              { v:stats.total,         l:'Total',   c:'var(--color-text-primary)' },
              { v:stats.active,        l:'Active',  c:'#6ee7b7' },
              { v:stats.expiring_soon, l:'Soon',    c:'#fcd34d' },
              { v:stats.expired,       l:'Expired', c:'#fca5a5' },
            ].map(({ v, l, c }) => (
              <div key={l} style={{ background:'var(--color-bg-elevated)', border:'1px solid var(--color-border)', borderRadius:'10px', padding:'14px 8px', transition:'border-color 200ms, box-shadow 200ms, transform 200ms cubic-bezier(0.34,1.56,0.64,1)', cursor:'default' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--color-brand-muted)'; e.currentTarget.style.boxShadow = 'var(--shadow-glow)'; e.currentTarget.style.transform = 'scale(1.04)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'scale(1)'; }}>
                <div style={{ fontFamily:'var(--font-display)', fontSize:'1.5rem', fontWeight:800, color:c, lineHeight:1 }}>{v}</div>
                <div style={{ fontSize:'0.7rem', color:'var(--color-text-muted)', marginTop:'4px' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Logout */}
        <div className="reveal reveal-d2">
          <button onClick={handleLogout}
            style={{ width:'100%', background:'rgba(239,68,68,.08)', border:'1px solid rgba(239,68,68,.2)', color:'#fca5a5', borderRadius:'4px', padding:'12px 20px', cursor:'pointer', fontFamily:'var(--font-body)', fontSize:'0.875rem', fontWeight:600, display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', transition:'background 150ms, border-color 150ms, transform 150ms' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,.15)'; e.currentTarget.style.borderColor = 'rgba(239,68,68,.4)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(239,68,68,.08)'; e.currentTarget.style.borderColor = 'rgba(239,68,68,.2)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
            <LogOut size={16} /> Log Out
          </button>
        </div>
      </main>
    </div>
  );
};

export default Profile;
