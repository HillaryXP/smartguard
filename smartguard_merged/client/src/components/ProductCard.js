import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Package, ChevronRight } from 'lucide-react';
import StatusBadge from './StatusBadge';
import ConfirmDialog from './ConfirmDialog';
import { formatDate, getDaysLeftLabel, getDaysLeftColor } from '../utils/dateHelpers';
import api from '../utils/api';
import toast from 'react-hot-toast';

const ProductCard = ({ product, onDeleted }) => {
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);
  const [hovered, setHovered] = useState(false);

  const handleDelete = async () => {
    try {
      await api.delete(`/products/${product._id}`);
      toast.success('Product removed');
      onDeleted?.(product._id);
    } catch {
      toast.error('Failed to delete product');
    }
    setShowConfirm(false);
  };

  const daysLabel = getDaysLeftLabel(product.expiryDate);
  const daysColor = getDaysLeftColor(product.expiryDate);

  const accentColor =
    product.status === 'active'        ? 'rgba(74,222,128,.55)'  :
    product.status === 'expiring_soon' ? 'rgba(251,191,36,.55)'  :
                                         'rgba(248,113,113,.55)';

  return (
    <>
      <div
        className="product-card-wrap"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div
          className="k-card"
          style={{ padding: 0, cursor: 'pointer', overflow: 'hidden',
            boxShadow: hovered ? `0 0 0 1px var(--color-brand-muted), 0 12px 36px rgba(0,0,0,.4)` : undefined,
          }}
          onClick={() => navigate(`/products/${product._id}`)}>

          {/* Status accent bar */}
          <div style={{
            height: '3px',
            background: accentColor,
            transition: 'height 200ms ease',
            ...(hovered ? { height: '4px' } : {}),
          }} />

          <div style={{ padding: '20px' }}>
            {/* Header row */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '16px' }}>
              {/* Thumb */}
              <div style={{ width: 52, height: 52, borderRadius: '8px', overflow: 'hidden', flexShrink: 0, background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'border-color 200ms, transform 200ms cubic-bezier(0.34,1.56,0.64,1)',
                ...(hovered ? { borderColor: 'var(--color-brand-muted)', transform: 'scale(1.05)' } : {}),
              }}>
                {product.imageUrl ? (
                  <img src={product.imageUrl} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <Package size={22} color={hovered ? 'var(--color-brand-muted)' : 'var(--color-text-muted)'} style={{ transition: 'color 200ms' }} />
                )}
              </div>

              {/* Name + brand */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '0.975rem', fontWeight: 700, color: 'var(--color-text-primary)', lineHeight: 1.2, marginBottom: '3px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  transition: 'color 200ms',
                  ...(hovered ? { color: 'var(--color-brand-primary)' } : {}),
                }}>{product.name}</h3>
                {product.brand && <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{product.brand}</p>}
              </div>

              {/* Chevron */}
              <ChevronRight size={16} color="var(--color-text-muted)"
                style={{ flexShrink: 0, transition: 'transform 200ms cubic-bezier(0.34,1.56,0.64,1), color 200ms',
                  ...(hovered ? { transform: 'translateX(3px)', color: 'var(--color-brand-primary)' } : {}),
                }} />
            </div>

            {/* Status + days */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <StatusBadge status={product.status} />
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: daysColor, transition: 'letter-spacing 200ms', ...(hovered ? { letterSpacing: '0.02em' } : {}) }}>
                {daysLabel}
              </span>
            </div>

            {/* Footer */}
            <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--color-border-muted)', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              borderColor: hovered ? 'var(--color-border)' : 'var(--color-border-muted)',
              transition: 'border-color 200ms',
            }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                Expires {formatDate(product.expiryDate)}
              </span>
              <button
                onClick={e => { e.stopPropagation(); setShowConfirm(true); }}
                style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', padding: '5px', borderRadius: '6px', display: 'flex', transition: 'color 150ms, background 150ms, transform 150ms' }}
                onMouseEnter={e => { e.currentTarget.style.color = '#fca5a5'; e.currentTarget.style.background = 'rgba(248,113,113,.1)'; e.currentTarget.style.transform = 'scale(1.15)'; }}
                onMouseLeave={e => { e.currentTarget.style.color = 'var(--color-text-muted)'; e.currentTarget.style.background = 'transparent'; e.currentTarget.style.transform = 'scale(1)'; }}>
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={showConfirm}
        title="Delete Product"
        message={`Remove "${product.name}" from your inventory? This cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setShowConfirm(false)}
      />
    </>
  );
};

export default ProductCard;
