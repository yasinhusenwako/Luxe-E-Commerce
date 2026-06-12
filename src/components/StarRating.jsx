import React from 'react';

const StarRating = ({ rating = 5, size = 'sm' }) => {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.25;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  const sizeClass = size === 'xs' ? 'text-[14px]' : size === 'sm' ? 'text-[18px]' : 'text-[24px]';

  return (
    <div className="flex text-primary items-center">
      {[...Array(fullStars)].map((_, i) => (
        <span key={`full-${i}`} className={`material-symbols-outlined ${sizeClass}`} style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
      ))}
      {hasHalf && (
        <span className={`material-symbols-outlined ${sizeClass}`} style={{ fontVariationSettings: "'FILL' 1" }}>star_half</span>
      )}
      {[...Array(Math.max(0, emptyStars))].map((_, i) => (
        <span key={`empty-${i}`} className={`material-symbols-outlined text-surface-variant ${sizeClass}`} style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
      ))}
    </div>
  );
};

export default StarRating;
export { StarRating };
