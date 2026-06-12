import React from 'react';

const Badge = ({ type = 'New', children }) => {
  const getColors = () => {
    switch (type.toLowerCase()) {
      case 'new':
      case 'new arrival':
        return 'bg-primary-container text-on-primary-container';
      case 'sale':
        return 'bg-secondary-container text-on-secondary-container';
      case 'bestseller':
        return 'bg-outline-variant/50 text-on-surface';
      case 'delivered':
      case 'completed':
        return 'bg-emerald-100 text-emerald-800';
      case 'processing':
      case 'pending':
        return 'bg-amber-100 text-amber-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-surface-container text-on-surface-variant';
    }
  };

  return (
    <span className={`px-3 py-1 rounded-full font-sans text-[11px] font-semibold tracking-wider uppercase ${getColors()}`}>
      {children || type}
    </span>
  );
};

export default Badge;
export { Badge };
