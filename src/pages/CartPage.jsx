import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { cartItems, updateQuantity, removeFromCart, cartSubtotal, tax, cartTotal } = useCart();
  const navigate = useNavigate();

  const handleCheckoutRedirect = () => {
    navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center py-24 text-center px-4">
        <span className="material-symbols-outlined text-[72px] text-surface-variant mb-6" style={{ fontVariationSettings: "'FILL' 0" }}>
          shopping_bag
        </span>
        <h2 className="text-3xl font-bold text-on-surface">Your Cart is Empty</h2>
        <p className="text-on-surface-variant mt-2 max-w-sm font-medium">
          Looks like you haven't added anything to your cart yet. Explore our curated collections.
        </p>
        <Link
          to="/shop"
          className="mt-8 px-8 py-3 bg-primary text-on-primary font-semibold text-sm rounded-lg hover:bg-primary-container transition-colors shadow-sm active:scale-95 uppercase tracking-wider"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <main className="max-w-container-max mx-auto px-margin py-12 flex-grow w-full">
      <h1 className="text-3xl font-bold text-on-surface mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Cart items list (Left) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="border border-outline-variant/30 rounded-xl overflow-hidden bg-surface-container-lowest shadow-sm hidden md:block">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low/50 text-xs font-bold uppercase tracking-wider text-on-surface border-b border-outline-variant/30">
                  <th className="px-6 py-4">Product</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4 text-center">Quantity</th>
                  <th className="px-6 py-4 text-right">Total</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20">
                {cartItems.map((item) => (
                  <tr key={item.id} className="hover:bg-surface-container-low/10 transition-colors">
                    {/* Product cell */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <Link to={`/product/${item.id}`} className="w-16 h-16 bg-surface-container rounded-lg overflow-hidden flex-shrink-0 border border-outline-variant/20">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </Link>
                        <div>
                          <Link to={`/product/${item.id}`} className="font-bold text-on-surface hover:text-primary transition-colors text-sm">{item.name}</Link>
                          <p className="text-xs text-on-surface-variant mt-0.5">{item.brand}</p>
                        </div>
                      </div>
                    </td>
                    
                    {/* Price cell */}
                    <td className="px-6 py-4 font-semibold text-sm text-on-surface">
                      ${item.price.toFixed(2)}
                    </td>

                    {/* Quantity cell */}
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center">
                        <div className="flex items-center border border-outline-variant rounded-lg overflow-hidden bg-surface-container-low">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1.5 text-on-surface hover:bg-surface-container-high transition-colors"
                          >
                            <span className="material-symbols-outlined text-[14px] font-bold">remove</span>
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-on-surface">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1.5 text-on-surface hover:bg-surface-container-high transition-colors"
                          >
                            <span className="material-symbols-outlined text-[14px] font-bold">add</span>
                          </button>
                        </div>
                      </div>
                    </td>

                    {/* Total cell */}
                    <td className="px-6 py-4 text-right font-bold text-sm text-on-surface">
                      ${(item.price * item.quantity).toFixed(2)}
                    </td>

                    {/* Action cell */}
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-on-surface-variant hover:text-rose-600 p-1.5 rounded-full hover:bg-rose-50 transition-colors"
                        aria-label="Remove item"
                      >
                        <span className="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cart List */}
          <div className="space-y-4 md:hidden">
            {cartItems.map((item) => (
              <div key={item.id} className="border border-outline-variant/30 rounded-xl p-4 bg-surface-container-lowest flex gap-4 shadow-sm">
                <Link to={`/product/${item.id}`} className="w-20 h-20 bg-surface-container rounded-lg overflow-hidden border border-outline-variant/20 flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-grow flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <Link to={`/product/${item.id}`} className="font-bold text-sm text-on-surface hover:text-primary transition-colors line-clamp-1">{item.name}</Link>
                      <p className="text-xs text-on-surface-variant mt-0.5">{item.brand}</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-on-surface-variant hover:text-rose-600 p-1 rounded-full"
                    >
                      <span className="material-symbols-outlined text-[18px]">delete</span>
                    </button>
                  </div>
                  
                  <div className="flex justify-between items-end mt-2">
                    <div className="flex items-center border border-outline-variant rounded-lg bg-surface-container-low">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 text-on-surface"
                      >
                        <span className="material-symbols-outlined text-[14px]">remove</span>
                      </button>
                      <span className="w-8 text-center text-xs font-bold text-on-surface">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 text-on-surface"
                      >
                        <span className="material-symbols-outlined text-[14px]">add</span>
                      </button>
                    </div>
                    <span className="font-bold text-sm text-on-surface">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Back to Shopping CTA */}
          <div className="pt-4">
            <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
              <span className="material-symbols-outlined text-[16px]">arrow_back</span>
              Continue Shopping
            </Link>
          </div>
        </div>

        {/* Order Summary (Right) */}
        <div className="lg:col-span-4 bg-surface-container-low/40 border border-outline-variant/30 rounded-xl p-6 shadow-sm space-y-6">
          <h3 className="text-body-lg font-bold text-on-surface pb-3 border-b border-outline-variant/30">Order Summary</h3>
          
          <div className="space-y-3 font-sans text-sm font-semibold">
            <div className="flex justify-between text-on-surface-variant">
              <span>Subtotal</span>
              <span className="text-on-surface">${cartSubtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-on-surface-variant">
              <span>Estimated Tax (8%)</span>
              <span className="text-on-surface">${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-on-surface-variant">
              <span>Shipping</span>
              <span className="text-emerald-800 font-bold uppercase tracking-wider text-[11px] bg-emerald-50 px-2 py-0.5 rounded">Free</span>
            </div>
            <div className="flex justify-between text-on-surface border-t border-outline-variant/30 pt-4 text-base font-bold">
              <span>Total</span>
              <span className="text-primary">${cartTotal.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={handleCheckoutRedirect}
            className="w-full bg-primary text-on-primary hover:bg-primary-container py-3.5 rounded-lg text-sm font-semibold tracking-wide uppercase transition-all flex items-center justify-center gap-2 active:scale-95 shadow-sm"
          >
            Proceed to Checkout
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </div>

      </div>
    </main>
  );
};

export default CartPage;
export { CartPage };
