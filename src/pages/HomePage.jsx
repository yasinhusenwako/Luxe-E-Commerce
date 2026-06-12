import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { MOCK_CATEGORIES } from '../data/mockData';
import { ProductCard } from '../components/ProductCard';
import { useProducts } from '../context/ProductContext';

/* ── Marquee ticker items ── */
const MARQUEE_ITEMS = [
  '✦ Free shipping on orders over $150',
  '✦ New Arrivals — Cashmere & Linen Apparel',
  '✦ Skincare Summer Edit — Up to 20% off',
  '✦ Handcrafted Leather Goods, made to last',
  '✦ Electronics Sale — Limited stock',
  '✦ Free shipping on orders over $150',
  '✦ New Arrivals — Cashmere & Linen Apparel',
  '✦ Skincare Summer Edit — Up to 20% off',
  '✦ Handcrafted Leather Goods, made to last',
  '✦ Electronics Sale — Limited stock',
];

/* ── Testimonials ── */
const TESTIMONIALS = [
  {
    id: 1,
    name: 'Alexandra M.',
    role: 'Interior Designer',
    avatar: 'https://i.pravatar.cc/80?img=47',
    quote: 'LUXE is the only store where I trust every single product. The curation is impeccable and delivery is always beautifully packaged.',
    rating: 5,
  },
  {
    id: 2,
    name: 'James T.',
    role: 'Creative Director',
    avatar: 'https://i.pravatar.cc/80?img=12',
    quote: 'I replaced my entire wardrobe basics with LUXE Apparel. The cashmere sweater is hands-down the best purchase I\'ve made this year.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Priya S.',
    role: 'Architect',
    avatar: 'https://i.pravatar.cc/80?img=32',
    quote: 'The minimalist aesthetic across every product is consistent and genuinely beautiful. Proud to have LUXE pieces on my desk and in my closet.',
    rating: 5,
  },
];

/* ── Trust Brands ── */
const BRANDS = ['LUXE Audio', 'LUXE Leather', 'LUXE Living', 'LUXE Apparel', 'LUXE Skincare', 'LUXE Electronics', 'LUXE Jewelry', 'LUXE Timepieces'];

const StarRow = ({ count = 5 }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: count }).map((_, i) => (
      <span key={i} className="material-symbols-outlined text-amber-400 text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
    ))}
  </div>
);

/* ── Fade-up hook ── */
const useFadeUp = () => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); obs.unobserve(el); } },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
};

const HomePage = () => {
  const { products } = useProducts();
  const featuredProducts = products.slice(0, 8);
  const newArrivals      = products.filter(p => p.isNewArrival).slice(0, 4);
  const saleProducts     = products.filter(p => p.isSale).slice(0, 4);

  const ref1 = useFadeUp();
  const ref2 = useFadeUp();
  const ref3 = useFadeUp();
  const ref4 = useFadeUp();
  const ref5 = useFadeUp();

  return (
    <div className="flex-grow overflow-x-hidden">

      {/* ── Announcement Marquee ── */}
      <div className="bg-primary text-on-primary text-[11px] font-bold tracking-widest py-2 overflow-hidden marquee-track select-none">
        <div className="animate-marquee">
          {MARQUEE_ITEMS.map((item, i) => (
            <span key={i} className="mx-10">{item}</span>
          ))}
        </div>
      </div>

      {/* ── Hero Section ── */}
      <section className="relative w-full h-[560px] md:h-[700px] flex items-end justify-start overflow-hidden">
        <img
          alt="Hero — luxury lifestyle collection"
          className="absolute inset-0 w-full h-full object-cover"
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=85&w=1600"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 hero-overlay" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />

        <div className="relative z-10 px-margin max-w-container-max mx-auto w-full pb-16 md:pb-24">
          <p className="text-[11px] font-bold tracking-[0.3em] text-white/70 uppercase mb-3">
            Summer Collection 2026
          </p>
          <h1 className="font-sans text-5xl md:text-7xl font-bold text-white mb-5 tracking-tight leading-[1.05] max-w-xl drop-shadow-sm">
            The Art of<br />
            <span className="text-white/90">Less.</span>
          </h1>
          <p className="text-white/80 text-lg mb-8 max-w-sm leading-relaxed">
            24 handpicked essentials across 8 categories — crafted for those who choose quality over quantity.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-white text-primary font-bold px-7 py-3.5 rounded-xl hover:bg-primary hover:text-white transition-all duration-300 shadow-xl active:scale-95 text-sm uppercase tracking-wider"
            >
              Shop the Collection
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
            <Link
              to="/shop?tag=new"
              className="inline-flex items-center gap-2 bg-white/15 backdrop-blur text-white border border-white/30 font-semibold px-7 py-3.5 rounded-xl hover:bg-white/25 transition-all duration-300 text-sm uppercase tracking-wider"
            >
              New Arrivals
            </Link>
          </div>
        </div>

        {/* Floating stat badges */}
        <div className="absolute top-8 right-8 glass-card rounded-2xl px-5 py-3.5 hidden md:flex flex-col items-center shadow-xl">
          <span className="text-3xl font-bold text-primary">24</span>
          <span className="text-[11px] text-on-surface-variant font-semibold tracking-widest uppercase">Products</span>
        </div>
        <div className="absolute top-36 right-8 glass-card rounded-2xl px-5 py-3.5 hidden md:flex flex-col items-center shadow-xl">
          <span className="text-3xl font-bold text-primary">8</span>
          <span className="text-[11px] text-on-surface-variant font-semibold tracking-widest uppercase">Categories</span>
        </div>
      </section>

      {/* ── Category Grid ── */}
      <section ref={ref1} className="fade-up py-16 px-margin max-w-container-max mx-auto">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-on-background tracking-tight">Shop by Category</h2>
            <p className="text-on-surface-variant text-sm mt-1.5 font-medium">Explore our curated collections</p>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {MOCK_CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              to={`/shop?category=${encodeURIComponent(cat.query)}`}
              className={`category-card flex flex-col items-center gap-2.5 p-4 rounded-2xl bg-gradient-to-b ${cat.color} border border-white/60 group cursor-pointer`}
            >
              <div className="w-12 h-12 rounded-full bg-white/70 flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
                <span className={`material-symbols-outlined ${cat.textColor} text-[22px]`}>{cat.icon}</span>
              </div>
              <span className={`font-bold text-[11px] tracking-wide uppercase ${cat.textColor} text-center leading-tight`}>
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section ref={ref2} className="fade-up py-12 px-margin max-w-container-max mx-auto">
        <div className="flex justify-between items-end mb-10">
          <div>
            <p className="text-[11px] font-bold text-primary tracking-widest uppercase mb-1.5">Hand-Picked</p>
            <h2 className="text-3xl font-bold text-on-background tracking-tight">Featured Arrivals</h2>
            <p className="text-on-surface-variant text-sm mt-1.5 font-medium">Curated pieces for the modern aesthetic.</p>
          </div>
          <Link
            to="/shop"
            className="hidden sm:flex font-bold text-sm text-primary hover:text-primary/80 items-center gap-1.5 transition-colors border border-primary/30 rounded-xl px-4 py-2.5 hover:bg-primary/5"
          >
            View All
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-8 text-center sm:hidden">
          <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-bold text-primary border border-primary/30 rounded-xl px-6 py-2.5 hover:bg-primary/5 transition-colors">
            View All Products
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </Link>
        </div>
      </section>

      {/* ── Promo Banner — Sale ── */}
      <section ref={ref3} className="fade-up mx-margin my-8 max-w-container-max mx-auto">
        <div className="relative rounded-3xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=1400"
            alt="Sale banner"
            className="w-full h-[280px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/40" />
          <div className="absolute inset-0 flex flex-col justify-center px-10 md:px-16">
            <span className="text-white/70 text-[11px] font-bold tracking-[0.3em] uppercase mb-2">Limited Time</span>
            <h3 className="text-white text-4xl md:text-5xl font-bold mb-3 tracking-tight">Summer Sale</h3>
            <p className="text-white/80 mb-6 text-lg">Up to 20% off selected skincare, living, and electronics.</p>
            <Link
              to="/shop?tag=sale"
              className="inline-flex items-center gap-2 bg-white text-primary font-bold px-7 py-3 rounded-xl hover:bg-white/90 transition-all text-sm uppercase tracking-wider w-fit shadow-lg active:scale-95"
            >
              Shop Sale
              <span className="material-symbols-outlined text-[18px]">local_offer</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── New Arrivals & Sale split row ── */}
      <section ref={ref4} className="fade-up py-12 px-margin max-w-container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* New Arrivals */}
          <div>
            <div className="flex justify-between items-center mb-6">
              <div>
                <p className="text-[11px] font-bold text-emerald-600 tracking-widest uppercase mb-1">Just landed</p>
                <h2 className="text-2xl font-bold text-on-background tracking-tight">New Arrivals</h2>
              </div>
              <Link to="/shop?tag=new" className="text-sm font-bold text-primary flex items-center gap-1 hover:underline">
                See All <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
              </Link>
            </div>
            <div className="flex flex-col gap-4">
              {newArrivals.map(p => (
                <Link key={p.id} to={`/product/${p.id}`} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-surface-container-low transition-colors group">
                  <img src={p.image} alt={p.name} className="w-16 h-16 rounded-xl object-cover flex-shrink-0 group-hover:scale-105 transition-transform" />
                  <div className="flex-grow min-w-0">
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{p.brand}</p>
                    <p className="font-semibold text-on-background text-sm line-clamp-1 mt-0.5">{p.name}</p>
                    <p className="font-bold text-primary text-sm mt-0.5">${p.price.toFixed(2)}</p>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors text-[18px]">arrow_forward_ios</span>
                </Link>
              ))}
            </div>
          </div>

          {/* On Sale */}
          <div>
            <div className="flex justify-between items-center mb-6">
              <div>
                <p className="text-[11px] font-bold text-rose-600 tracking-widest uppercase mb-1">Special offers</p>
                <h2 className="text-2xl font-bold text-on-background tracking-tight">On Sale</h2>
              </div>
              <Link to="/shop?tag=sale" className="text-sm font-bold text-primary flex items-center gap-1 hover:underline">
                See All <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
              </Link>
            </div>
            <div className="flex flex-col gap-4">
              {saleProducts.map(p => (
                <Link key={p.id} to={`/product/${p.id}`} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-surface-container-low transition-colors group">
                  <div className="relative flex-shrink-0">
                    <img src={p.image} alt={p.name} className="w-16 h-16 rounded-xl object-cover group-hover:scale-105 transition-transform" />
                    <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                      -{Math.round((1 - p.price / p.originalPrice) * 100)}%
                    </span>
                  </div>
                  <div className="flex-grow min-w-0">
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{p.brand}</p>
                    <p className="font-semibold text-on-background text-sm line-clamp-1 mt-0.5">{p.name}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="font-bold text-primary text-sm">${p.price.toFixed(2)}</span>
                      <span className="text-on-surface-variant text-xs line-through">${p.originalPrice?.toFixed(2)}</span>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors text-[18px]">arrow_forward_ios</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section ref={ref5} className="fade-up py-16 bg-surface-container/40 border-y border-outline-variant/20">
        <div className="px-margin max-w-container-max mx-auto">
          <div className="text-center mb-10">
            <p className="text-[11px] font-bold text-primary tracking-widest uppercase mb-2">Customer Stories</p>
            <h2 className="text-3xl font-bold text-on-background tracking-tight">What Our Customers Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/20 shadow-sm hover:shadow-md transition-shadow">
                <StarRow count={t.rating} />
                <p className="text-on-surface-variant text-sm leading-relaxed mt-4 mb-5 italic">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-primary/20" />
                  <div>
                    <p className="font-bold text-on-background text-sm">{t.name}</p>
                    <p className="text-on-surface-variant text-[11px] font-medium">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Brand Strip ── */}
      <section className="py-10 px-margin max-w-container-max mx-auto border-b border-outline-variant/20">
        <p className="text-center text-[11px] text-on-surface-variant font-bold tracking-widest uppercase mb-6">Our In-House Brands</p>
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-3">
          {BRANDS.map((brand) => (
            <span key={brand} className="text-sm font-bold text-on-surface-variant/50 tracking-wider hover:text-primary transition-colors cursor-pointer uppercase">
              {brand}
            </span>
          ))}
        </div>
      </section>

      {/* ── Newsletter CTA ── */}
      <section className="py-20 px-margin max-w-container-max mx-auto text-center">
        <div className="bg-gradient-to-br from-primary/5 via-violet-50 to-rose-50 rounded-3xl px-8 py-14 border border-primary/10 max-w-2xl mx-auto">
          <span className="material-symbols-outlined text-primary text-[40px] mb-4 block" style={{ fontVariationSettings: "'FILL' 1" }}>mail</span>
          <h2 className="text-3xl font-bold text-on-background tracking-tight mb-3">Stay in the Loop</h2>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-7 max-w-md mx-auto">
            Get early access to new arrivals, exclusive offers, and curated guides — straight to your inbox. No spam, ever.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto"
          >
            <input
              type="email"
              placeholder="your@email.com"
              required
              className="flex-grow px-4 py-3 bg-white border border-outline-variant/60 rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
            />
            <button
              type="submit"
              className="bg-primary text-on-primary font-bold px-6 py-3 rounded-xl hover:bg-primary/90 transition-all text-sm uppercase tracking-wider active:scale-95 shadow-sm whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
          <p className="text-[11px] text-on-surface-variant mt-3">Join 12,000+ subscribers. Unsubscribe anytime.</p>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
export { HomePage };
