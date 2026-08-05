import React from 'react';

const StatsCard = ({ icon: Icon, label, value, iconColor, iconBg }) => (
  <div className="k-card"
    style={{ display: 'flex', alignItems: 'center', gap: '16px', cursor: 'default' }}>
    <div className="icon-wrap icon-wrap-tinted flex-shrink-0"
      style={{
        background:   iconBg || 'var(--color-brand-subtle)',
        borderColor:  iconColor || 'var(--color-brand-muted)',
        color:        iconColor || 'var(--color-brand-primary)',
        transition: 'transform 220ms cubic-bezier(0.34,1.56,0.64,1), box-shadow 220ms',
      }}>
      <Icon size={22} />
    </div>
    <div>
      <p className="stat-num"
        style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 800, lineHeight: 1, color: 'var(--color-text-primary)' }}>
        {value}
      </p>
      <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '3px', fontWeight: 500 }}>
        {label}
      </p>
    </div>
  </div>
);

export default StatsCard;
