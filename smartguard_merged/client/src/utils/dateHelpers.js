export const formatDate = (date) => {
  if (!date) return '—';
  return new Date(date).toLocaleDateString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
};

export const getDaysLeft = (expiryDate) => {
  const now = new Date();
  const diff = new Date(expiryDate) - now;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

export const getDaysLeftLabel = (expiryDate) => {
  const days = getDaysLeft(expiryDate);
  if (days < 0) return `${Math.abs(days)}d ago`;
  if (days === 0) return 'Today';
  if (days === 1) return '1 day left';
  return `${days} days left`;
};

export const getDaysLeftColor = (expiryDate) => {
  const days = getDaysLeft(expiryDate);
  if (days <= 0) return '#fca5a5';
  if (days <= 7) return '#fcd34d';
  return '#86efac';
};

export const getStatusChipClass = (status) => {
  switch (status) {
    case 'active': return 'chip chip-active';
    case 'expiring_soon': return 'chip chip-expiring';
    case 'expired': return 'chip chip-expired';
    default: return 'chip chip-muted';
  }
};

export const getStatusLabel = (status) => {
  switch (status) {
    case 'active': return 'Active';
    case 'expiring_soon': return 'Expiring Soon';
    case 'expired': return 'Expired';
    default: return status;
  }
};
