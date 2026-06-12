import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { MOCK_CATEGORIES } from '../data/mockData';

const Navbar = () => {
  const { cartCount }   = useCart();
  const { user, logout, isAdmin } = useAuth();
  const { wishlistCount } = useWishlist();
  const [searchQuery, setSearchQuery]   = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [showCategories, setShowCategories] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdowns on route change
  useEffect(() => {
    setShowDropdown(false);
    setShowCategories(false);
  }, [location]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate(searchQuery.trim() ? `/shop?search=${encodeURIComponent(searchQuery.trim())}` : '/shop');
    setSearchQuery('');
  };

  const isActive = (path) => {
    if (path === '/shop' && location.pathname === '/shop') {
      const sp = new URLSearchParams(location.search);
      return !sp.get('tag') && !sp.get('category');
    }
    return location.pathname + location.search === path;
  };

  const navLinks = [
    { label: 'Shop All', to: '/shop' },
    { label: 'New Arrivals', to: '/shop?tag=new' },
    { label: 'Sale', to: '/shop?tag=sale', accent: 'text-rose-500' },
  ];

  return (
    <header className={`sticky top-0 w-full z-50 transition-all duration-300
      ${scrolled
        ? 'bg-surface-container-lowest/95 backdrop-blur-xl shadow-md border-b border-outline-variant/20'
        : 'bg-surface-container-lowest/90 backdrop-blur-md border-b border-outline-variant/10'
      }`}
    >
      {/* ── Main Bar ── */}
      <div className="flex justify-between items-center w-full px-margin py-3.5 max-w-container-max mx-auto relative gap-4">

        {/* Logo + Navigation */}
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="text-2xl font-black tracking-widest hover:text-primary transition-all duration-300 hover:scale-105 active:scale-95 select-none flex-shrink-0"
          >
            LUXE
          </Link>

          {/* Main Navigation Links */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`font-bold text-[11px] tracking-widest uppercase pb-1 transition-all border-b-2
                  ${isActive(link.to)
                    ? 'text-primary border-primary'
                    : `${link.accent || 'text-on-surface-variant hover:text-primary'} border-transparent`
                  }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Categories dropdown */}
            <div className="relative">
              <button
                onClick={() => { setShowCategories(!showCategories); setShowDropdown(false); }}
                className={`font-bold text-[11px] tracking-widest uppercase pb-1 border-b-2 flex items-center gap-0.5 transition-all
                  ${showCategories ? 'text-primary border-primary' : 'text-on-surface-variant hover:text-primary border-transparent'}`}
              >
                Categories
                <span className={`material-symbols-outlined text-[14px] transition-transform duration-200 ${showCategories ? 'rotate-180' : ''}`}>expand_more</span>
              </button>

              {showCategories && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowCategories(false)} />
                  <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-72 bg-surface-container-lowest/98 backdrop-blur-xl border border-outline-variant/30 rounded-2xl shadow-2xl z-20 p-3 grid grid-cols-2 gap-1.5">
                    {MOCK_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.name}
                        to={`/shop?category=${encodeURIComponent(cat.query)}`}
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-xl bg-gradient-to-r ${cat.color} hover:scale-[1.02] transition-transform`}
                      >
                        <span className={`material-symbols-outlined text-[18px] ${cat.textColor}`}>{cat.icon}</span>
                        <span className={`text-[11px] font-bold ${cat.textColor}`}>{cat.name}</span>
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>

            <Link
              to="/wishlist"
              className={`font-bold text-[11px] tracking-widest uppercase pb-1 transition-all border-b-2 flex items-center gap-0.5
                ${location.pathname === '/wishlist' ? 'text-primary border-primary' : 'text-on-surface-variant hover:text-primary border-transparent'}`}
            >
              Wishlist
              {wishlistCount > 0 && (
                <span className="bg-rose-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full ml-0.5 leading-none">
                  {wishlistCount}
                </span>
              )}
            </Link>
          </nav>
        </div>

        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="flex items-center flex-1 max-w-xs md:max-w-sm ml-auto">
          <div className="relative w-full group">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px] group-focus-within:text-primary transition-colors pointer-events-none">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-surface-container-low/50 border border-outline-variant/50 rounded-xl text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all focus:bg-surface-container-lowest"
              placeholder="Search LUXE..."
            />
          </div>
        </form>

        {/* Actions */}
        <div className="flex items-center gap-1">

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="relative p-2 rounded-full text-on-surface hover:text-primary hover:bg-surface-container-low transition-all active:scale-90"
            aria-label="Wishlist"
          >
            <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: wishlistCount > 0 ? "'FILL' 1" : "'FILL' 0" }}>
              favorite
            </span>
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {wishlistCount > 9 ? '9+' : wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative p-2 rounded-full text-on-surface hover:text-primary hover:bg-surface-container-low transition-all active:scale-90"
            aria-label="Cart"
          >
            <span className="material-symbols-outlined text-[22px]">shopping_bag</span>
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-primary text-on-primary text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {cartCount > 9 ? '9+' : cartCount}
              </span>
            )}
          </Link>

          {/* Account */}
          <div className="relative">
            <button
              onClick={() => { setShowDropdown(!showDropdown); setShowCategories(false); }}
              className={`p-2 rounded-full transition-all flex items-center justify-center active:scale-90
                ${showDropdown ? 'bg-primary text-on-primary' : 'text-on-surface hover:text-primary hover:bg-surface-container-low'}`}
              aria-label="Account"
            >
              <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: user ? "'FILL' 1" : "'FILL' 0" }}>
                account_circle
              </span>
            </button>

            {showDropdown && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowDropdown(false)} />
                <div className="absolute right-0 mt-2 w-60 bg-white backdrop-blur-xl border border-outline-variant/30 rounded-2xl shadow-2xl z-20 py-1.5 overflow-hidden">
                  {user ? (
                    <>
                      <div className="px-5 py-3.5 border-b border-outline-variant/20 bg-gradient-to-r from-primary/5 to-transparent">
                        <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">Signed in as</p>
                        <p className="text-sm font-bold text-on-surface truncate mt-0.5">{user.name}</p>
                        {isAdmin && (
                          <span className="inline-flex items-center gap-0.5 text-[9px] font-black uppercase tracking-widest text-primary bg-primary/10 px-2 py-0.5 rounded-full mt-1">
                            <span className="material-symbols-outlined text-[11px]">shield</span>
                            Admin
                          </span>
                        )}
                      </div>

                      {isAdmin && (
                        <Link to="/admin" className="flex items-center gap-3 px-5 py-2.5 text-sm text-on-surface hover:bg-surface-container-low hover:text-primary transition-colors font-semibold">
                          <span className="material-symbols-outlined text-[18px] text-primary">dashboard</span>
                          Admin Dashboard
                        </Link>
                      )}
                      <Link to="/orders" className="flex items-center gap-3 px-5 py-2.5 text-sm text-on-surface hover:bg-surface-container-low hover:text-primary transition-colors font-semibold">
                        <span className="material-symbols-outlined text-[18px] text-primary">local_shipping</span>
                        My Orders
                      </Link>
                      <Link to="/wishlist" className="flex items-center gap-3 px-5 py-2.5 text-sm text-on-surface hover:bg-surface-container-low hover:text-primary transition-colors font-semibold">
                        <span className="material-symbols-outlined text-[18px] text-rose-500" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                        Wishlist
                        {wishlistCount > 0 && (
                          <span className="ml-auto bg-rose-100 text-rose-600 text-[10px] font-bold px-1.5 py-0.5 rounded-full">{wishlistCount}</span>
                        )}
                      </Link>

                      <div className="border-t border-outline-variant/20 mt-1">
                        <button
                          onClick={() => { logout(); setShowDropdown(false); navigate('/'); }}
                          className="flex w-full items-center gap-3 px-5 py-2.5 text-sm text-rose-600 hover:bg-rose-50 transition-colors font-semibold text-left"
                        >
                          <span className="material-symbols-outlined text-[18px]">logout</span>
                          Log Out
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="px-5 py-3.5">
                        <p className="text-sm text-on-surface font-semibold">Welcome to LUXE</p>
                        <p className="text-[11px] text-on-surface-variant mt-0.5">Sign in for a richer experience</p>
                      </div>
                      <div className="px-4 pb-3">
                        <Link
                          to="/login"
                          className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-primary text-on-primary text-sm font-bold rounded-xl hover:bg-primary/90 transition-all active:scale-95"
                        >
                          <span className="material-symbols-outlined text-[18px]">login</span>
                          Login / Register
                        </Link>
                      </div>
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* ── Sub-navigation (Mobile) ── */}
      <nav className="flex md:hidden justify-center items-center gap-6 px-margin pb-2.5 border-t border-outline-variant/10 bg-surface-container-lowest/60 relative overflow-x-auto">
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`font-bold text-[11px] tracking-widest uppercase pb-1 transition-all border-b-2 flex-shrink-0
              ${isActive(link.to)
                ? 'text-primary border-primary'
                : `${link.accent || 'text-on-surface-variant hover:text-primary'} border-transparent`
              }`}
          >
            {link.label}
          </Link>
        ))}

        {/* Categories dropdown */}
        <div className="relative flex-shrink-0">
          <button
            onClick={() => { setShowCategories(!showCategories); setShowDropdown(false); }}
            className={`font-bold text-[11px] tracking-widest uppercase pb-1 border-b-2 flex items-center gap-0.5 transition-all
              ${showCategories ? 'text-primary border-primary' : 'text-on-surface-variant hover:text-primary border-transparent'}`}
          >
            Categories
            <span className={`material-symbols-outlined text-[14px] transition-transform duration-200 ${showCategories ? 'rotate-180' : ''}`}>expand_more</span>
          </button>

          {showCategories && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setShowCategories(false)} />
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-72 bg-surface-container-lowest/98 backdrop-blur-xl border border-outline-variant/30 rounded-2xl shadow-2xl z-20 p-3 grid grid-cols-2 gap-1.5">
                {MOCK_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.name}
                    to={`/shop?category=${encodeURIComponent(cat.query)}`}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-xl bg-gradient-to-r ${cat.color} hover:scale-[1.02] transition-transform`}
                  >
                    <span className={`material-symbols-outlined text-[18px] ${cat.textColor}`}>{cat.icon}</span>
                    <span className={`text-[11px] font-bold ${cat.textColor}`}>{cat.name}</span>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>

        <Link
          to="/wishlist"
          className={`font-bold text-[11px] tracking-widest uppercase pb-1 transition-all border-b-2 flex items-center gap-0.5 flex-shrink-0
            ${location.pathname === '/wishlist' ? 'text-primary border-primary' : 'text-on-surface-variant hover:text-primary border-transparent'}`}
        >
          Wishlist
          {wishlistCount > 0 && (
            <span className="bg-rose-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full ml-0.5 leading-none">
              {wishlistCount}
            </span>
          )}
        </Link>
      </nav>
    </header>
  );
};

export default Navbar;
export { Navbar };
