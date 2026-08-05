import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Scan, Database, Bell, LayoutDashboard, Wifi, Monitor,
  QrCode, Clock, Mail, ArrowRight, Play, Star,
  ShoppingBag, Building2, Home, ChevronDown, Send,
  Package, ShieldCheck, Zap,
} from 'lucide-react';
import LandingNavbar from '../components/LandingNavbar';
import FeatureCard from '../components/FeatureCard';
import Footer from '../components/Footer';
import useScrollReveal from '../hooks/useScrollReveal';
import toast from 'react-hot-toast';

/* ── Data (unchanged) ──────────────────────────────────────── */
const logos = [
  { glyph:'◱', name:'Whole Foods'  }, { glyph:'◉', name:'MedPlus'    },
  { glyph:'◯', name:'FreshMart'   }, { glyph:'⌀', name:'CityPharm'  },
  { glyph:'⌘', name:'QuickStock'  }, { glyph:'◈', name:'SafeStore'  },
  { glyph:'◆', name:'Nutritrack'  }, { glyph:'◧', name:'BioRetail'  },
];

const testimonials = [
  { name:'Amara Nwosu',    role:'Pharmacist, Lagos',           stars:5, initial:'AN', quote:'ExpiryGuard eliminated our manual shelf checks entirely. We caught three batches about to expire before they could reach patients. The email alerts are precise and timely.' },
  { name:'James Okafor',   role:'Retail Store Owner',          stars:5, initial:'JO', quote:'I manage over 400 products. Before ExpiryGuard I was writing expiry dates in a notebook. Now everything is automated and I get alerts straight to my inbox. Incredible tool.' },
  { name:'Fatima Al-Hassan',role:'Household Manager',          stars:5, initial:'FA', quote:'Simple, fast, and actually useful. I scanned all our kitchen items in under 10 minutes and within a week it had already saved us from two expired items we had completely forgotten about.' },
  { name:'Chidi Eze',      role:'Hospital Supply Manager',     stars:5, initial:'CE', quote:'The barcode scanning is remarkably accurate. I was sceptical at first but the Open Food Facts integration picks up nearly everything. The dashboard overview is clean and professional.' },
  { name:'Ngozi Adeyemi',  role:'Nutritionist & Blogger',      stars:5, initial:'NA', quote:'As someone who buys in bulk, tracking expiry dates was always a headache. ExpiryGuard has turned that headache into a 2-minute weekly glance at the dashboard.' },
  { name:'Emeka Williams', role:'Supermarket Chain Director',  stars:5, initial:'EW', quote:'Rolled out across 3 branches. The IoT architecture means we can scale this without buying expensive hardware. Our compliance team loves the automated notification history.' },
];

const stats = [
  { value:'3M+',  label:'Products in Global Database' },
  { value:'3',    label:'Alert Levels Per Product'    },
  { value:'100%', label:'Automated Monitoring'        },
  { value:'0',    label:'Hardware Required'           },
];

const useCases = [
  { icon:Home,        title:'Households',    desc:'Keep track of food, medicine, and household items. Get alerts before anything in your home expires.' },
  { icon:Building2,   title:'Pharmacies',    desc:'Ensure no expired medication reaches patients. Automated monitoring protects your customers and your compliance.' },
  { icon:ShoppingBag, title:'Retail Stores', desc:'Manage stock expiry across hundreds of products without manual checks. Save time and reduce waste.' },
];

const steps = [
  { num:'01', icon:QrCode, title:'Scan Your Product',   desc:'Open the Add Product page and click Scan Barcode. Point your camera at any product barcode and the system reads it instantly.' },
  { num:'02', icon:Clock,  title:'We Monitor For You',  desc:'ExpiryGuard checks your product expiry dates every day automatically in the background. No action needed from you.' },
  { num:'03', icon:Mail,   title:'Get Notified',        desc:'You receive a clear email alert 7 days before, 3 days before, and on the expiry date itself so you can act in time.' },
];

const features = [
  { icon:Scan,            title:'Barcode Scanning',   desc:'Scan any product barcode directly from your browser camera. Works on mobile and desktop instantly.' },
  { icon:Database,        title:'Auto Product Info',  desc:'Product name, brand, and category fetched automatically from the Open Food Facts database with over 3 million products.' },
  { icon:Bell,            title:'Smart Email Alerts', desc:'Get notified 7 days before, 3 days before, and on the day of expiry. Never miss a product again.' },
  { icon:LayoutDashboard, title:'Expiry Dashboard',   desc:'See all your products in one place with clear status indicators. Filter by active, expiring soon, or expired.' },
  { icon:Wifi,            title:'IoT Architecture',   desc:'Built on a three-layer IoT model. The system simulates smart sensor behaviour for academic and research demonstration.' },
  { icon:Monitor,         title:'Works Everywhere',   desc:'Fully web-based. Access from any device with a browser. No app installation or hardware required.' },
];

/* ═══════════════════════════════════════════════════════════════
   LANDING PAGE
═══════════════════════════════════════════════════════════════ */
const Landing = () => {
  const [contactForm, setContactForm] = useState({ name:'', email:'', message:'' });
  const [sending, setSending]         = useState(false);

  /* scroll reveal refs per section */
  const heroRef       = useScrollReveal();
  const marqueeRef    = useScrollReveal();
  const featuresRef   = useScrollReveal();
  const howRef        = useScrollReveal();
  const statsRef      = useScrollReveal();
  const useCaseRef    = useScrollReveal();
  const testiRef      = useScrollReveal();
  const contactRef    = useScrollReveal();
  const ctaRef        = useScrollReveal();

  const handleContact = async (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      toast.error('Please fill in all fields'); return;
    }
    setSending(true);
    await new Promise(r => setTimeout(r, 1200));
    toast.success("Message sent! We'll be in touch soon.");
    setContactForm({ name:'', email:'', message:'' });
    setSending(false);
  };

  return (
    <div style={{ background:'var(--color-bg-base)', minHeight:'100vh' }}>
      <LandingNavbar />

      {/* ─────────────── HERO ─────────────── */}
      <section ref={heroRef} style={{ minHeight:'100vh', display:'flex', alignItems:'center', position:'relative', overflow:'hidden', paddingTop:'68px' }}>
        <div className="hero-bg-glow" style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 70% 55% at 50% -5%, rgba(200,245,58,.08) 0%, transparent 70%)', pointerEvents:'none' }} />
        {/* corner + marks */}
        {[['40px','40px'],['40px','auto','40px'],['auto','40px',undefined,'40px'],['auto','auto','40px','40px']].map(([t,l,b,r], i) => (
          <span key={i} className="hero-corner-plus" style={{ position:'absolute', top:t, left:l, bottom:b, right:r, color:'var(--color-border)', fontSize:'1.5rem', fontWeight:200, lineHeight:1, transition:'color 300ms' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--color-brand-muted)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--color-border)'}>+</span>
        ))}

        <div style={{ maxWidth:'1140px', margin:'0 auto', padding:'80px 24px', width:'100%', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'64px', alignItems:'center' }}
          className="hero-grid">

          {/* LEFT */}
          <div>
            {/* Pill badge */}
            <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'28px' }} className="reveal">
              <span style={{ color:'var(--color-brand-primary)', fontSize:'1.6rem', lineHeight:1 }}>✦</span>
              <span className="chip chip-brand" style={{ cursor:'default' }}>
                <span style={{ width:7, height:7, borderRadius:'50%', background:'var(--color-brand-primary)', display:'inline-block', animation:'ping-slow 1.8s ease-in-out infinite' }} />
                IoT-Powered Expiry Tracking
              </span>
            </div>

            <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(2.2rem,5vw,3.4rem)', fontWeight:800, lineHeight:1.08, letterSpacing:'-0.025em', marginBottom:'24px', color:'var(--color-text-primary)' }}
              className="reveal reveal-d1">
              Never Let a Product<br/>Expire <span style={{ fontStyle:'italic', color:'var(--color-brand-primary)' }}>Unnoticed</span>
            </h1>

            <p style={{ fontSize:'1.05rem', color:'var(--color-text-secondary)', lineHeight:1.7, marginBottom:'36px', maxWidth:'440px' }}
              className="reveal reveal-d2">
              ExpiryGuard automatically monitors your products, scans barcodes, and sends you email alerts before anything expires. No hardware required.
            </p>

            <div style={{ display:'flex', gap:'12px', flexWrap:'wrap', marginBottom:'20px' }} className="reveal reveal-d3">
              <Link to="/register" className="btn btn-primary btn-lg" style={{ gap:'8px' }}>
                Get Started Free <ArrowRight size={18} />
              </Link>
              <button
                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior:'smooth' })}
                className="btn btn-outline btn-lg" style={{ gap:'8px' }}>
                <Play size={16} /> See How It Works
              </button>
            </div>

            <p style={{ fontSize:'0.8rem', color:'var(--color-text-muted)' }} className="reveal reveal-d4">
              Free to use. No credit card required.
            </p>
          </div>

          {/* RIGHT — dashboard mockup */}
          <div className="reveal reveal-d2 anim-float" style={{ display:'flex', justifyContent:'center' }}>
            <div className="mockup-card" style={{ background:'var(--color-bg-surface)', border:'1px solid var(--color-border)', borderRadius:'16px', padding:'20px', width:'100%', maxWidth:'400px', boxShadow:'0 24px 64px rgba(0,0,0,.5)', position:'relative', transition:'box-shadow 400ms, border-color 400ms' }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 32px 80px rgba(0,0,0,.6), var(--shadow-glow)'; e.currentTarget.style.borderColor = 'var(--color-brand-muted)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 24px 64px rgba(0,0,0,.5)'; e.currentTarget.style.borderColor = 'var(--color-border)'; }}>
              {/* Window dots */}
              <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'16px', paddingBottom:'14px', borderBottom:'1px solid var(--color-border-muted)' }}>
                {['#ef4444','#f59e0b','#22c55e'].map(c => (
                  <div key={c} style={{ width:8, height:8, borderRadius:'50%', background:c, transition:'transform 150ms' }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.3)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
                ))}
                <span style={{ marginLeft:'8px', fontSize:'0.7rem', color:'var(--color-text-muted)', fontFamily:'monospace' }}>ExpiryGuard Dashboard</span>
              </div>
              {/* Stats row */}
              <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'8px', marginBottom:'16px' }}>
                {[['5','Total','#a8b89a'],['2','Active','#6ee7b7'],['2','Soon','#fcd34d'],['1','Expired','#fca5a5']].map(([n,l,c]) => (
                  <div key={l} style={{ background:'var(--color-bg-elevated)', borderRadius:'8px', padding:'8px', textAlign:'center', border:'1px solid var(--color-border-muted)', transition:'border-color 200ms, transform 200ms, box-shadow 200ms' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = c; e.currentTarget.style.transform = 'scale(1.06)'; e.currentTarget.style.boxShadow = `0 0 10px ${c}33`; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--color-border-muted)'; e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none'; }}>
                    <div style={{ fontSize:'1rem', fontWeight:800, color:c, fontFamily:'var(--font-display)' }}>{n}</div>
                    <div style={{ fontSize:'0.6rem', color:'var(--color-text-muted)', marginTop:'2px' }}>{l}</div>
                  </div>
                ))}
              </div>
              {/* Product rows */}
              {[
                { name:'Organic Oat Milk',   brand:'Oatly',      days:'30d left', status:'Active',  sc:'#6ee7b7', sb:'rgba(16,185,129,.12)' },
                { name:'Paracetamol 500mg',  brand:'Panadol',    days:'5d left',  status:'Soon',    sc:'#fcd34d', sb:'rgba(245,158,11,.12)' },
                { name:'Whole Grain Bread',  brand:'Warburtons', days:'2d left',  status:'Soon',    sc:'#fcd34d', sb:'rgba(245,158,11,.12)' },
                { name:'Orange Juice',       brand:'Tropicana',  days:'2d ago',   status:'Expired', sc:'#fca5a5', sb:'rgba(239,68,68,.12)' },
                { name:'Greek Yogurt',       brand:'Chobani',    days:'14d left', status:'Active',  sc:'#6ee7b7', sb:'rgba(16,185,129,.12)' },
              ].map((p, i) => (
                <div key={i} style={{ display:'flex', alignItems:'center', gap:'10px', padding:'9px 10px', borderRadius:'8px', background:'var(--color-bg-elevated)', border:'1px solid var(--color-border-muted)', marginBottom:'6px', transition:'border-color 200ms, background 200ms, transform 200ms' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--color-brand-subtle)'; e.currentTarget.style.background = 'var(--color-bg-muted)'; e.currentTarget.style.transform = 'translateX(3px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--color-border-muted)'; e.currentTarget.style.background = 'var(--color-bg-elevated)'; e.currentTarget.style.transform = 'translateX(0)'; }}>
                  <div style={{ width:28, height:28, borderRadius:'6px', background:'var(--color-bg-muted)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                    <Package size={12} color="var(--color-text-muted)" />
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:'0.72rem', fontWeight:700, color:'var(--color-text-primary)', fontFamily:'var(--font-display)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{p.name}</div>
                    <div style={{ fontSize:'0.62rem', color:'var(--color-text-muted)' }}>{p.brand}</div>
                  </div>
                  <div style={{ textAlign:'right', flexShrink:0 }}>
                    <div style={{ fontSize:'0.62rem', fontWeight:700, color:p.sc }}>{p.days}</div>
                    <div style={{ fontSize:'0.58rem', padding:'1px 6px', borderRadius:'9999px', background:p.sb, color:p.sc, marginTop:'2px', fontWeight:600 }}>{p.status}</div>
                  </div>
                </div>
              ))}
              <div style={{ position:'absolute', top:-20, right:-20, width:120, height:120, borderRadius:'50%', background:'radial-gradient(circle, rgba(200,245,58,.12) 0%, transparent 70%)', pointerEvents:'none' }} />
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div style={{ position:'absolute', bottom:32, left:'50%', transform:'translateX(-50%)', display:'flex', flexDirection:'column', alignItems:'center', gap:'6px', animation:'fadeUp 1.5s ease both', animationDelay:'1s' }}>
          <span style={{ fontSize:'0.7rem', letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--color-text-muted)' }}>Scroll</span>
          <ChevronDown size={16} color="var(--color-text-muted)" style={{ animation:'fadeUp 1.2s ease-in-out infinite alternate' }} />
        </div>
      </section>

      {/* ─────────────── LOGO MARQUEE ─────────────── */}
      <section ref={marqueeRef} style={{ borderTop:'1px solid var(--color-border-muted)', borderBottom:'1px solid var(--color-border-muted)', overflow:'hidden', background:'var(--color-bg-surface)' }}>
        <div style={{ padding:'20px 0', display:'flex', alignItems:'center', gap:'24px' }}>
          <div style={{ flexShrink:0, padding:'0 32px', borderRight:'1px solid var(--color-border)', whiteSpace:'nowrap' }}>
            <span style={{ fontSize:'0.65rem', fontWeight:600, letterSpacing:'0.14em', textTransform:'uppercase', color:'var(--color-text-muted)' }}>Trusted by</span>
          </div>
          <div style={{ flex:1, overflow:'hidden', position:'relative' }}>
            <div className="marquee-track anim-marquee">
              {[...logos,...logos].map((logo, i) => (
                <div key={i} style={{ display:'flex', alignItems:'center', gap:'8px', flexShrink:0, transition:'opacity 200ms' }}
                  onMouseEnter={e => e.currentTarget.style.opacity = '.6'}
                  onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
                  <span style={{ fontFamily:'var(--font-display)', fontSize:'1rem', color:'var(--color-brand-muted)' }}>{logo.glyph}</span>
                  <span style={{ fontFamily:'var(--font-display)', fontSize:'0.875rem', fontWeight:600, color:'var(--color-text-muted)', whiteSpace:'nowrap' }}>{logo.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────── FEATURES ─────────────── */}
      <section id="features" ref={featuresRef} style={{ padding:'96px 0', borderBottom:'1px solid var(--color-border-muted)' }}>
        <div style={{ maxWidth:'1140px', margin:'0 auto', padding:'0 24px' }}>
          <div style={{ textAlign:'center', marginBottom:'56px' }} className="reveal">
            <p className="eyebrow" style={{ marginBottom:'12px' }}>Features</p>
            <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.8rem,4vw,2.6rem)', fontWeight:800, lineHeight:1.1, letterSpacing:'-0.02em', marginBottom:'16px' }}>
              Everything You Need to Track<br/><span style={{ fontStyle:'italic', color:'var(--color-brand-primary)' }}>Expiry Dates</span>
            </h2>
            <p style={{ color:'var(--color-text-secondary)', fontSize:'1rem', maxWidth:'500px', margin:'0 auto', lineHeight:1.7 }}>
              A complete smart notification system built for homes, pharmacies, and retail.
            </p>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(300px, 1fr))', gap:'20px' }}>
            {features.map((f, i) => (
              <div key={i} className={`reveal reveal-d${Math.min(i+1,6)}`}>
                <FeatureCard icon={f.icon} title={f.title} description={f.desc} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── HOW IT WORKS ─────────────── */}
      <section id="how-it-works" ref={howRef} style={{ padding:'96px 0', borderBottom:'1px solid var(--color-border-muted)' }}>
        <div style={{ maxWidth:'1140px', margin:'0 auto', padding:'0 24px' }}>
          <div style={{ textAlign:'center', marginBottom:'56px' }} className="reveal">
            <p className="eyebrow" style={{ marginBottom:'12px' }}>Process</p>
            <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.8rem,4vw,2.6rem)', fontWeight:800, lineHeight:1.1, letterSpacing:'-0.02em', marginBottom:'16px' }}>
              How ExpiryGuard <span style={{ fontStyle:'italic', color:'var(--color-brand-primary)' }}>Works</span>
            </h2>
            <p style={{ color:'var(--color-text-secondary)', fontSize:'1rem', maxWidth:'420px', margin:'0 auto', lineHeight:1.7 }}>
              Set up in minutes. Let the system do the rest.
            </p>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:'20px', alignItems:'center' }} className="steps-grid">
            {steps.map((step, i) => (
              <div key={i} className={`k-card step-card reveal reveal-d${i+1}`} style={{ position:'relative', overflow:'hidden' }}>
                <div className="step-bg-num" style={{ position:'absolute', top:0, right:12, fontFamily:'var(--font-display)', fontSize:'5rem', fontWeight:800, color:'var(--color-border)', lineHeight:1, pointerEvents:'none', userSelect:'none', transition:'color 300ms' }}>
                  {step.num}
                </div>
                <div className="icon-wrap icon-wrap-outlined" style={{ marginBottom:'18px', position:'relative', zIndex:1 }}>
                  <step.icon size={22} />
                </div>
                <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1.1rem', fontWeight:700, marginBottom:'12px', lineHeight:1.2, position:'relative', zIndex:1 }}>{step.title}</h3>
                <p style={{ fontSize:'0.875rem', color:'var(--color-text-secondary)', lineHeight:1.7, position:'relative', zIndex:1 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── STATS ─────────────── */}
      <section ref={statsRef} style={{ padding:'80px 0', background:'var(--color-bg-surface)', borderBottom:'1px solid var(--color-border-muted)' }}>
        <div style={{ maxWidth:'1140px', margin:'0 auto', padding:'0 24px' }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))', gap:'32px' }}>
            {stats.map((s, i) => (
              <div key={i} className={`reveal reveal-d${i+1}`} style={{ textAlign:'center', cursor:'default' }}>
                <div style={{ fontFamily:'var(--font-display)', fontSize:'clamp(2.5rem,5vw,3.5rem)', fontWeight:800, color:'var(--color-brand-primary)', lineHeight:1, marginBottom:'8px', transition:'transform 200ms cubic-bezier(0.34,1.56,0.64,1), text-shadow 200ms' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.06)'; e.currentTarget.style.textShadow = 'var(--shadow-glow)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.textShadow = 'none'; }}>
                  {s.value}
                </div>
                <div style={{ fontSize:'0.85rem', color:'var(--color-text-muted)', fontWeight:500 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── USE CASES ─────────────── */}
      <section ref={useCaseRef} style={{ padding:'96px 0', borderBottom:'1px solid var(--color-border-muted)' }}>
        <div style={{ maxWidth:'1140px', margin:'0 auto', padding:'0 24px' }}>
          <div style={{ textAlign:'center', marginBottom:'56px' }} className="reveal">
            <p className="eyebrow" style={{ marginBottom:'12px' }}>Use Cases</p>
            <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.8rem,4vw,2.6rem)', fontWeight:800, lineHeight:1.1, letterSpacing:'-0.02em' }}>
              Built For <span style={{ fontStyle:'italic', color:'var(--color-brand-primary)' }}>Everyone</span>
            </h2>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))', gap:'20px' }}>
            {useCases.map((uc, i) => (
              <div key={i} className={`k-card reveal reveal-d${i+1}`} style={{ cursor:'default' }}>
                <div className="icon-wrap" style={{ marginBottom:'18px' }}>
                  <uc.icon size={22} />
                </div>
                <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1.15rem', fontWeight:700, marginBottom:'12px' }}>{uc.title}</h3>
                <p style={{ fontSize:'0.875rem', color:'var(--color-text-secondary)', lineHeight:1.7 }}>{uc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── TESTIMONIALS ─────────────── */}
      <section id="testimonials" ref={testiRef} style={{ padding:'96px 0', background:'var(--color-bg-surface)', borderBottom:'1px solid var(--color-border-muted)' }}>
        <div style={{ maxWidth:'1140px', margin:'0 auto', padding:'0 24px' }}>
          <div style={{ textAlign:'center', marginBottom:'56px' }} className="reveal">
            <p className="eyebrow" style={{ marginBottom:'12px' }}>Testimonials</p>
            <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.8rem,4vw,2.6rem)', fontWeight:800, lineHeight:1.1, letterSpacing:'-0.02em', marginBottom:'16px' }}>
              What Our Users <span style={{ fontStyle:'italic', color:'var(--color-brand-primary)' }}>Say</span>
            </h2>
            <p style={{ color:'var(--color-text-secondary)', fontSize:'1rem', maxWidth:'420px', margin:'0 auto', lineHeight:1.7 }}>
              Real feedback from households, pharmacies, and retail teams.
            </p>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(320px, 1fr))', gap:'20px' }}>
            {testimonials.map((t, i) => (
              <div key={i} className={`k-card testi-card reveal reveal-d${Math.min(i%3+1,6)}`}>
                {/* Stars */}
                <div style={{ display:'flex', gap:'3px', marginBottom:'16px' }}>
                  {Array.from({ length: t.stars }).map((_, si) => (
                    <Star key={si} size={13} fill="#c8f53a" color="#c8f53a"
                      style={{ transition:'transform 150ms', transitionDelay:`${si*40}ms` }} />
                  ))}
                </div>
                <p style={{ fontSize:'0.9rem', color:'var(--color-text-secondary)', lineHeight:1.75, marginBottom:'20px', fontStyle:'italic' }}>
                  "{t.quote}"
                </p>
                <div style={{ display:'flex', alignItems:'center', gap:'12px', paddingTop:'16px', borderTop:'1px solid var(--color-border-muted)' }}>
                  <div style={{ width:38, height:38, borderRadius:'9999px', background:'var(--color-brand-subtle)', border:'1.5px solid var(--color-brand-muted)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, transition:'transform 250ms cubic-bezier(0.34,1.56,0.64,1), box-shadow 250ms' }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.12)'; e.currentTarget.style.boxShadow = 'var(--shadow-glow)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none'; }}>
                    <span style={{ fontSize:'0.7rem', fontWeight:700, color:'var(--color-brand-primary)', fontFamily:'var(--font-display)' }}>{t.initial}</span>
                  </div>
                  <div>
                    <p style={{ fontSize:'0.875rem', fontWeight:700, color:'var(--color-text-primary)', fontFamily:'var(--font-display)' }}>{t.name}</p>
                    <p style={{ fontSize:'0.75rem', color:'var(--color-text-muted)' }}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────── CONTACT ─────────────── */}
      <section id="contact" ref={contactRef} style={{ padding:'96px 0', borderBottom:'1px solid var(--color-border-muted)' }}>
        <div style={{ maxWidth:'1140px', margin:'0 auto', padding:'0 24px' }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'64px', alignItems:'start' }} className="contact-grid">

            {/* Left */}
            <div className="reveal reveal-left">
              <p className="eyebrow" style={{ marginBottom:'12px' }}>Contact</p>
              <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.8rem,4vw,2.5rem)', fontWeight:800, lineHeight:1.1, letterSpacing:'-0.02em', marginBottom:'20px' }}>
                Get In <span style={{ fontStyle:'italic', color:'var(--color-brand-primary)' }}>Touch</span>
              </h2>
              <p style={{ color:'var(--color-text-secondary)', fontSize:'0.95rem', lineHeight:1.7, marginBottom:'36px' }}>
                Have a question, integration request, or want to use ExpiryGuard for your organisation? We'd love to hear from you.
              </p>
              {[
                { icon:Mail,        label:'Email',    value:'hello@expiryguard.io' },
                { icon:ShieldCheck, label:'Support',  value:'support@expiryguard.io' },
                { icon:Zap,         label:'Response', value:'Within 24 hours' },
              ].map((item, i) => (
                <div key={i} style={{ display:'flex', alignItems:'center', gap:'14px', marginBottom:'16px', transition:'transform 200ms' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'translateX(4px)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'translateX(0)'}>
                  <div className="icon-wrap icon-wrap-tinted" style={{ width:40, height:40 }}>
                    <item.icon size={16} />
                  </div>
                  <div>
                    <p style={{ fontSize:'0.7rem', fontWeight:600, letterSpacing:'0.08em', textTransform:'uppercase', color:'var(--color-text-muted)', marginBottom:'2px' }}>{item.label}</p>
                    <p style={{ fontSize:'0.875rem', color:'var(--color-text-secondary)' }}>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right — contact form */}
            <div className="k-card reveal reveal-right" style={{ borderRadius:'16px' }}>
              <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1.2rem', fontWeight:700, marginBottom:'24px' }}>Send a Message</h3>
              <form onSubmit={handleContact}>
                {[
                  { key:'name',    label:'Full Name',      type:'text',  ph:'Your name' },
                  { key:'email',   label:'Email Address',  type:'email', ph:'you@company.com' },
                ].map(({ key, label, type, ph }) => (
                  <div key={key} style={{ marginBottom:'16px' }} className="contact-row">
                    <label style={{ display:'block', fontSize:'0.8rem', fontWeight:600, color:'var(--color-text-secondary)', marginBottom:'6px', letterSpacing:'0.02em' }}>{label}</label>
                    <input className="k-input" type={type} placeholder={ph}
                      value={contactForm[key]}
                      onChange={e => setContactForm(p => ({ ...p, [key]: e.target.value }))} />
                  </div>
                ))}
                <div style={{ marginBottom:'20px' }} className="contact-row">
                  <label style={{ display:'block', fontSize:'0.8rem', fontWeight:600, color:'var(--color-text-secondary)', marginBottom:'6px', letterSpacing:'0.02em' }}>Message</label>
                  <textarea className="k-input" rows={5} placeholder="Tell us how we can help..."
                    style={{ resize:'vertical', minHeight:'120px' }}
                    value={contactForm.message}
                    onChange={e => setContactForm(p => ({ ...p, message: e.target.value }))} />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width:'100%', justifyContent:'center', gap:'8px' }} disabled={sending}>
                  {sending ? 'Sending…' : (<><Send size={16} /> Send Message</>)}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────── FINAL CTA ─────────────── */}
      <section ref={ctaRef} style={{ padding:'96px 0', background:'var(--color-bg-surface)', borderBottom:'1px solid var(--color-border-muted)', textAlign:'center', position:'relative', overflow:'hidden' }}>
        <div className="cta-bg-glow" style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(200,245,58,.07) 0%, transparent 70%)', pointerEvents:'none' }} />
        <div style={{ maxWidth:'600px', margin:'0 auto', padding:'0 24px', position:'relative' }} className="reveal">
          <span style={{ color:'var(--color-brand-primary)', fontSize:'2rem', lineHeight:1, display:'block', marginBottom:'20px' }}>✦</span>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(2rem,4vw,2.8rem)', fontWeight:800, lineHeight:1.1, letterSpacing:'-0.02em', marginBottom:'16px' }}>
            Start Tracking Your Products <span style={{ fontStyle:'italic', color:'var(--color-brand-primary)' }}>Today</span>
          </h2>
          <p style={{ color:'var(--color-text-secondary)', fontSize:'1rem', marginBottom:'36px', lineHeight:1.7 }}>
            Free to use. Takes less than 2 minutes to set up.
          </p>
          <Link to="/register" className="btn btn-primary btn-lg" style={{ gap:'8px' }}>
            Get Started Free <ArrowRight size={18} />
          </Link>
          <p style={{ marginTop:'20px', fontSize:'0.875rem', color:'var(--color-text-muted)' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color:'var(--color-brand-primary)', textDecoration:'none', fontWeight:600, transition:'opacity 150ms' }}
              onMouseEnter={e => e.currentTarget.style.opacity = '.7'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
              Log in
            </Link>
          </p>
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 768px) {
          .hero-grid    { grid-template-columns: 1fr !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
          .steps-grid   { grid-template-columns: 1fr !important; }
        }
        @keyframes ping-slow {
          0%,100% { transform:scale(1); opacity:1; }
          50%      { transform:scale(1.6); opacity:.5; }
        }
      `}</style>
    </div>
  );
};

export default Landing;
