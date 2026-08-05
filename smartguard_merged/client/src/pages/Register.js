import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, Eye, EyeOff, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/ThemeToggle';
import api from '../utils/api';
import toast from 'react-hot-toast';

const Register = () => {
  const [form, setForm]     = useState({ name:'', email:'', password:'' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate  = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      const res = await api.post('/auth/register', form);
      login(res.data.token, res.data.user);
      toast.success(`Welcome to ExpiryGuard, ${res.data.user.name}!`);
      navigate('/dashboard');
    } catch (err) {
      console.error('Registration error:', err);
      const message = err.response?.data?.message
        || (err.request ? 'Unable to connect to the server. Is the backend running?' : 'Registration failed');
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight:'100vh', background:'var(--color-bg-base)', display:'flex', alignItems:'center', justifyContent:'center', padding:'24px', position:'relative', overflow:'hidden' }}>
      <div className="hero-bg-glow" style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(200,245,58,.06) 0%, transparent 70%)', pointerEvents:'none' }} />
      <span style={{ position:'absolute', top:40, left:40, color:'var(--color-border)', fontSize:'1.5rem', fontWeight:200 }}>+</span>
      <div style={{ position:'absolute', top:24, right:24, zIndex:2 }}>
        <ThemeToggle />
      </div>
      <span style={{ position:'absolute', bottom:40, right:40, color:'var(--color-border)', fontSize:'1.5rem', fontWeight:200 }}>+</span>

      <div style={{ width:'100%', maxWidth:'440px', position:'relative' }}>
        <div style={{ textAlign:'center', marginBottom:'36px' }} className="anim-fade-up">
          <Link to="/" style={{ display:'inline-flex', alignItems:'center', gap:'9px', textDecoration:'none', marginBottom:'8px' }}>
            <div style={{ width:36, height:36, borderRadius:'9999px', background:'var(--color-brand-primary)', display:'flex', alignItems:'center', justifyContent:'center', transition:'box-shadow 200ms, transform 200ms' }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-glow)'; e.currentTarget.style.transform = 'scale(1.08)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'scale(1)'; }}>
              <Shield size={18} color="var(--color-text-inverse)" />
            </div>
            <span style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'1.2rem', color:'var(--color-text-primary)' }}>ExpiryGuard</span>
          </Link>
          <p style={{ color:'var(--color-text-muted)', fontSize:'0.875rem', marginTop:'6px' }}>Create your free account in seconds.</p>
        </div>

        <div style={{ display:'flex', gap:'8px', flexWrap:'wrap', justifyContent:'center', marginBottom:'28px' }} className="anim-fade-up delay-1">
          {['Free forever','No credit card','Instant setup'].map(b => (
            <span key={b} style={{ display:'flex', alignItems:'center', gap:'5px', padding:'4px 10px', background:'var(--color-brand-subtle)', border:'1px solid var(--color-brand-muted)', borderRadius:'9999px', fontSize:'0.7rem', fontWeight:600, color:'var(--color-brand-primary)', transition:'box-shadow 200ms, transform 200ms' }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-glow)'; e.currentTarget.style.transform = 'scale(1.05)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'scale(1)'; }}>
              <CheckCircle2 size={11} /> {b}
            </span>
          ))}
        </div>

        <div className="k-card anim-fade-up delay-1" style={{ borderRadius:'16px' }}>
          <p className="eyebrow" style={{ marginBottom:'8px' }}>Get Started</p>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'1.5rem', fontWeight:800, marginBottom:'28px', lineHeight:1.1 }}>
            Create your <span style={{ fontStyle:'italic', color:'var(--color-brand-primary)' }}>account</span>
          </h1>
          <form onSubmit={handleSubmit}>
            {[
              { key:'name',     label:'Full Name',      type:'text',     ph:'Your full name' },
              { key:'email',    label:'Email Address',  type:'email',    ph:'you@email.com' },
            ].map(({ key, label, type, ph }) => (
              <div key={key} style={{ marginBottom:'16px' }} className="contact-row">
                <label style={{ display:'block', fontSize:'0.8rem', fontWeight:600, color:'var(--color-text-secondary)', marginBottom:'7px' }}>{label}</label>
                <input className="k-input" type={type} placeholder={ph} required
                  value={form[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))} />
              </div>
            ))}
            <div style={{ marginBottom:'28px' }} className="contact-row">
              <label style={{ display:'block', fontSize:'0.8rem', fontWeight:600, color:'var(--color-text-secondary)', marginBottom:'7px' }}>Password</label>
              <div style={{ position:'relative' }}>
                <input className="k-input" type={showPw ? 'text' : 'password'} placeholder="Min. 6 characters" required
                  style={{ paddingRight:'44px' }}
                  value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', background:'transparent', border:'none', cursor:'pointer', color:'var(--color-text-muted)', display:'flex', padding:0, transition:'color 150ms' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--color-text-primary)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text-muted)'}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width:'100%', justifyContent:'center', gap:'8px' }} disabled={loading}>
              {loading ? 'Creating account…' : (<>Create Free Account <ArrowRight size={16} /></>)}
            </button>
          </form>
        </div>

        <p style={{ textAlign:'center', marginTop:'20px', fontSize:'0.875rem', color:'var(--color-text-muted)' }} className="anim-fade-up delay-2">
          Already have an account?{' '}
          <Link to="/login" style={{ color:'var(--color-brand-primary)', textDecoration:'none', fontWeight:600, transition:'opacity 150ms' }}
            onMouseEnter={e => e.currentTarget.style.opacity = '.75'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
