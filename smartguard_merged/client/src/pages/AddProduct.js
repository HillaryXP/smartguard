import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Scan, Save, X } from 'lucide-react';
import Navbar from '../components/Navbar';
import BarcodeScanner from '../components/BarcodeScanner';
import LoadingSpinner from '../components/LoadingSpinner';
import useScrollReveal from '../hooks/useScrollReveal';
import api from '../utils/api';
import toast from 'react-hot-toast';

const UNITS = ['pieces','bottles','packs','boxes','cartons','kg','g','litres','ml','tablets','capsules','sachets','cans'];
const defaultForm = { name:'', brand:'', category:'', barcode:'', quantity:1, unit:'pieces', expiryDate:'', manufactureDate:'', imageUrl:'' };

const Field = ({ label, children }) => (
  <div>
    <label style={{ display:'block', fontSize:'0.8rem', fontWeight:600, color:'var(--color-text-secondary)', marginBottom:'6px', letterSpacing:'0.02em' }}>{label}</label>
    {children}
  </div>
);

const AddProduct = () => {
  const [form, setForm]           = useState(defaultForm);
  const [showScanner, setShowScanner] = useState(false);
  const [scanning, setScanning]   = useState(false);
  const [saving, setSaving]       = useState(false);
  const navigate = useNavigate();
  const pageRef  = useScrollReveal();

  const set = (field, val) => setForm(prev => ({ ...prev, [field]: val }));

  const handleScan = async (barcode) => {
    setShowScanner(false);
    setScanning(true);
    set('barcode', barcode);
    try {
      const res = await api.get(`/barcode/${barcode}`);
      if (res.data.found) {
        setForm(prev => ({
          ...prev, barcode,
          name:     res.data.name     || prev.name,
          brand:    res.data.brand    || prev.brand,
          category: res.data.category || prev.category,
          imageUrl: res.data.imageUrl || prev.imageUrl,
        }));
        toast.success('Product info loaded from barcode!');
      } else {
        set('barcode', barcode);
        toast('Product not found — fill in the details manually.', { icon: 'ℹ️' });
      }
    } catch { toast.error('Barcode lookup failed. Fill in manually.'); }
    finally   { setScanning(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.expiryDate) { toast.error('Product name and expiry date are required'); return; }
    setSaving(true);
    try {
      await api.post('/products', form);
      toast.success('Product added successfully!');
      navigate('/dashboard');
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to save product'); }
    finally { setSaving(false); }
  };

  return (
    <div style={{ minHeight:'100vh', background:'var(--color-bg-base)' }}>
      <Navbar />
      {showScanner && <BarcodeScanner onScan={handleScan} onClose={() => setShowScanner(false)} />}

      <main ref={pageRef} style={{ maxWidth:'680px', margin:'0 auto', padding:'40px 24px' }} className="add-product-page">

        {/* Header */}
        <div style={{ marginBottom:'32px' }} className="anim-fade-up">
          <p className="eyebrow" style={{ marginBottom:'6px' }}>Add Product</p>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'2rem', fontWeight:800, lineHeight:1.1, letterSpacing:'-0.02em', marginBottom:'6px' }}>
            Track a New <span style={{ fontStyle:'italic', color:'var(--color-brand-primary)' }}>Product</span>
          </h1>
          <p style={{ color:'var(--color-text-muted)', fontSize:'0.875rem' }}>
            Scan a barcode or fill in manually. Expiry date is required.
          </p>
        </div>

        {/* Scan button card */}
        <div className="k-card reveal" style={{ marginBottom:'24px', borderRadius:'12px', padding:'20px' }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:'16px', flexWrap:'wrap' }}>
            <div>
              <h3 style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:'0.975rem', marginBottom:'4px' }}>Scan Barcode</h3>
              <p style={{ fontSize:'0.8rem', color:'var(--color-text-muted)' }}>Auto-fill product info from barcode</p>
            </div>
            <button onClick={() => setShowScanner(true)} className="btn btn-primary" disabled={scanning} style={{ gap:'8px', flexShrink:0 }}>
              {scanning ? <LoadingSpinner size="sm" /> : <Scan size={16} />}
              {scanning ? 'Looking up…' : 'Scan Barcode'}
            </button>
          </div>
          {form.barcode && (
            <div style={{ marginTop:'12px', paddingTop:'12px', borderTop:'1px solid var(--color-border-muted)', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
              <span style={{ fontSize:'0.75rem', color:'var(--color-text-muted)' }}>
                Barcode: <span style={{ color:'var(--color-brand-primary)', fontFamily:'monospace' }}>{form.barcode}</span>
              </span>
              <button onClick={() => set('barcode','')} style={{ background:'transparent', border:'none', cursor:'pointer', color:'var(--color-text-muted)', display:'flex', padding:'2px', borderRadius:'4px', transition:'color 150ms, background 150ms' }}
                onMouseEnter={e => { e.currentTarget.style.color = '#fca5a5'; e.currentTarget.style.background = 'rgba(248,113,113,.1)'; }}
                onMouseLeave={e => { e.currentTarget.style.color = 'var(--color-text-muted)'; e.currentTarget.style.background = 'transparent'; }}>
                <X size={14} />
              </button>
            </div>
          )}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="k-card reveal reveal-d1" style={{ borderRadius:'16px', display:'flex', flexDirection:'column', gap:'18px' }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'16px' }}>
              <div style={{ gridColumn:'1 / -1' }}>
                <Field label="Product Name *">
                  <input className="k-input" type="text" placeholder="e.g. Organic Oat Milk" required
                    value={form.name} onChange={e => set('name', e.target.value)} />
                </Field>
              </div>
              <Field label="Brand">
                <input className="k-input" type="text" placeholder="e.g. Oatly"
                  value={form.brand} onChange={e => set('brand', e.target.value)} />
              </Field>
              <Field label="Category">
                <input className="k-input" type="text" placeholder="e.g. Beverages"
                  value={form.category} onChange={e => set('category', e.target.value)} />
              </Field>
              <Field label="Quantity">
                <input className="k-input" type="number" min="1"
                  value={form.quantity} onChange={e => set('quantity', Number(e.target.value))} />
              </Field>
              <Field label="Unit">
                <select className="k-input" value={form.unit} onChange={e => set('unit', e.target.value)}
                  style={{ cursor:'pointer', appearance:'none' }}>
                  {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
                </select>
              </Field>
              <Field label="Manufacture Date">
                <input className="k-input" type="date"
                  value={form.manufactureDate} onChange={e => set('manufactureDate', e.target.value)} />
              </Field>
              <Field label="Expiry Date *">
                <input className="k-input" type="date" required
                  value={form.expiryDate} onChange={e => set('expiryDate', e.target.value)} />
              </Field>
              <div style={{ gridColumn:'1 / -1' }}>
                <Field label="Image URL (optional)">
                  <input className="k-input" type="url" placeholder="https://…"
                    value={form.imageUrl} onChange={e => set('imageUrl', e.target.value)} />
                </Field>
              </div>
              {form.imageUrl && (
                <div style={{ gridColumn:'1 / -1' }}>
                  <img src={form.imageUrl} alt="Preview"
                    style={{ height:72, width:72, objectFit:'cover', borderRadius:'8px', border:'1px solid var(--color-border)', transition:'transform 200ms, box-shadow 200ms' }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.boxShadow = 'var(--shadow-glow)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none'; }} />
                </div>
              )}
            </div>

            <div style={{ display:'flex', gap:'12px', paddingTop:'8px', borderTop:'1px solid var(--color-border-muted)' }}>
              <button type="button" onClick={() => navigate('/dashboard')} className="btn btn-ghost">Cancel</button>
              <button type="submit" className="btn btn-primary" style={{ flex:1, justifyContent:'center', gap:'8px' }} disabled={saving}>
                {saving ? <LoadingSpinner size="sm" /> : <Save size={16} />}
                {saving ? 'Saving…' : 'Save Product'}
              </button>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
};

export default AddProduct;
