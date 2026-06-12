import React, { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { MOCK_CATEGORIES } from '../data/mockData';
import { ProductCard } from '../components/ProductCard';
import { Pagination } from '../components/Pagination';
import { useProducts } from '../context/ProductContext';

const ProductsPage = () => {
  const { products } = useProducts();
  const location = useLocation();

  // URL Query Params helpers
  const queryParams = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const initialCategory = queryParams.get('category') || '';
  const initialSearch = queryParams.get('search') || '';
  const initialTag = queryParams.get('tag') || '';

  // Filter States
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('Featured');
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const itemsPerPage = 9;

  // React to URL Query Parameters changes (e.g. navigation from Header or Home page)
  useEffect(() => {
    if (initialCategory) {
      setSelectedCategories([initialCategory]);
    } else {
      setSelectedCategories([]);
    }
    setCurrentPage(1);
  }, [initialCategory]);

  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
    setCurrentPage(1);
  };

  // Compute filtered & sorted products list
  const processedProducts = useMemo(() => {
    let result = [...products];

    // Search query filter
    if (initialSearch) {
      const q = initialSearch.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q)
      );
    }

    // Tag filter
    if (initialTag === 'new') {
      result = result.filter((p) => p.isNewArrival);
    } else if (initialTag === 'sale') {
      result = result.filter((p) => p.isSale);
    }

    // Categories filter
    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category));
    }

    // Price range filter
    if (minPrice !== '') {
      result = result.filter((p) => p.price >= parseFloat(minPrice));
    }
    if (maxPrice !== '') {
      result = result.filter((p) => p.price <= parseFloat(maxPrice));
    }

    // Rating filter
    if (minRating > 0) {
      result = result.filter((p) => p.rating >= minRating);
    }

    // Sorting
    switch (sortBy) {
      case 'Price: Low to High':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'Price: High to Low':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'Newest Arrivals':
        result.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
        break;
      case 'Highest Rated':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'Featured':
      default:
        result.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
        break;
    }

    return result;
  }, [selectedCategories, minPrice, maxPrice, minRating, sortBy, initialSearch, initialTag]);

  // Pagination bounds
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return processedProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [processedProducts, currentPage]);

  const totalPages = Math.ceil(processedProducts.length / itemsPerPage) || 1;

  const categoriesList = MOCK_CATEGORIES.map(c => c.query);

  const handleClearFilters = () => {
    setSelectedCategories([]);
    setMinPrice('');
    setMaxPrice('');
    setMinRating(0);
    setSortBy('Featured');
    setCurrentPage(1);
  };

  // Tag banner config
  const tagBanner = useMemo(() => {
    if (initialTag === 'new') return { bg: 'from-emerald-500 to-teal-600', label: '🌿 New Arrivals', sub: 'Fresh styles, just landed' };
    if (initialTag === 'sale') return { bg: 'from-rose-500 to-pink-600', label: '🔥 Summer Sale', sub: 'Limited-time offers — don\'t miss out' };
    return null;
  }, [initialTag]);

  return (
    <div className="flex-grow flex flex-col">
    {tagBanner && (
      <div className={`bg-gradient-to-r ${tagBanner.bg} text-white py-5 px-margin text-center`}>
        <p className="text-xl font-bold">{tagBanner.label}</p>
        <p className="text-sm text-white/80 mt-0.5">{tagBanner.sub}</p>
      </div>
    )}
    <main className="max-w-container-max mx-auto px-margin py-12 grid grid-cols-1 md:grid-cols-12 gap-gutter w-full">
      
      {/* Left Sidebar Filters */}
      <aside className="md:col-span-3 space-y-8">
        <div className="sticky top-32 space-y-6 bg-surface-container-low/30 border border-outline-variant/30 rounded-xl p-6 shadow-sm">
          <div className="flex justify-between items-center pb-2 border-b border-outline-variant/30">
            <h3 className="font-semibold text-body-lg text-on-surface">Filters</h3>
            <button
              onClick={handleClearFilters}
              className="text-[12px] font-bold text-primary hover:underline"
            >
              Clear All
            </button>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold text-sm text-on-surface mb-3">Categories</h4>
            <ul className="space-y-1.5">
              {categoriesList.map((cat) => {
                const count = products.filter(p => p.category === cat).length;
                const catMeta = MOCK_CATEGORIES.find(c => c.query === cat);
                return (
                  <li key={cat}>
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(cat)}
                        onChange={() => handleCategoryChange(cat)}
                        className="rounded border-outline-variant text-primary focus:ring-primary w-4 h-4 cursor-pointer"
                      />
                      <span className="material-symbols-outlined text-[16px] text-on-surface-variant">{catMeta?.icon}</span>
                      <span className="font-medium text-sm text-on-surface-variant group-hover:text-primary transition-colors flex-grow">
                        {cat}
                      </span>
                      <span className="text-[10px] font-bold text-on-surface-variant/50 bg-surface-container rounded-full px-1.5 py-0.5">{count}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Price Range */}
          <div className="pt-4 border-t border-outline-variant/30">
            <h4 className="font-bold text-sm text-on-surface mb-3">Price Range</h4>
            <div className="flex items-center gap-2">
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => {
                  setMinPrice(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-1.5 border border-outline-variant rounded-lg font-sans text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface-container-lowest placeholder:text-on-surface-variant"
              />
              <span className="text-on-surface-variant font-bold">-</span>
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-1.5 border border-outline-variant rounded-lg font-sans text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface-container-lowest placeholder:text-on-surface-variant"
              />
            </div>
          </div>

          {/* Ratings */}
          <div className="pt-4 border-t border-outline-variant/30">
            <h4 className="font-bold text-sm text-on-surface mb-3">Minimum Rating</h4>
            <ul className="space-y-2.5">
              {[4, 3, 2].map((stars) => (
                <li key={stars}>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="radio"
                      name="rating"
                      checked={minRating === stars}
                      onChange={() => {
                        setMinRating(stars);
                        setCurrentPage(1);
                      }}
                      className="border-outline-variant text-primary focus:ring-primary w-4 h-4 cursor-pointer"
                    />
                    <div className="flex text-primary">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={`material-symbols-outlined text-[18px] ${
                            i < stars ? '' : 'text-surface-variant'
                          }`}
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          star
                        </span>
                      ))}
                    </div>
                    <span className="font-medium text-[12px] text-on-surface-variant group-hover:text-primary transition-colors">
                      &amp; Up
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="col-span-1 md:col-span-9 flex flex-col gap-6">
        
        {/* Top Toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-outline-variant/30">
          <div>
            <h1 className="text-3xl font-bold text-on-surface">
              {initialCategory || 'Shop All'}
            </h1>
            <p className="text-sm font-medium text-on-surface-variant mt-1.5">
              {initialSearch && `Search results for "${initialSearch}" • `}
              Showing {processedProducts.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}-
              {Math.min(currentPage * itemsPerPage, processedProducts.length)} of {processedProducts.length} results
            </p>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            {/* View mode toggle */}
            <div className="flex items-center border border-outline-variant/50 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 transition-colors ${viewMode === 'grid' ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:bg-surface-container-low'}`}
                aria-label="Grid view"
              >
                <span className="material-symbols-outlined text-[18px]">grid_view</span>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 transition-colors ${viewMode === 'list' ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:bg-surface-container-low'}`}
                aria-label="List view"
              >
                <span className="material-symbols-outlined text-[18px]">view_list</span>
              </button>
            </div>

            <div className="relative w-full sm:w-52">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full appearance-none pl-4 pr-10 py-2 border border-outline-variant rounded-lg font-semibold text-sm text-on-surface bg-surface-container-lowest focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 cursor-pointer"
              >
                <option>Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest Arrivals</option>
                <option>Highest Rated</option>
              </select>
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant text-[18px]">
                expand_more
              </span>
            </div>
          </div>
        </div>

        {/* Product Grid or List */}
        {paginatedProducts.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-2">
              {paginatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-4 mt-2">
              {paginatedProducts.map((product) => (
                <a key={product.id} href={`/product/${product.id}`}
                  className="flex items-center gap-5 bg-surface-container-lowest rounded-2xl border border-outline-variant/20 p-4 hover:shadow-lg transition-all group"
                >
                  <img src={product.image} alt={product.name}
                    className="w-24 h-24 rounded-xl object-cover flex-shrink-0 group-hover:scale-105 transition-transform"
                  />
                  <div className="flex-grow min-w-0">
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{product.brand}</p>
                    <h3 className="font-bold text-on-background mt-0.5">{product.name}</h3>
                    <p className="text-on-surface-variant text-sm mt-1 line-clamp-2 leading-relaxed">{product.description}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="font-bold text-primary">${product.price.toFixed(2)}</span>
                      {product.originalPrice && (
                        <span className="text-xs text-on-surface-variant line-through">${product.originalPrice.toFixed(2)}</span>
                      )}
                      <span className="text-xs text-on-surface-variant">★ {product.rating} ({product.ratingCount})</span>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors text-[20px] flex-shrink-0">arrow_forward_ios</span>
                </a>
              ))}
            </div>
          )
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <span className="material-symbols-outlined text-6xl text-surface-variant mb-4" style={{ fontVariationSettings: "'FILL' 0" }}>
              search_off
            </span>
            <h3 className="text-headline-sm font-bold text-on-surface">No products found</h3>
            <p className="text-body-md text-on-surface-variant mt-2 max-w-sm">
              We couldn't find any products matching your filters. Try resetting your filter sidebar or searching for another term.
            </p>
            <button
              onClick={handleClearFilters}
              className="mt-6 px-6 py-2 bg-primary text-on-primary font-semibold text-sm rounded-lg hover:bg-primary-container transition-colors shadow-sm active:scale-95"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {processedProducts.length > itemsPerPage && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </div>
    </main>
    </div>
  );
};

export default ProductsPage;
export { ProductsPage };
