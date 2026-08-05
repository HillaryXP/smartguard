import React from 'react';
import { CheckCircle2, Clock } from 'lucide-react';

const NotificationBadge = ({ label, sent }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: '10px',
    padding: '10px 14px', borderRadius: '8px',
    background: sent ? 'rgba(200,245,58,.06)' : 'var(--color-bg-elevated)',
    border: `1px solid ${sent ? 'var(--color-brand-subtle)' : 'var(--color-border-muted)'}`,
    transition: 'background 200ms, border-color 200ms, transform 180ms',
    cursor: 'default',
  }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateX(3px)'; e.currentTarget.style.borderColor = sent ? 'var(--color-brand-muted)' : 'var(--color-border)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'translateX(0)'; e.currentTarget.style.borderColor = sent ? 'var(--color-brand-subtle)' : 'var(--color-border-muted)'; }}>
    {sent
      ? <CheckCircle2 size={16} color="var(--color-brand-primary)" />
      : <Clock size={16} color="var(--color-text-muted)" />
    }
    <span style={{ fontSize: '0.8rem', color: sent ? 'var(--color-text-secondary)' : 'var(--color-text-muted)', fontWeight: 500, flex: 1 }}>{label}</span>
    <span style={{ fontSize: '0.7rem', fontWeight: 600, color: sent ? 'var(--color-brand-primary)' : 'var(--color-text-muted)' }}>
      {sent ? 'Sent ✓' : 'Pending'}
    </span>
  </div>
);

export default NotificationBadge;
