import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Contexts
import { CartProvider }     from './context/CartContext';
import { AuthProvider }     from './context/AuthContext';
import { WishlistProvider } from './context/WishlistContext';
import { ToastProvider }    from './context/ToastContext';
import { ProductProvider }  from './context/ProductContext';

// Layout
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Pages
import { HomePage }          from './pages/HomePage';
import { ProductsPage }      from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage }          from './pages/CartPage';
import { CheckoutPage }      from './pages/CheckoutPage';
import { OrderSuccessPage }  from './pages/OrderSuccessPage';
import { LoginRegisterPage } from './pages/LoginRegisterPage';
import { AdminDashboard }    from './pages/AdminDashboard';
import { OrdersPage }        from './pages/OrdersPage';
import { WishlistPage }      from './pages/WishlistPage';
import { NotFoundPage }      from './pages/NotFoundPage';

function App() {
  return (
    <AuthProvider>
      <ProductProvider>
        <WishlistProvider>
          <CartProvider>
            <ToastProvider>
            <Router>
              <Navbar />
              <div className="flex-grow flex flex-col">
                <Routes>
                  <Route path="/"               element={<HomePage />} />
                  <Route path="/shop"           element={<ProductsPage />} />
                  <Route path="/product/:id"    element={<ProductDetailPage />} />
                  <Route path="/cart"           element={<CartPage />} />
                  <Route path="/checkout"       element={<CheckoutPage />} />
                  <Route path="/order-success"  element={<OrderSuccessPage />} />
                  <Route path="/login"          element={<LoginRegisterPage />} />
                  <Route path="/admin"          element={<AdminDashboard />} />
                  <Route path="/orders"         element={<OrdersPage />} />
                  <Route path="/wishlist"       element={<WishlistPage />} />
                  <Route path="*"              element={<NotFoundPage />} />
                </Routes>
              </div>
              <Footer />
            </Router>
          </ToastProvider>
        </CartProvider>
      </WishlistProvider>
      </ProductProvider>
    </AuthProvider>
  );
}

export default App;
