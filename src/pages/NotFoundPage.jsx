import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex-grow flex flex-col items-center justify-center px-margin py-20 text-center min-h-[60vh]">
      {/* Decorative number */}
      <div className="relative mb-8 select-none">
        <span className="text-[10rem] md:text-[14rem] font-black text-outline-variant/20 leading-none tracking-tighter">
          404
        </span>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
            <span
              className="material-symbols-outlined text-primary text-[52px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              search_off
            </span>
          </div>
        </div>
      </div>

      <h1 className="text-3xl md:text-4xl font-bold text-on-background mb-3 tracking-tight">
        Page Not Found
      </h1>
      <p className="text-on-surface-variant text-base leading-relaxed max-w-md mb-10">
        The page you're looking for may have been moved, renamed, or doesn't exist. 
        Let's get you back on track.
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center justify-center gap-2 border border-outline-variant/60 text-on-surface font-semibold px-7 py-3.5 rounded-xl hover:bg-surface-container-low transition-colors text-sm uppercase tracking-wider active:scale-95"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Go Back
        </button>
        <Link
          to="/"
          className="flex items-center justify-center gap-2 bg-primary text-on-primary font-bold px-7 py-3.5 rounded-xl hover:bg-primary/90 transition-all shadow-sm active:scale-95 text-sm uppercase tracking-wider"
        >
          <span className="material-symbols-outlined text-[18px]">home</span>
          Back to Home
        </Link>
        <Link
          to="/shop"
          className="flex items-center justify-center gap-2 border border-primary/30 text-primary font-bold px-7 py-3.5 rounded-xl hover:bg-primary/5 transition-colors text-sm uppercase tracking-wider active:scale-95"
        >
          <span className="material-symbols-outlined text-[18px]">storefront</span>
          Shop All
        </Link>
      </div>

      {/* Quick links */}
      <div className="mt-14 flex flex-wrap justify-center gap-4">
        {[
          { label: 'New Arrivals', to: '/shop?tag=new' },
          { label: 'On Sale', to: '/shop?tag=sale' },
          { label: 'Accessories', to: '/shop?category=Accessories' },
          { label: 'Skincare', to: '/shop?category=Skincare' },
          { label: 'Electronics', to: '/shop?category=Electronics' },
        ].map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="text-sm text-on-surface-variant hover:text-primary font-medium transition-colors underline underline-offset-2"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default NotFoundPage;
export { NotFoundPage };
