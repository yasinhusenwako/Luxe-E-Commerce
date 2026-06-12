import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { StarRating } from '../components/StarRating';

const WishlistPage = () => {
  const { wishlist, removeFromWishlist, wishlistCount } = useWishlist();
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const handleMoveToCart = (product) => {
    addToCart(product, 1);
    removeFromWishlist(product.id);
    addToast({ message: `${product.name} moved to cart`, type: 'success', icon: 'shopping_cart' });
  };

  const handleRemove = (product) => {
    removeFromWishlist(product.id);
    addToast({ message: 'Removed from wishlist', type: 'default', icon: 'heart_broken' });
  };

  return (
    <div className="flex-grow px-margin max-w-container-max mx-auto py-12 w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-bold text-on-background tracking-tight">My Wishlist</h1>
          <p className="text-on-surface-variant text-sm mt-1 font-medium">
            {wishlistCount} {wishlistCount === 1 ? 'item' : 'items'} saved
          </p>
        </div>
        {wishlistCount > 0 && (
          <Link
            to="/shop"
            className="flex items-center gap-1.5 text-sm font-bold text-primary border border-primary/30 rounded-xl px-4 py-2.5 hover:bg-primary/5 transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            Continue Shopping
          </Link>
        )}
      </div>

      {wishlistCount === 0 ? (
        /* Empty state */
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-24 h-24 bg-rose-50 rounded-full flex items-center justify-center mb-6">
            <span className="material-symbols-outlined text-rose-300 text-[48px]" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
          </div>
          <h2 className="text-2xl font-bold text-on-background mb-2">Your wishlist is empty</h2>
          <p className="text-on-surface-variant text-sm max-w-xs leading-relaxed mb-8">
            Save items you love by tapping the heart on any product card.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-primary text-on-primary font-bold px-7 py-3.5 rounded-xl hover:bg-primary/90 transition-all shadow-sm active:scale-95 text-sm uppercase tracking-wider"
          >
            Explore Products
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {wishlist.map((product) => (
            <div
              key={product.id}
              className="bg-surface-container-lowest rounded-2xl border border-outline-variant/20 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group flex flex-col"
            >
              {/* Image */}
              <Link to={`/product/${product.id}`} className="relative h-52 w-full overflow-hidden block bg-surface-container/40">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                {product.isSale && product.originalPrice && (
                  <span className="absolute top-3 left-3 bg-rose-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </span>
                )}
              </Link>

              {/* Info */}
              <div className="p-4 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-on-surface-variant/70 tracking-widest uppercase">{product.brand}</span>
                  <Link to={`/product/${product.id}`} className="hover:text-primary transition-colors block mt-0.5">
                    <h3 className="font-semibold text-on-background text-sm line-clamp-1">{product.name}</h3>
                  </Link>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <StarRating rating={product.rating} size="xs" />
                    <span className="text-[11px] text-on-surface-variant">({product.ratingCount})</span>
                  </div>
                  <div className="flex items-baseline gap-1.5 mt-2">
                    <span className="font-bold text-primary">${product.price.toFixed(2)}</span>
                    {product.originalPrice && (
                      <span className="text-xs text-on-surface-variant line-through">${product.originalPrice.toFixed(2)}</span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => handleMoveToCart(product)}
                    className="flex-grow flex items-center justify-center gap-1.5 bg-primary text-on-primary text-xs font-bold py-2.5 rounded-xl hover:bg-primary/90 transition-all active:scale-95 uppercase tracking-wider shadow-sm"
                  >
                    <span className="material-symbols-outlined text-[15px]">shopping_cart</span>
                    Add to Cart
                  </button>
                  <button
                    onClick={() => handleRemove(product)}
                    className="p-2.5 rounded-xl border border-outline-variant/40 text-on-surface-variant hover:text-rose-500 hover:border-rose-200 hover:bg-rose-50 transition-all"
                    aria-label="Remove from wishlist"
                  >
                    <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
export { WishlistPage };
