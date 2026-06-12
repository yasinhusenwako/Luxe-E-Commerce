import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MOCK_PRODUCTS, MOCK_ORDERS } from '../data/mockData';
import { Badge } from '../components/Badge';
import { Modal } from '../components/Modal';
import { useProducts } from '../context/ProductContext';
import { fetchAllOrders, updateOrderStatus } from '../firebase/firestore';
import { uploadFile } from '../firebase/storage';

const AdminDashboard = () => {
  const { user, isAdmin, users } = useAuth();
  const navigate = useNavigate();

  // Route guarding
  useEffect(() => {
    if (!user || !isAdmin) {
      navigate('/login');
    }
  }, [user, isAdmin, navigate]);

  const [activeView, setActiveView] = useState('dashboard');

  const { 
    products: productsList, 
    addProduct: contextAddProduct, 
    updateProduct: contextUpdateProduct, 
    deleteProduct: contextDeleteProduct 
  } = useProducts();

  const [ordersList, setOrdersList] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [uploadProgress, setUploadProgress] = useState(0);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        setLoadingOrders(true);
        const list = await fetchAllOrders();
        if (list.length === 0) {
          const localOrds = localStorage.getItem('luxe_orders');
          setOrdersList(localOrds ? JSON.parse(localOrds) : MOCK_ORDERS);
        } else {
          setOrdersList(list);
        }
      } catch (error) {
        console.error("Failed to load all orders from Firestore:", error);
        const localOrds = localStorage.getItem('luxe_orders');
        setOrdersList(localOrds ? JSON.parse(localOrds) : MOCK_ORDERS);
      } finally {
        setLoadingOrders(false);
      }
    };
    loadOrders();
  }, []);

  // Modal States
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Form states
  const [prodName, setProdName] = useState('');
  const [prodCategory, setProdCategory] = useState('Accessories');
  const [prodPrice, setProdPrice] = useState('');
  const [prodStock, setProdStock] = useState('');
  const [prodSku, setProdSku] = useState('');
  const [prodImage, setProdImage] = useState('');
  const [prodDescription, setProdDescription] = useState('');

  // Delete product states
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingProductId, setDeletingProductId] = useState(null);

  const openProductModal = (product = null) => {
    setUploadProgress(0);
    if (product) {
      setEditingProduct(product);
      setProdName(product.name);
      setProdCategory(product.category);
      setProdPrice(product.price.toString());
      setProdStock(product.inStock.toString());
      setProdSku(product.sku);
      setProdImage(product.image);
      setProdDescription(product.description || '');
    } else {
      setEditingProduct(null);
      setProdName('');
      setProdCategory('Accessories');
      setProdPrice('');
      setProdStock('');
      setProdSku('SKU-' + Math.floor(1000 + Math.random() * 9000));
      setProdImage('https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=300');
      setProdDescription('');
    }
    setIsProductModalOpen(true);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const path = `products/uploaded_${Date.now()}_${file.name}`;
    try {
      setUploadProgress(1);
      const downloadUrl = await uploadFile(file, path, (progress) => {
        setUploadProgress(progress);
      });
      setProdImage(downloadUrl);
    } catch (error) {
      console.error("Failed to upload image:", error);
      alert("Error uploading image: " + error.message);
      setUploadProgress(0);
    }
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    if (!prodName || !prodPrice || !prodStock || !prodSku) {
      alert('Please fill out all required fields.');
      return;
    }

    const fields = {
      name: prodName,
      category: prodCategory,
      price: parseFloat(prodPrice),
      inStock: parseInt(prodStock),
      sku: prodSku,
      image: prodImage,
      description: prodDescription
    };

    if (editingProduct) {
      await contextUpdateProduct(editingProduct.id, fields);
    } else {
      const newProd = {
        ...fields,
        brand: 'LUXE',
        rating: 5.0,
        ratingCount: 1,
        isNewArrival: true
      };
      await contextAddProduct(newProd);
    }

    setIsProductModalOpen(false);
  };

  const handleDeleteClick = (productId) => {
    setDeletingProductId(productId);
    setIsDeleteModalOpen(true);
  };

  const confirmDeleteProduct = async () => {
    await contextDeleteProduct(deletingProductId);
    setIsDeleteModalOpen(false);
    setDeletingProductId(null);
  };

  const handleOrderStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      setOrdersList((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
      );
    } catch (error) {
      console.error("Failed to update order status in Firestore:", error);
      setOrdersList((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
      );
    }
  };

  const stats = {
    totalSales: ordersList.reduce((acc, curr) => acc + curr.total, 0),
    totalOrders: ordersList.length,
    totalProducts: productsList.length,
    totalUsers: users.length
  };

  // Generate category distribution for graphs
  const categorySales = ordersList.reduce((acc, order) => {
    order.items.forEach(item => {
      // Find category in products list
      const originalProd = productsList.find(p => p.id === item.id) || MOCK_PRODUCTS.find(p => p.id === item.id);
      const category = originalProd?.category || 'Other';
      acc[category] = (acc[category] || 0) + (item.price * item.quantity);
    });
    return acc;
  }, {});

  const totalSalesByCategory = Object.values(categorySales).reduce((a, b) => a + b, 0) || 1;

  if (!user || !isAdmin) return null;

  return (
    <main className="max-w-container-max mx-auto px-margin py-12 flex-grow w-full flex flex-col md:flex-row gap-8">
      
      {/* Sidebar Nav */}
      <aside className="w-full md:w-64 flex-shrink-0">
        <div className="bg-surface-container-low/60 border border-outline-variant/30 rounded-2xl p-4 space-y-1 shadow-sm">
          <div className="px-4 py-4 border-b border-outline-variant/30 mb-2">
            <h2 className="font-bold text-sm text-on-surface uppercase tracking-wider">Luxe Controller</h2>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
              <p className="text-[11px] text-on-surface-variant font-semibold tracking-wide">Administrator Node</p>
            </div>
          </div>
          
          <button
            onClick={() => setActiveView('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              activeView === 'dashboard'
                ? 'bg-primary text-on-primary shadow-md scale-[1.02]'
                : 'text-on-surface hover:bg-surface-container-low hover:text-primary'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">analytics</span>
            Dashboard
          </button>
          
          <button
            onClick={() => setActiveView('products')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              activeView === 'products'
                ? 'bg-primary text-on-primary shadow-md scale-[1.02]'
                : 'text-on-surface hover:bg-surface-container-low hover:text-primary'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">inventory</span>
            Products ({productsList.length})
          </button>
          
          <button
            onClick={() => setActiveView('orders')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              activeView === 'orders'
                ? 'bg-primary text-on-primary shadow-md scale-[1.02]'
                : 'text-on-surface hover:bg-surface-container-low hover:text-primary'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">receipt_long</span>
            Orders ({ordersList.length})
          </button>
          
          <button
            onClick={() => setActiveView('users')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              activeView === 'users'
                ? 'bg-primary text-on-primary shadow-md scale-[1.02]'
                : 'text-on-surface hover:bg-surface-container-low hover:text-primary'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">group</span>
            Users ({users.length})
          </button>
        </div>
      </aside>

      {/* Main View Area */}
      <section className="flex-grow bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-6 md:p-8 shadow-sm">
        
        {/* VIEW 1: DASHBOARD METRICS & SVG GRAPHS */}
        {activeView === 'dashboard' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <h2 className="text-2xl font-bold text-on-surface tracking-tight">Executive Dashboard</h2>
            
            {/* Stats Metrics Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 shadow-sm space-y-2 flex items-center gap-4">
                <div className="p-3 bg-primary text-on-primary rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-[24px]">payments</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant/80">Revenue</span>
                  <p className="text-xl font-bold text-on-surface">${stats.totalSales.toFixed(2)}</p>
                </div>
              </div>
              
              <div className="bg-amber-500/5 border border-amber-500/20 rounded-2xl p-5 shadow-sm space-y-2 flex items-center gap-4">
                <div className="p-3 bg-amber-500 text-white rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-[24px]">shopping_basket</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant/80">Orders</span>
                  <p className="text-xl font-bold text-on-surface">{stats.totalOrders}</p>
                </div>
              </div>

              <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-5 shadow-sm space-y-2 flex items-center gap-4">
                <div className="p-3 bg-emerald-500 text-white rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-[24px]">widgets</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant/80">Products</span>
                  <p className="text-xl font-bold text-on-surface">{stats.totalProducts}</p>
                </div>
              </div>

              <div className="bg-blue-500/5 border border-blue-500/20 rounded-2xl p-5 shadow-sm space-y-2 flex items-center gap-4">
                <div className="p-3 bg-blue-500 text-white rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-[24px]">person</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant/80">Customers</span>
                  <p className="text-xl font-bold text-on-surface">{stats.totalUsers}</p>
                </div>
              </div>
            </div>

            {/* Graphs Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
              {/* Sales Chart (SVG Line Chart) */}
              <div className="border border-outline-variant/30 rounded-2xl p-6 bg-surface-container-low/20 shadow-sm space-y-4">
                <div>
                  <h3 className="font-bold text-body-lg text-on-surface">Weekly Revenue Trend</h3>
                  <p className="text-xs text-on-surface-variant">Simulated store earnings progress</p>
                </div>
                <div className="w-full h-48 flex justify-center items-center">
                  <svg viewBox="0 0 400 150" className="w-full h-full text-primary">
                    {/* Grid lines */}
                    <line x1="10" y1="20" x2="390" y2="20" stroke="#E5E7EB" strokeWidth="1" strokeDasharray="4" />
                    <line x1="10" y1="70" x2="390" y2="70" stroke="#E5E7EB" strokeWidth="1" strokeDasharray="4" />
                    <line x1="10" y1="120" x2="390" y2="120" stroke="#E5E7EB" strokeWidth="1" strokeDasharray="4" />
                    {/* Smooth curve area */}
                    <path
                      d="M 20 120 Q 80 110 140 70 T 260 40 T 380 30 L 380 120 L 20 120 Z"
                      fill="currentColor"
                      fillOpacity="0.05"
                    />
                    {/* Chart line */}
                    <path
                      d="M 20 120 Q 80 110 140 70 T 260 40 T 380 30"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    {/* Interactive dots */}
                    <circle cx="20" cy="120" r="4.5" fill="currentColor" />
                    <circle cx="140" cy="70" r="4.5" fill="currentColor" />
                    <circle cx="260" cy="40" r="4.5" fill="currentColor" />
                    <circle cx="380" cy="30" r="4.5" fill="currentColor" />
                  </svg>
                </div>
              </div>

              {/* Category Sales Distribution */}
              <div className="border border-outline-variant/30 rounded-2xl p-6 bg-surface-container-low/20 shadow-sm space-y-4">
                <div>
                  <h3 className="font-bold text-body-lg text-on-surface">Category Revenue</h3>
                  <p className="text-xs text-on-surface-variant">Product department distributions</p>
                </div>
                <div className="space-y-3 pt-2">
                  {Object.entries(categorySales).map(([cat, total], idx) => {
                    const percentage = (total / totalSalesByCategory) * 100;
                    return (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-on-surface">{cat}</span>
                          <span className="text-on-surface-variant">${total.toFixed(2)} ({percentage.toFixed(0)}%)</span>
                        </div>
                        <div className="w-full h-2.5 bg-surface-container rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full transition-all duration-1000"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Recent Orders List */}
            <div className="space-y-4 pt-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-body-lg text-on-surface">Recent Transactions</h3>
                <button
                  onClick={() => setActiveView('orders')}
                  className="text-xs font-bold text-primary hover:underline flex items-center gap-0.5"
                >
                  Fulfill Orders
                  <span className="material-symbols-outlined text-[14px]">arrow_right_alt</span>
                </button>
              </div>
              <div className="border border-outline-variant/30 rounded-2xl overflow-hidden bg-surface-container-lowest shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-container-low/50 text-xs font-bold uppercase tracking-wider text-on-surface border-b border-outline-variant/30">
                      <th className="px-6 py-4">ID</th>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4">Total</th>
                      <th className="px-6 py-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/20 font-sans text-sm font-semibold">
                    {ordersList.slice(0, 4).map((ord) => (
                      <tr key={ord.id} className="hover:bg-surface-container-low/10 transition-colors">
                        <td className="px-6 py-4 font-mono text-primary text-xs">{ord.id}</td>
                        <td className="px-6 py-4 text-on-surface-variant">{ord.date}</td>
                        <td className="px-6 py-4 text-on-surface">${ord.total.toFixed(2)}</td>
                        <td className="px-6 py-4"><Badge type={ord.status}>{ord.status}</Badge></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: PRODUCTS TABLE */}
        {activeView === 'products' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex justify-between items-center pb-2 border-b border-outline-variant/30">
              <h2 className="text-2xl font-bold text-on-surface tracking-tight">Products Catalog</h2>
              <button
                onClick={() => openProductModal(null)}
                className="bg-primary text-on-primary hover:bg-primary-container px-4 py-2.5 rounded-xl text-xs font-bold tracking-wide uppercase transition-all shadow-md active:scale-95 flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[16px]">add</span>
                Add Product
              </button>
            </div>

            <div className="border border-outline-variant/30 rounded-2xl overflow-hidden bg-surface-container-lowest shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low/50 text-xs font-bold uppercase tracking-wider text-on-surface border-b border-outline-variant/30">
                    <th className="px-6 py-4">Thumbnail</th>
                    <th className="px-6 py-4">SKU</th>
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4">Stock</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/20 font-sans text-sm font-semibold">
                  {productsList.map((p) => (
                    <tr key={p.id} className="hover:bg-surface-container-low/10 transition-colors">
                      <td className="px-6 py-3.5">
                        <div className="w-10 h-10 rounded-lg overflow-hidden bg-surface-container border border-outline-variant/20">
                          <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                        </div>
                      </td>
                      <td className="px-6 py-3.5 font-mono text-xs text-on-surface-variant">{p.sku}</td>
                      <td className="px-6 py-3.5 text-on-surface max-w-[150px] truncate">{p.name}</td>
                      <td className="px-6 py-3.5 text-on-surface-variant">{p.category}</td>
                      <td className="px-6 py-3.5 text-on-surface">${p.price.toFixed(2)}</td>
                      <td className="px-6 py-3.5">
                        <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                          p.inStock <= 3 ? 'bg-rose-50 text-rose-800' : 'bg-emerald-50 text-emerald-800'
                        }`}>
                          {p.inStock}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <div className="flex justify-end gap-1">
                          <button
                            onClick={() => openProductModal(p)}
                            className="text-on-surface-variant hover:text-primary p-2 rounded-full hover:bg-surface-container transition-colors"
                            aria-label="Edit"
                          >
                            <span className="material-symbols-outlined text-[18px]">edit</span>
                          </button>
                          <button
                            onClick={() => handleDeleteClick(p.id)}
                            className="text-on-surface-variant hover:text-rose-600 p-2 rounded-full hover:bg-rose-50 transition-colors"
                            aria-label="Delete"
                          >
                            <span className="material-symbols-outlined text-[18px]">delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* VIEW 3: ORDERS TABLE */}
        {activeView === 'orders' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-2xl font-bold text-on-surface tracking-tight pb-2 border-b border-outline-variant/30">Order Fulfillment</h2>

            <div className="border border-outline-variant/30 rounded-2xl overflow-hidden bg-surface-container-lowest shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low/50 text-xs font-bold uppercase tracking-wider text-on-surface border-b border-outline-variant/30">
                    <th className="px-6 py-4">Order ID</th>
                    <th className="px-6 py-4">Customer</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Total</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Update Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/20 font-sans text-sm font-semibold">
                  {ordersList.map((ord) => (
                    <tr key={ord.id} className="hover:bg-surface-container-low/10 transition-colors">
                      <td className="px-6 py-4 font-mono text-primary text-xs">{ord.id}</td>
                      <td className="px-6 py-4 text-on-surface">{ord.shippingAddress?.name || 'Customer'}</td>
                      <td className="px-6 py-4 text-on-surface-variant">{ord.date}</td>
                      <td className="px-6 py-4 text-on-surface">${ord.total.toFixed(2)}</td>
                      <td className="px-6 py-4"><Badge type={ord.status}>{ord.status}</Badge></td>
                      <td className="px-6 py-4 text-right">
                        <div className="relative inline-block text-left">
                          <select
                            value={ord.status}
                            onChange={(e) => handleOrderStatusChange(ord.id, e.target.value)}
                            className="appearance-none pl-3 pr-8 py-1.5 border border-outline-variant rounded-lg font-bold text-xs text-on-surface bg-surface-container-lowest focus:outline-none focus:border-primary cursor-pointer focus:ring-2 focus:ring-primary/20"
                          >
                            <option>Processing</option>
                            <option>Shipped</option>
                            <option>Delivered</option>
                            <option>Cancelled</option>
                          </select>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* VIEW 4: USERS LIST */}
        {activeView === 'users' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <h2 className="text-2xl font-bold text-on-surface tracking-tight pb-2 border-b border-outline-variant/30">Registered Users</h2>

            <div className="border border-outline-variant/30 rounded-2xl overflow-hidden bg-surface-container-lowest shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low/50 text-xs font-bold uppercase tracking-wider text-on-surface border-b border-outline-variant/30">
                    <th className="px-6 py-4">ID</th>
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4">Email</th>
                    <th className="px-6 py-4">Role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/20 font-sans text-sm font-semibold">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-surface-container-low/10 transition-colors">
                      <td className="px-6 py-4 font-mono text-xs text-on-surface-variant">{u.id}</td>
                      <td className="px-6 py-4 text-on-surface">{u.name}</td>
                      <td className="px-6 py-4 text-on-surface-variant">{u.email}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          u.isAdmin ? 'bg-primary/10 text-primary' : 'bg-surface-container text-on-surface-variant'
                        }`}>
                          {u.isAdmin ? 'Admin' : 'Customer'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </section>

      {/* Edit/Add Product Modal */}
      <Modal
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
        title={editingProduct ? 'Edit Product Parameters' : 'Register New Product'}
        onConfirm={handleProductSubmit}
        confirmText={editingProduct ? 'Commit Changes' : 'Confirm Registration'}
        size="lg"
      >
        <form onSubmit={(e) => e.preventDefault()} className="space-y-4 font-sans text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Product Name *</label>
              <input
                type="text"
                required
                value={prodName}
                onChange={(e) => setProdName(e.target.value)}
                placeholder="Matte smart watch"
                className="w-full px-3 py-2 border border-outline-variant rounded-lg bg-surface-container-lowest focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-on-surface"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">SKU *</label>
              <input
                type="text"
                required
                value={prodSku}
                onChange={(e) => setProdSku(e.target.value)}
                placeholder="SKU-1002"
                className="w-full px-3 py-2 border border-outline-variant rounded-lg bg-surface-container-lowest focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-on-surface"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Category *</label>
              <select
                value={prodCategory}
                onChange={(e) => setProdCategory(e.target.value)}
                className="w-full px-3 py-2 border border-outline-variant rounded-lg bg-surface-container-lowest focus:outline-none focus:border-primary text-on-surface"
              >
                <option>Accessories</option>
                <option>Watches</option>
                <option>Jewelry</option>
                <option>Leather Goods</option>
                <option>Living</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Price ($) *</label>
              <input
                type="number"
                step="0.01"
                required
                value={prodPrice}
                onChange={(e) => setProdPrice(e.target.value)}
                placeholder="299.99"
                className="w-full px-3 py-2 border border-outline-variant rounded-lg bg-surface-container-lowest focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-on-surface"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Stock *</label>
              <input
                type="number"
                required
                value={prodStock}
                onChange={(e) => setProdStock(e.target.value)}
                placeholder="10"
                className="w-full px-3 py-2 border border-outline-variant rounded-lg bg-surface-container-lowest focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-on-surface"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Product Image</label>
            <div className="space-y-3">
              {/* File Upload Input */}
              <div className="flex gap-4 items-center bg-surface-container-low/30 border border-outline-variant/30 rounded-lg p-3">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="w-full text-xs text-on-surface-variant file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 cursor-pointer"
                />
                {uploadProgress > 0 && uploadProgress < 100 && (
                  <span className="text-xs font-bold text-primary animate-pulse">{uploadProgress}%</span>
                )}
                {uploadProgress === 100 && (
                  <span className="text-xs font-bold text-emerald-600 flex items-center gap-0.5">
                    <span className="material-symbols-outlined text-[16px]">check_circle</span>
                    Uploaded
                  </span>
                )}
              </div>
              {/* Text input fallback */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider flex-shrink-0">Or Image URL:</span>
                <input
                  type="text"
                  value={prodImage}
                  onChange={(e) => setProdImage(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="flex-grow px-3 py-1.5 border border-outline-variant rounded-lg bg-surface-container-lowest focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-on-surface text-xs font-mono"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1">Description</label>
            <textarea
              rows="3"
              value={prodDescription}
              onChange={(e) => setProdDescription(e.target.value)}
              placeholder="Enter product description here..."
              className="w-full px-3 py-2 border border-outline-variant rounded-lg bg-surface-container-lowest focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-on-surface"
            ></textarea>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirm Deletion"
        onConfirm={confirmDeleteProduct}
        confirmText="Yes, Delete Product"
        cancelText="No, Keep Product"
      >
        <p className="font-sans text-sm text-on-surface-variant">
          Are you sure you want to delete this product? This action cannot be undone and will remove it from store listing.
        </p>
      </Modal>

    </main>
  );
};

export default AdminDashboard;
export { AdminDashboard };
