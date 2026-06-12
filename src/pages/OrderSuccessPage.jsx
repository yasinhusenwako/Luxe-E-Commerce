import React, { useMemo } from 'react';
import { useLocation, Link } from 'react-router-dom';

const OrderSuccessPage = () => {
  const location = useLocation();

  const orderId = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return params.get('orderId') || 'ORD-89472';
  }, [location.search]);

  return (
    <main className="max-w-md mx-auto px-margin py-24 flex-grow flex flex-col items-center justify-center text-center w-full">
      {/* Animated Checkmark Icon */}
      <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-6 shadow-sm border border-emerald-100">
        <span className="material-symbols-outlined text-[48px] animate-bounce">check_circle</span>
      </div>

      <h1 className="text-3xl font-bold text-on-surface tracking-tight">Order Confirmed!</h1>
      <p className="text-on-surface-variant font-medium mt-3 leading-relaxed">
        Thank you for your purchase. We have received your order and are preparing it for shipment.
      </p>

      {/* Order Info Card */}
      <div className="bg-surface-container-low/50 border border-outline-variant/30 rounded-xl p-5 w-full my-8 space-y-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">Order Identifier</span>
        <p className="text-xl font-bold text-primary tracking-wide">{orderId}</p>
        <p className="text-[12px] text-on-surface-variant font-medium">A receipt and tracking details will be sent to your email.</p>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 w-full">
        <Link
          to="/orders"
          className="flex-1 bg-surface-container-lowest border border-primary text-primary hover:bg-primary/5 py-3 rounded-lg text-sm font-semibold tracking-wide uppercase transition-all flex items-center justify-center gap-2 border-2 active:scale-95"
        >
          <span className="material-symbols-outlined text-[18px]">local_shipping</span>
          View Orders
        </Link>
        <Link
          to="/shop"
          className="flex-1 bg-primary text-on-primary hover:bg-primary-container py-3 rounded-lg text-sm font-semibold tracking-wide uppercase transition-all flex items-center justify-center gap-2 active:scale-95 shadow-sm"
        >
          Shop More
        </Link>
      </div>
    </main>
  );
};

export default OrderSuccessPage;
export { OrderSuccessPage };
