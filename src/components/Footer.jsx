import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const SocialIcon = ({ icon, href, label }) => (
  <a
    href={href}
    aria-label={label}
    target="_blank"
    rel="noopener noreferrer"
    className="w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-on-primary transition-all duration-300 active:scale-90"
  >
    <span className="material-symbols-outlined text-[18px]">{icon}</span>
  </a>
);

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-surface-container-highest text-on-surface border-t border-outline-variant/30 w-full mt-auto">

      {/* Trust Strip */}
      <div className="border-b border-outline-variant/20 py-6 px-margin max-w-container-max mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: 'local_shipping', title: 'Free Shipping', desc: 'On orders over $150' },
            { icon: 'replay', title: 'Easy Returns', desc: '30-day hassle-free returns' },
            { icon: 'verified_user', title: 'Secure Checkout', desc: 'SSL encrypted payments' },
            { icon: 'support_agent', title: '24/7 Support', desc: 'Chat or email anytime' },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                {item.icon}
              </span>
              <div>
                <p className="font-bold text-sm text-on-surface">{item.title}</p>
                <p className="text-[11px] text-on-surface-variant mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-8 px-margin py-12 max-w-container-max mx-auto">

        {/* Brand Column */}
        <div className="col-span-2 md:col-span-2 flex flex-col gap-5">
          <div>
            <span className="text-2xl font-black tracking-widest text-on-surface">LUXE</span>
            <p className="text-on-surface-variant text-sm mt-2 max-w-xs leading-relaxed">
              Elevating the everyday through intentional, minimalist design and uncompromising quality. 24 products. 8 brands. One vision.
            </p>
          </div>
          <div className="flex gap-2">
            <SocialIcon icon="language" href="#" label="Website" />
            <SocialIcon icon="photo_camera" href="#" label="Instagram" />
            <SocialIcon icon="mail" href="#" label="Email" />
            <SocialIcon icon="play_circle" href="#" label="YouTube" />
          </div>
          {/* Newsletter mini */}
          {!subscribed ? (
            <form onSubmit={handleSubscribe} className="flex max-w-xs">
              <input
                className="bg-surface-container-lowest border border-outline-variant/50 px-3 py-2.5 rounded-l-xl focus:outline-none focus:border-primary flex-grow text-sm transition-all"
                placeholder="Email address"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button
                className="bg-primary text-on-primary px-4 py-2.5 rounded-r-xl hover:bg-primary/90 transition-colors text-xs font-bold uppercase tracking-wider whitespace-nowrap"
                type="submit"
              >
                Join
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-2 text-emerald-600 text-sm font-semibold">
              <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              You're subscribed!
            </div>
          )}
        </div>

        {/* Shop Links */}
        <div className="flex flex-col gap-3">
          <h4 className="font-bold text-xs tracking-wider uppercase text-on-surface mb-1">Shop</h4>
          {[
            { label: 'All Products', to: '/shop' },
            { label: 'New Arrivals', to: '/shop?tag=new' },
            { label: 'Sale', to: '/shop?tag=sale' },
            { label: 'Accessories', to: '/shop?category=Accessories' },
            { label: 'Apparel', to: '/shop?category=Apparel' },
            { label: 'Skincare', to: '/shop?category=Skincare' },
          ].map((l) => (
            <Link key={l.to} to={l.to} className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium">
              {l.label}
            </Link>
          ))}
        </div>

        {/* Account Links */}
        <div className="flex flex-col gap-3">
          <h4 className="font-bold text-xs tracking-wider uppercase text-on-surface mb-1">Account</h4>
          {[
            { label: 'My Orders', to: '/orders' },
            { label: 'Wishlist', to: '/wishlist' },
            { label: 'Cart', to: '/cart' },
            { label: 'Login', to: '/login' },
          ].map((l) => (
            <Link key={l.to} to={l.to} className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium">
              {l.label}
            </Link>
          ))}
        </div>

        {/* Help Links */}
        <div className="flex flex-col gap-3">
          <h4 className="font-bold text-xs tracking-wider uppercase text-on-surface mb-1">Help</h4>
          {[
            'Privacy Policy',
            'Shipping Info',
            'Returns & Exchanges',
            'Terms of Service',
            'Contact Us',
          ].map((label) => (
            <span
              key={label}
              className="text-on-surface-variant hover:text-primary cursor-pointer transition-colors text-sm font-medium"
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-outline-variant/20 py-5 px-margin max-w-container-max mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-on-surface-variant text-xs font-medium text-center sm:text-left">
          &copy; {new Date().getFullYear()} LUXE Commerce. All rights reserved. Crafted with&nbsp;
          <span className="text-rose-500">♥</span>
        </p>
        <div className="flex items-center gap-2">
          {/* Payment method pills */}
          {['Visa', 'MC', 'Amex', 'PayPal'].map((pm) => (
            <span
              key={pm}
              className="text-[10px] font-bold text-on-surface-variant bg-surface-container-low px-2 py-1 rounded-md border border-outline-variant/30"
            >
              {pm}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
export { Footer };
