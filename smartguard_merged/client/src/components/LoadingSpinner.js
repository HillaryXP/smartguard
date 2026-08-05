import React from 'react';

const LoadingSpinner = ({ size = 'md', text = '' }) => {
  const sizeMap = { sm: 18, md: 32, lg: 48 };
  const s = sizeMap[size] || 32;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
      <svg width={s} height={s} viewBox="0 0 32 32" fill="none"
        style={{ animation: 'spin 0.75s linear infinite' }}>
        <circle cx="16" cy="16" r="12" stroke="var(--color-border)" strokeWidth="3"/>
        <path d="M16 4 A12 12 0 0 1 28 16" stroke="var(--color-brand-primary)" strokeWidth="3" strokeLinecap="round"/>
      </svg>
      {text && <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>{text}</p>}
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default LoadingSpinner;
