import React from 'react';
import { getStatusChipClass, getStatusLabel } from '../utils/dateHelpers';

const StatusBadge = ({ status }) => (
  <span className={getStatusChipClass(status)}
    style={{ cursor: 'default', transition: 'transform 150ms, box-shadow 150ms' }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}>
    {getStatusLabel(status)}
  </span>
);

export default StatusBadge;
