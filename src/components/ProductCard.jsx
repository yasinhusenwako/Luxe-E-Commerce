import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { StarRating } from './StarRating';
import { Badge } from './Badge';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { addToast } = useToast();
  const [added, setAdded] = useState(false);
  const wishlisted = isWishlisted(product.id);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAdded(true);
    addToast({ message: `${product.name} added to cart`, type: 'success', icon: 'shopping_cart' });
    setTimeout(() => setAdded(false), 1800);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    addToast(
      wishlisted
        ? { message: 'Removed from wishlist', type: 'default', icon: 'heart_broken' }
        : { message: `${product.name} wishlisted`, type: 'wishlist', icon: 'favorite' }
    );
  };

  const salePercent = product.isSale && product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <div className="product-card bg-surface-container-lowest rounded-2xl border border-outline-variant/20 overflow-hidden transition-all duration-300 flex flex-col group relative shadow-sm hover:shadow-xl hover:-translate-y-1.5">

      {/* Badges */}
      <div className="absolute top-3.5 left-3.5 z-10 flex flex-col gap-1.5 pointer-events-none">
        {product.isNewArrival && <Badge type="new">New</Badge>}
        {product.isSale && salePercent && (
          <span className="bg-rose-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
            -{salePercent}%
          </span>
        )}
        {product.isBestseller && <Badge type="bestseller">Hot</Badge>}
      </div>

      {/* Image */}
      <Link to={`/product/${product.id}`} className="h-[62%] w-full bg-surface-container/40 overflow-hidden block relative flex-shrink-0">
        <img
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
          src={product.image}
          loading="lazy"
        />

        {/* Overlay with Quick Add */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
          <button
            onClick={handleQuickAdd}
            className={`w-[82%] backdrop-blur-md py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase shadow-lg transition-all duration-300 transform translate-y-8 group-hover:translate-y-0 active:scale-95 flex items-center justify-center gap-2
              ${added
                ? 'bg-emerald-500 text-white'
                : 'bg-white/90 text-on-surface hover:bg-primary hover:text-white'
              }`}
          >
            <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: added ? "'FILL' 1" : "'FILL' 0" }}>
              {added ? 'check_circle' : 'add_shopping_cart'}
            </span>
            {added ? 'Added!' : 'Quick Add'}
          </button>
        </div>

        {/* Wishlist button */}
        <button
          type="button"
          className={`absolute top-3.5 right-3.5 p-2 backdrop-blur-md rounded-full transition-all duration-300 shadow-sm active:scale-90 
            ${wishlisted
              ? 'bg-rose-50 text-rose-500 opacity-100'
              : 'bg-white/80 text-on-surface/60 opacity-0 group-hover:opacity-100 hover:text-rose-500'
            }`}
          onClick={handleToggleWishlist}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <span
            className="material-symbols-outlined text-[20px]"
            style={{ fontVariationSettings: wishlisted ? "'FILL' 1" : "'FILL' 0" }}
          >
            favorite
          </span>
        </button>
      </Link>

      {/* Info */}
      <div className="p-4 flex-grow flex flex-col justify-between">
        <div>
          <span className="font-sans text-[10px] font-bold text-on-surface-variant/70 tracking-widest uppercase">{product.brand}</span>
          <Link to={`/product/${product.id}`} className="hover:text-primary transition-colors block mt-0.5">
            <h3 className="font-sans text-sm font-semibold text-on-background line-clamp-1 leading-tight">{product.name}</h3>
          </Link>
          <div className="flex items-center gap-1.5 mt-1.5">
            <StarRating rating={product.rating} size="xs" />
            <span className="text-[11px] text-on-surface-variant font-semibold">({product.ratingCount})</span>
          </div>
        </div>

        <div className="flex items-end justify-between mt-3 pt-3 border-t border-outline-variant/10">
          <div className="flex flex-col">
            {product.isSale && product.originalPrice ? (
              <div className="flex items-baseline gap-1.5">
                <span className="text-base font-bold text-primary">${product.price.toFixed(2)}</span>
                <span className="text-xs text-on-surface-variant line-through font-medium">${product.originalPrice.toFixed(2)}</span>
              </div>
            ) : (
              <span className="text-base font-bold text-on-background">${product.price.toFixed(2)}</span>
            )}
            {product.inStock <= 5 && product.inStock > 0 && (
              <span className="text-[10px] text-amber-600 font-bold mt-0.5">Only {product.inStock} left</span>
            )}
          </div>

          <Link
            to={`/product/${product.id}`}
            className="text-[11px] font-bold uppercase tracking-wider text-primary/70 group-hover:text-primary flex items-center gap-0.5 transition-colors"
          >
            View
            <span className="material-symbols-outlined text-[14px]">arrow_right_alt</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
export { ProductCard };
