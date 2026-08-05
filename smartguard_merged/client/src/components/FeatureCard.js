import React from 'react';

const FeatureCard = ({ icon: Icon, title, description }) => (
  <div className="k-card" style={{ cursor: 'default', height: '100%' }}>
    <div className="icon-wrap icon-wrap-tinted" style={{ marginBottom: '18px' }}>
      <Icon size={22} />
    </div>
    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: '10px', lineHeight: 1.2, transition: 'color 200ms' }}>
      {title}
    </h3>
    <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
      {description}
    </p>
  </div>
);

export default FeatureCard;
