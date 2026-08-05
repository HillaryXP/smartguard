import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Edit2, Save, Trash2, ArrowLeft, Package } from 'lucide-react';
import Navbar from '../components/Navbar';
import StatusBadge from '../components/StatusBadge';
import NotificationBadge from '../components/NotificationBadge';
import ConfirmDialog from '../components/ConfirmDialog';
import LoadingSpinner from '../components/LoadingSpinner';
import useScrollReveal from '../hooks/useScrollReveal';
import { formatDate, getDaysLeftLabel, getDaysLeftColor } from '../utils/dateHelpers';
import api from '../utils/api';
import toast from 'react-hot-toast';

const UNITS = ['pieces','bottles','packs','boxes','cartons','kg','g','litres','ml','tablets','capsules','sachets','cans'];

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct]     = useState(null);
  const [loading, setLoading]     = useState(true);
  const [editing, setEditing]     = useState(false);
  const [form, setForm]           = useState({});
  const [saving, setSaving]       = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const pageRef = useScrollReveal();

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(res => { setProduct(res.data); setForm(res.data); })
      .catch(() => { toast.error('Product not found'); navigate('/dashboard'); })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const set = (field, val) => setForm(prev => ({ ...prev, [field]: val }));

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await api.put(`/products/${id}`, form);
      setProduct(res.data); setForm(res.data); setEditing(false);
      toast.success('Product updated');
    } catch (err) { toast.error(err.response?.data?.message || 'Update failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/products/${id}`);
      toast.success('Product deleted');
      navigate('/dashboard');
    } catch { toast.error('Failed to delete'); }
  };

  if (loading) return (
    <div style={{ minHeight:'100vh', background:'var(--color-bg-base)' }}>
      <Navbar />
      <div style={{ display:'flex', justifyContent:'center', padding:'100px 0' }}>
        <LoadingSpinner size="lg" text="Loading product…" />
      </div>
    </div>
  );

  const daysColor  = getDaysLeftColor(product.expiryDate);
  const toDateInput = d => d ? new Date(d).toISOString().split('T')[0] : '';

  return (
    <div style={{ minHeight:'100vh', background:'var(--color-bg-base)' }}>
      <Navbar />
      <ConfirmDialog isOpen={showConfirm} title="Delete Product"
        message={`Remove "${product.name}" from your inventory?`}
        onConfirm={handleDelete} onCancel={() => setShowConfirm(false)} />

      <main ref={pageRef} style={{ maxWidth:'760px', margin:'0 auto', padding:'40px 24px' }}>

        {/* Back + actions */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'28px' }} className="anim-fade-up">
          <button onClick={() => navigate('/dashboard')} className="btn btn-ghost btn-sm"
            style={{ gap:'6px', paddingLeft:'8px', transition:'color 150ms, transform 150ms' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateX(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateX(0)'; }}>
            <ArrowLeft size={16} /> Back
          </button>
          <div style={{ display:'flex', gap:'8px' }}>
            {editing ? (
              <>
                <button onClick={() => { setEditing(false); setForm(product); }} className="btn btn-ghost btn-sm">Cancel</button>
                <button onClick={handleSave} className="btn btn-primary btn-sm" disabled={saving} style={{ gap:'6px' }}>
                  {saving ? <LoadingSpinner size="sm" /> : <Save size={14} />} Save
                </button>
              </>
            ) : (
              <>
                <button onClick={() => setEditing(true)} className="btn btn-outline btn-sm" style={{ gap:'6px' }}>
                  <Edit2 size={14} /> Edit
                </button>
                <button onClick={() => setShowConfirm(true)}
                  style={{ background:'rgba(239,68,68,.1)', border:'1px solid rgba(239,68,68,.25)', color:'#fca5a5', borderRadius:'4px', cursor:'pointer', padding:'6px 14px', fontSize:'0.75rem', fontWeight:600, display:'flex', alignItems:'center', gap:'5px', fontFamily:'var(--font-body)', transition:'background 150ms, border-color 150ms, transform 150ms' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,.18)'; e.currentTarget.style.borderColor = 'rgba(239,68,68,.5)'; e.currentTarget.style.transform = 'scale(1.03)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(239,68,68,.1)'; e.currentTarget.style.borderColor = 'rgba(239,68,68,.25)'; e.currentTarget.style.transform = 'scale(1)'; }}>
                  <Trash2 size={13} /> Delete
                </button>
              </>
            )}
          </div>
        </div>

        {/* Hero card */}
        <div className="k-card reveal" style={{ borderRadius:'16px', marginBottom:'20px', padding:0, overflow:'hidden' }}>
          <div style={{ height:4, background: product.status==='active' ? 'rgba(74,222,128,.5)' : product.status==='expiring_soon' ? 'rgba(251,191,36,.5)' : 'rgba(248,113,113,.5)', transition:'height 200ms' }} />
          <div style={{ padding:'28px 28px 24px', display:'flex', gap:'20px', alignItems:'flex-start' }}>
            <div style={{ width:80, height:80, borderRadius:'12px', overflow:'hidden', flexShrink:0, background:'var(--color-bg-elevated)', border:'1px solid var(--color-border)', display:'flex', alignItems:'center', justifyContent:'center', transition:'border-color 250ms, box-shadow 250ms, transform 250ms' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--color-brand-muted)'; e.currentTarget.style.boxShadow = 'var(--shadow-glow)'; e.currentTarget.style.transform = 'scale(1.04)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'scale(1)'; }}>
              {product.imageUrl
                ? <img src={product.imageUrl} alt={product.name} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
                : <Package size={30} color="var(--color-text-muted)" />
              }
            </div>
            <div style={{ flex:1, minWidth:0 }}>
              {editing
                ? <input className="k-input" value={form.name} onChange={e => set('name', e.target.value)}
                    style={{ fontFamily:'var(--font-display)', fontSize:'1.3rem', fontWeight:700, marginBottom:'8px', background:'var(--color-bg-elevated)' }} />
                : <h1 style={{ fontFamily:'var(--font-display)', fontSize:'1.4rem', fontWeight:800, lineHeight:1.1, marginBottom:'6px' }}>{product.name}</h1>
              }
              {editing
                ? <input className="k-input" value={form.brand||''} onChange={e => set('brand', e.target.value)} placeholder="Brand"
                    style={{ fontSize:'0.875rem', background:'var(--color-bg-elevated)', marginBottom:'10px' }} />
                : product.brand && <p style={{ fontSize:'0.875rem', color:'var(--color-text-muted)', marginBottom:'10px' }}>{product.brand}</p>
              }
              <div style={{ display:'flex', gap:'8px', flexWrap:'wrap', alignItems:'center' }}>
                <StatusBadge status={product.status} />
                <span style={{ fontSize:'0.8rem', fontWeight:700, color:daysColor }}>{getDaysLeftLabel(product.expiryDate)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detail grid */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'16px', marginBottom:'20px' }}>
          {[
            { label:'Expiry Date',      field:'expiryDate',      type:'date', required:true },
            { label:'Manufacture Date', field:'manufactureDate', type:'date' },
            { label:'Category',         field:'category',        type:'text' },
          ].map(({ label, field, type, required }) => (
            <div key={field} className="k-card reveal" style={{ padding:'16px 18px', borderRadius:'12px' }}>
              <p style={{ fontSize:'0.7rem', fontWeight:600, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--color-text-muted)', marginBottom:'6px' }}>{label}</p>
              {editing
                ? <input className="k-input" type={type} required={!!required}
                    value={type==='date' ? toDateInput(form[field]) : form[field]||''}
                    onChange={e => set(field, e.target.value)}
                    style={{ background:'var(--color-bg-elevated)', fontSize:'0.875rem' }} />
                : <p style={{ fontSize:'0.95rem', fontWeight:600, color: field==='expiryDate' ? daysColor : 'var(--color-text-primary)' }}>
                    {field==='expiryDate'||field==='manufactureDate' ? formatDate(product[field]) : (product[field]||'—')}
                  </p>
              }
            </div>
          ))}

          {/* Quantity */}
          <div className="k-card reveal" style={{ padding:'16px 18px', borderRadius:'12px' }}>
            <p style={{ fontSize:'0.7rem', fontWeight:600, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--color-text-muted)', marginBottom:'6px' }}>Quantity</p>
            {editing
              ? <div style={{ display:'flex', gap:'8px' }}>
                  <input className="k-input" type="number" min="1" value={form.quantity}
                    onChange={e => set('quantity', Number(e.target.value))}
                    style={{ background:'var(--color-bg-elevated)', fontSize:'0.875rem', width:'70px' }} />
                  <select className="k-input" value={form.unit} onChange={e => set('unit', e.target.value)}
                    style={{ background:'var(--color-bg-elevated)', fontSize:'0.875rem', flex:1, cursor:'pointer' }}>
                    {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
                  </select>
                </div>
              : <p style={{ fontSize:'0.95rem', fontWeight:600 }}>{product.quantity} {product.unit}</p>
            }
          </div>
        </div>

        {/* Notifications */}
        <div className="k-card reveal reveal-d1" style={{ borderRadius:'16px' }}>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'1rem', fontWeight:700, marginBottom:'16px' }}>Notification History</h2>
          <div style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
            <NotificationBadge label="7-day advance alert" sent={product.notificationSent?.sevenDays} />
            <NotificationBadge label="3-day advance alert" sent={product.notificationSent?.threeDays} />
            <NotificationBadge label="Expiry day alert"     sent={product.notificationSent?.expired} />
          </div>
          <p style={{ fontSize:'0.75rem', color:'var(--color-text-muted)', marginTop:'14px', lineHeight:1.6 }}>
            Alerts are sent automatically to your registered email address.
          </p>
        </div>

        {product.barcode && (
          <div className="reveal reveal-d2" style={{ marginTop:'16px', background:'var(--color-bg-surface)', border:'1px solid var(--color-border)', borderRadius:'12px', padding:'14px 18px', display:'flex', gap:'10px', alignItems:'center', transition:'border-color 200ms' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--color-brand-muted)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--color-border)'}>
            <span style={{ fontSize:'0.7rem', fontWeight:600, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--color-text-muted)' }}>Barcode</span>
            <span style={{ fontFamily:'monospace', fontSize:'0.875rem', color:'var(--color-brand-primary)' }}>{product.barcode}</span>
          </div>
        )}
      </main>
    </div>
  );
};

export default ProductDetails;
