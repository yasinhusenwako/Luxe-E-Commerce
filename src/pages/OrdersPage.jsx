import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { MOCK_ORDERS } from '../data/mockData';
import { Badge } from '../components/Badge';
import { fetchUserOrders } from '../firebase/firestore';

const OrdersPage = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch orders from Firestore or fallback to localStorage / mock
  useEffect(() => {
    const loadOrders = async () => {
      try {
        setLoading(true);
        if (user) {
          const list = await fetchUserOrders(user.uid);
          if (list.length === 0) {
            const localOrds = localStorage.getItem('luxe_orders');
            setOrders(localOrds ? JSON.parse(localOrds) : MOCK_ORDERS);
          } else {
            setOrders(list);
          }
        } else {
          const localOrds = localStorage.getItem('luxe_orders');
          setOrders(localOrds ? JSON.parse(localOrds) : MOCK_ORDERS);
        }
      } catch (error) {
        console.error("Failed to load user orders:", error);
        const localOrds = localStorage.getItem('luxe_orders');
        setOrders(localOrds ? JSON.parse(localOrds) : MOCK_ORDERS);
      } finally {
        setLoading(false);
      }
    };
    loadOrders();
  }, [user]);

  // Expanded row index tracker
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  const toggleDetails = (orderId) => {
    setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
  };

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <main className="max-w-container-max mx-auto px-margin py-12 flex-grow w-full">
      <div className="pb-3 border-b border-outline-variant/30 mb-8">
        <h1 className="text-3xl font-bold text-on-surface">Order History</h1>
        <p className="text-sm font-medium text-on-surface-variant mt-1.5">
          {user ? `Logged in as ${user.name} (${user.email})` : 'Viewing guest checkout history'}
        </p>
      </div>

      {orders.length > 0 ? (
        <div className="border border-outline-variant/30 rounded-xl overflow-hidden bg-surface-container-lowest shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low/50 text-xs font-bold uppercase tracking-wider text-on-surface border-b border-outline-variant/30">
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Total Price</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/20 font-sans text-sm font-semibold">
              {orders.map((ord) => (
                <React.Fragment key={ord.id}>
                  {/* Standard Row */}
                  <tr className="hover:bg-surface-container-low/10 transition-colors">
                    <td className="px-6 py-4 font-mono text-primary text-xs">{ord.id}</td>
                    <td className="px-6 py-4 text-on-surface-variant">{ord.date}</td>
                    <td className="px-6 py-4 text-on-surface">${ord.total.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <Badge type={ord.status}>{ord.status}</Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => toggleDetails(ord.id)}
                        className="text-xs font-bold text-primary hover:text-primary-container inline-flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        {expandedOrderId === ord.id ? 'Hide Details' : 'View Details'}
                        <span className="material-symbols-outlined text-[16px] pointer-events-none">
                          {expandedOrderId === ord.id ? 'expand_less' : 'expand_more'}
                        </span>
                      </button>
                    </td>
                  </tr>

                  {/* Expanded Detail Row */}
                  {expandedOrderId === ord.id && (
                    <tr className="bg-surface-container-low/30">
                      <td colSpan="5" className="px-6 py-6 border-t border-b border-outline-variant/10">
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start font-sans">
                          {/* Items Column */}
                          <div className="md:col-span-8 space-y-4">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Items Ordered</h4>
                            <div className="space-y-3">
                              {ord.items.map((item, idx) => (
                                <div key={idx} className="flex gap-4 items-center">
                                  <div className="w-12 h-12 bg-surface-container rounded-lg overflow-hidden flex-shrink-0 border border-outline-variant/20">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                  </div>
                                  <div className="flex-grow min-w-0">
                                    <p className="font-bold text-xs text-on-surface truncate">{item.name}</p>
                                    <p className="text-[11px] text-on-surface-variant mt-0.5">Qty: {item.quantity} @ ${item.price.toFixed(2)}</p>
                                  </div>
                                  <span className="font-bold text-xs text-on-surface">${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Shipping Details Column */}
                          <div className="md:col-span-4 bg-surface-container-lowest border border-outline-variant/30 rounded-lg p-4 space-y-2 text-xs font-medium">
                            <h4 className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant border-b border-outline-variant/10 pb-1 mb-1">Shipping Details</h4>
                            <p className="text-on-surface font-semibold">{ord.shippingAddress?.name || 'Customer'}</p>
                            <p className="text-on-surface-variant">{ord.shippingAddress?.address}</p>
                            <p className="text-on-surface-variant">{ord.shippingAddress?.city}, {ord.shippingAddress?.postalCode}</p>
                            <p className="text-on-surface-variant">{ord.shippingAddress?.country}</p>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <span className="material-symbols-outlined text-6xl text-surface-variant mb-4">local_shipping</span>
          <h3 className="text-headline-sm font-bold text-on-surface">No orders found</h3>
          <p className="text-on-surface-variant mt-2 max-w-sm">You haven't placed any orders yet.</p>
        </div>
      )}
    </main>
  );
};

export default OrdersPage;
export { OrdersPage };
