import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder } from '../firebase/firestore';

const CheckoutPage = () => {
  const { cartItems, cartSubtotal, tax, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Form states
  const [name, setName] = useState(user?.name || '');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('USA');
  const [phone, setPhone] = useState('');

  // Active step state: 'shipping' or 'confirm'
  const [activeStep, setActiveStep] = useState('shipping');

  const handleNextStep = (e) => {
    e.preventDefault();
    if (!name.trim() || !address.trim() || !city.trim() || !postalCode.trim() || !phone.trim()) {
      alert('Please fill out all shipping details.');
      return;
    }
    setActiveStep('confirm');
  };

  const handlePlaceOrder = async () => {
    const orderData = {
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: '2-digit' }),
      uid: user?.uid || 'guest',
      email: user?.email || 'guest@luxe.com',
      items: cartItems.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image
      })),
      total: cartTotal,
      status: 'Processing',
      shippingAddress: { name, address, city, postalCode, country, phone }
    };

    let orderId = '';
    try {
      orderId = await createOrder(orderData);
    } catch (error) {
      console.error("Failed to create order in Firestore:", error);
      // Fallback local mock order
      orderId = 'ORD-' + Math.floor(10000 + Math.random() * 90000);
      const currentOrders = localStorage.getItem('luxe_orders');
      const ordersArray = currentOrders ? JSON.parse(currentOrders) : [];
      localStorage.setItem('luxe_orders', JSON.stringify([{ id: orderId, ...orderData }, ...ordersArray]));
    }

    // Clear cart and redirect
    clearCart();
    navigate(`/order-success?orderId=${orderId}`);
  };

  if (cartItems.length === 0) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center py-20 px-4">
        <span className="material-symbols-outlined text-6xl text-surface-variant mb-4">shopping_cart</span>
        <h2 className="text-2xl font-bold text-on-surface">No Items to Checkout</h2>
        <p className="text-on-surface-variant mt-2">Your cart is empty. Please add items before checking out.</p>
        <Link to="/shop" className="mt-6 px-6 py-2.5 bg-primary text-on-primary font-semibold text-sm rounded-lg hover:bg-primary-container transition-all shadow-sm">
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <main className="max-w-container-max mx-auto px-margin py-12 flex-grow w-full">
      {/* Step Tracker Indicator */}
      <div className="max-w-xl mx-auto mb-12 flex items-center justify-between font-semibold text-xs tracking-wider uppercase text-on-surface-variant">
        <div className="flex flex-col items-center gap-2 flex-1 relative">
          <div className="w-8 h-8 rounded-full border border-primary flex items-center justify-center bg-primary text-on-primary text-[14px]">
            <span className="material-symbols-outlined text-[18px]">shopping_cart</span>
          </div>
          <span className="text-primary font-bold">Cart</span>
          <div className="absolute right-0 top-4 w-[50%] h-[1px] bg-primary -mr-8 -translate-y-1/2"></div>
        </div>

        <div className="flex flex-col items-center gap-2 flex-1 relative">
          <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-[14px] ${
            activeStep === 'shipping' || activeStep === 'confirm'
              ? 'border-primary bg-primary text-on-primary'
              : 'border-outline-variant text-outline-variant bg-surface'
          }`}>
            <span className="material-symbols-outlined text-[18px]">local_shipping</span>
          </div>
          <span className={activeStep === 'shipping' || activeStep === 'confirm' ? 'text-primary font-bold' : ''}>Shipping</span>
          <div className={`absolute right-0 top-4 w-[50%] h-[1px] -mr-8 -translate-y-1/2 ${
            activeStep === 'confirm' ? 'bg-primary' : 'bg-outline-variant/30'
          }`}></div>
        </div>

        <div className="flex flex-col items-center gap-2 flex-1">
          <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-[14px] ${
            activeStep === 'confirm'
              ? 'border-primary bg-primary text-on-primary'
              : 'border-outline-variant text-outline-variant bg-surface'
          }`}>
            <span className="material-symbols-outlined text-[18px]">check_circle</span>
          </div>
          <span className={activeStep === 'confirm' ? 'text-primary font-bold' : ''}>Confirm</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form area (Left) */}
        <div className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-6 md:p-8 shadow-sm">
          {activeStep === 'shipping' ? (
            <form onSubmit={handleNextStep} className="space-y-6">
              <h2 className="text-2xl font-bold text-on-surface pb-3 border-b border-outline-variant/30">Shipping Address</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full px-3 py-2 border border-outline-variant rounded-lg font-sans text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface-container-lowest"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(555) 000-0000"
                    className="w-full px-3 py-2 border border-outline-variant rounded-lg font-sans text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface-container-lowest"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">Street Address</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="100 Minimalist Way, Apt 4"
                  className="w-full px-3 py-2 border border-outline-variant rounded-lg font-sans text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface-container-lowest"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">City</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="San Francisco"
                    className="w-full px-3 py-2 border border-outline-variant rounded-lg font-sans text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface-container-lowest"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">Postal Code</label>
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="94103"
                    className="w-full px-3 py-2 border border-outline-variant rounded-lg font-sans text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface-container-lowest"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">Country</label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3 py-2 border border-outline-variant rounded-lg font-sans text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface-container-lowest cursor-pointer"
                  >
                    <option>USA</option>
                    <option>Canada</option>
                    <option>United Kingdom</option>
                    <option>Germany</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="px-8 py-3 bg-primary text-on-primary hover:bg-primary-container rounded-lg text-sm font-semibold tracking-wide uppercase transition-all shadow-sm active:scale-95 flex items-center gap-2"
                >
                  Continue to Confirm
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-on-surface pb-3 border-b border-outline-variant/30">Review Your Order</h2>
              
              <div className="bg-surface-container-low/50 border border-outline-variant/20 rounded-lg p-5 space-y-3 font-medium text-sm">
                <h3 className="font-bold text-on-surface uppercase tracking-wider text-xs text-on-surface-variant">Shipping Details</h3>
                <p className="text-on-surface font-semibold text-sm">{name}</p>
                <p className="text-on-surface-variant">{address}</p>
                <p className="text-on-surface-variant">{city}, {postalCode}</p>
                <p className="text-on-surface-variant">{country}</p>
                <p className="text-on-surface-variant">{phone}</p>
              </div>

              <div className="space-y-3">
                <h3 className="font-bold text-on-surface uppercase tracking-wider text-xs text-on-surface-variant pb-2 border-b border-outline-variant/20">Payment Selection</h3>
                <label className="flex items-center gap-3 p-4 border border-primary bg-primary/5 rounded-lg cursor-pointer">
                  <input type="radio" checked readOnly className="text-primary w-4 h-4" />
                  <div>
                    <p className="text-sm font-bold text-on-surface">Pay on Delivery / Mock Payment</p>
                    <p className="text-xs text-on-surface-variant mt-0.5">Place a simulated transaction. No credit card required.</p>
                  </div>
                </label>
              </div>

              <div className="pt-6 border-t border-outline-variant/30 flex justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setActiveStep('shipping')}
                  className="px-6 py-3 border border-outline text-on-surface hover:bg-surface-container-low rounded-lg text-sm font-semibold transition-all"
                >
                  Back to Shipping
                </button>
                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  className="px-8 py-3 bg-primary text-on-primary hover:bg-primary-container rounded-lg text-sm font-semibold tracking-wide uppercase transition-all shadow-sm active:scale-95"
                >
                  Place Order
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Items Summary (Right Sidebar) */}
        <div className="lg:col-span-4 bg-surface-container-low/40 border border-outline-variant/30 rounded-xl p-6 shadow-sm space-y-6">
          <h3 className="text-body-lg font-bold text-on-surface pb-3 border-b border-outline-variant/30">Summary</h3>
          
          <div className="space-y-4 max-h-60 overflow-y-auto pr-1">
            {cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 items-center">
                <div className="w-12 h-12 bg-surface-container rounded-lg overflow-hidden flex-shrink-0 border border-outline-variant/20 relative">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  <span className="absolute -top-1.5 -right-1.5 bg-on-background text-on-surface-variant text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full text-white">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex-grow min-w-0">
                  <h4 className="font-bold text-xs text-on-surface truncate">{item.name}</h4>
                  <p className="text-[11px] text-on-surface-variant">{item.brand}</p>
                </div>
                <span className="font-bold text-xs text-on-surface">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="space-y-3 font-sans text-xs font-semibold pt-4 border-t border-outline-variant/30">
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
              <span className="text-emerald-800 font-bold uppercase tracking-wider text-[10px] bg-emerald-50 px-2 py-0.5 rounded">Free</span>
            </div>
            <div className="flex justify-between text-on-surface border-t border-outline-variant/20 pt-3 text-sm font-bold">
              <span>Total</span>
              <span className="text-primary">${cartTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CheckoutPage;
export { CheckoutPage };
