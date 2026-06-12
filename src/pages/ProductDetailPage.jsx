import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MOCK_REVIEWS } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { StarRating } from '../components/StarRating';
import { Badge } from '../components/Badge';
import { ProductCard } from '../components/ProductCard';
import { useProducts } from '../context/ProductContext';
import { fetchProductReviews, addReview } from '../firebase/firestore';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { products } = useProducts();

  // Find product
  const product = useMemo(() => products.find((p) => p.id === id), [products, id]);

  // Gallery main image state
  const [mainImage, setMainImage] = useState('');

  // Quantity selection state
  const [quantity, setQuantity] = useState(1);

  // Tab state: 'description' or 'reviews'
  const [activeTab, setActiveTab] = useState('description');

  // Reviews state (local so user can add custom review)
  const [reviews, setReviews] = useState([]);

  // Form states for new review
  const [formRating, setFormRating] = useState(5);
  const [formName, setFormName] = useState('');
  const [formComment, setFormComment] = useState('');

  useEffect(() => {
    if (product) {
      setMainImage(product.image);
      setQuantity(1);
      
      // Load reviews from Firestore
      const getReviews = async () => {
        try {
          const list = await fetchProductReviews(product.id);
          if (list.length === 0) {
            const initialReviews = MOCK_REVIEWS.filter((r) => r.productId === product.id);
            setReviews(initialReviews);
          } else {
            setReviews(list);
          }
        } catch (error) {
          console.error("Failed to load reviews from Firestore:", error);
          const initialReviews = MOCK_REVIEWS.filter((r) => r.productId === product.id);
          setReviews(initialReviews);
        }
      };
      getReviews();

      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [product]);

  if (!product) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center py-20 text-center px-4">
        <span className="material-symbols-outlined text-6xl text-rose-500 mb-4">error</span>
        <h2 className="text-2xl font-bold text-on-surface">Product Not Found</h2>
        <p className="text-on-surface-variant mt-2 max-w-sm">
          The product you are trying to view does not exist or has been removed.
        </p>
        <Link to="/shop" className="mt-6 px-6 py-2.5 bg-primary text-on-primary font-semibold text-sm rounded-lg hover:bg-primary-container transition-all">
          Back to Shop
        </Link>
      </div>
    );
  }

  // Get related products (same category, excluding current product)
  const relatedProducts = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!formName.trim() || !formComment.trim()) return;

    const reviewData = {
      productId: product.id,
      user: formName,
      rating: formRating,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: '2-digit' }),
      comment: formComment
    };

    try {
      const reviewId = await addReview(reviewData);
      setReviews((prev) => [{ id: reviewId, ...reviewData }, ...prev]);
    } catch (error) {
      console.error("Failed to submit review to Firestore:", error);
      const newReview = {
        id: 'r' + Date.now(),
        ...reviewData
      };
      setReviews((prev) => [newReview, ...prev]);
    }

    setFormName('');
    setFormComment('');
    setFormRating(5);
  };

  return (
    <main className="max-w-container-max mx-auto px-margin py-12 flex-grow w-full">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-on-surface-variant font-medium mb-8">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <span className="material-symbols-outlined text-[16px] text-surface-variant">chevron_right</span>
        <Link to="/shop" className="hover:text-primary transition-colors">Shop</Link>
        <span className="material-symbols-outlined text-[16px] text-surface-variant">chevron_right</span>
        <Link to={`/shop?category=${product.category}`} className="hover:text-primary transition-colors">{product.category}</Link>
        <span className="material-symbols-outlined text-[16px] text-surface-variant">chevron_right</span>
        <span className="text-on-surface truncate max-w-[150px]">{product.name}</span>
      </nav>

      {/* Main product presentation grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-b border-outline-variant/30 pb-16">
        
        {/* Left column: Image Gallery */}
        <div className="space-y-4">
          <div className="w-full h-[400px] md:h-[550px] bg-surface-container rounded-xl overflow-hidden border border-outline-variant/30 relative">
            <img
              src={mainImage || product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-300"
            />
          </div>
          {/* Thumbnails row */}
          {product.thumbnails && product.thumbnails.length > 0 && (
            <div className="flex gap-4">
              {product.thumbnails.map((thumb, idx) => (
                <button
                  key={idx}
                  onClick={() => setMainImage(thumb)}
                  className={`w-20 h-20 bg-surface-container rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                    mainImage === thumb ? 'border-primary' : 'border-transparent hover:border-outline-variant'
                  }`}
                >
                  <img src={thumb} alt={`${product.name} thumb ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right column: Info & Purchase */}
        <div className="flex flex-col justify-between">
          <div className="space-y-4">
            <span className="font-sans text-[12px] font-semibold text-on-surface-variant tracking-wider uppercase">{product.brand}</span>
            <h1 className="text-3xl md:text-4xl font-bold text-on-background tracking-tight">{product.name}</h1>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <StarRating rating={product.rating} size="sm" />
                <span className="text-sm font-semibold text-on-surface">{product.rating}</span>
              </div>
              <span className="text-outline text-xs">•</span>
              <span className="text-sm font-medium text-on-surface-variant">{reviews.length} Customer Reviews</span>
            </div>

            <div className="flex items-baseline gap-3 pt-2">
              <span className="text-3xl font-bold text-on-background">${product.price.toFixed(2)}</span>
              {product.isSale && (
                <span className="text-lg text-on-surface-variant line-through font-medium">${product.originalPrice?.toFixed(2)}</span>
              )}
            </div>

            <div className="pt-2">
              {product.inStock > 0 ? (
                <div className="inline-flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full"></span>
                  <span className="text-sm font-semibold text-emerald-800">In Stock ({product.inStock} left)</span>
                </div>
              ) : (
                <div className="inline-flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-rose-500 rounded-full"></span>
                  <span className="text-sm font-semibold text-rose-800">Out of Stock</span>
                </div>
              )}
            </div>

            <p className="text-body-md text-on-surface-variant leading-relaxed max-w-lg pt-2">
              {product.description}
            </p>
          </div>

          <div className="space-y-6 pt-6 border-t border-outline-variant/30 mt-6">
            {/* Quantity Selector */}
            {product.inStock > 0 && (
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold text-on-surface uppercase tracking-wide">Quantity:</span>
                <div className="flex items-center border border-outline-variant rounded-lg overflow-hidden bg-surface-container-low">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-2.5 text-on-surface hover:bg-surface-container-high transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px] font-bold">remove</span>
                  </button>
                  <span className="w-12 text-center text-sm font-bold text-on-surface">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(product.inStock, q + 1))}
                    className="p-2.5 text-on-surface hover:bg-surface-container-high transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px] font-bold">add</span>
                  </button>
                </div>
              </div>
            )}

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                disabled={product.inStock === 0}
                onClick={handleAddToCart}
                className="flex-1 bg-surface-container-lowest border border-primary text-primary hover:bg-primary/5 py-3.5 rounded-lg text-sm font-semibold tracking-wide uppercase transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 border-2 active:scale-95"
              >
                <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
                Add to Cart
              </button>
              <button
                disabled={product.inStock === 0}
                onClick={handleBuyNow}
                className="flex-1 bg-primary text-on-primary hover:bg-primary-container py-3.5 rounded-lg text-sm font-semibold tracking-wide uppercase transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 active:scale-95 shadow-sm"
              >
                Buy It Now
              </button>
            </div>
            
            <div className="flex items-center gap-2 text-xs text-on-surface-variant font-medium">
              <span className="font-bold uppercase tracking-wider text-on-surface">SKU:</span>
              <span>{product.sku}</span>
            </div>
          </div>

        </div>
      </div>

      {/* Tabs section */}
      <section className="py-16">
        <div className="flex gap-8 border-b border-outline-variant/30 mb-8 justify-center sm:justify-start">
          <button
            onClick={() => setActiveTab('description')}
            className={`pb-4 text-sm font-bold uppercase tracking-wider transition-all relative ${
              activeTab === 'description' ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Description
            {activeTab === 'description' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"></span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-4 text-sm font-bold uppercase tracking-wider transition-all relative ${
              activeTab === 'reviews' ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Reviews ({reviews.length})
            {activeTab === 'reviews' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"></span>
            )}
          </button>
        </div>

        <div className="max-w-3xl">
          {activeTab === 'description' ? (
            <div className="space-y-4 text-body-md text-on-surface-variant leading-relaxed">
              <p>
                Our items are manufactured in small batches using premium materials sourced ethically from certified partners. By stripping away extraneous logos and accents, we highlight the architectural form, organic texture, and expert craftsmanship of each piece.
              </p>
              <p>
                To clean and maintain, wipe clean with a dry microfibre cloth. Avoid direct contact with oil, solvents, and excessive humidity.
              </p>
            </div>
          ) : (
            <div className="space-y-12">
              
              {/* Reviews List */}
              <div className="space-y-6">
                {reviews.length > 0 ? (
                  reviews.map((rev) => (
                    <div key={rev.id} className="border-b border-outline-variant/20 pb-6 space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-sm text-on-surface">{rev.user}</h4>
                          <span className="text-[11px] text-on-surface-variant font-medium">{rev.date}</span>
                        </div>
                        <StarRating rating={rev.rating} size="xs" />
                      </div>
                      <p className="text-sm text-on-surface-variant leading-relaxed">{rev.comment}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-on-surface-variant font-medium italic">No reviews yet for this product. Be the first to write one!</p>
                )}
              </div>

              {/* Review Submit Form */}
              <div className="bg-surface-container-low/40 rounded-xl p-6 border border-outline-variant/30">
                <h3 className="text-body-lg font-bold text-on-surface mb-4">Write a Review</h3>
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-on-surface">Your Rating:</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((stars) => (
                        <button
                          key={stars}
                          type="button"
                          onClick={() => setFormRating(stars)}
                          className="text-primary hover:scale-110 transition-transform cursor-pointer"
                        >
                          <span
                            className="material-symbols-outlined text-[20px]"
                            style={{ fontVariationSettings: `"'FILL' ${formRating >= stars ? 1 : 0}"` }}
                          >
                            star
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">Name</label>
                      <input
                        type="text"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        placeholder="John Doe"
                        required
                        className="w-full px-3 py-2 border border-outline-variant rounded-lg font-sans text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface-container-lowest"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">Review Comment</label>
                    <textarea
                      rows="4"
                      value={formComment}
                      onChange={(e) => setFormComment(e.target.value)}
                      placeholder="Share your thoughts about this product..."
                      required
                      className="w-full px-3 py-2 border border-outline-variant rounded-lg font-sans text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 bg-surface-container-lowest"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-primary text-on-primary font-semibold text-sm rounded-lg hover:bg-primary-container transition-colors shadow-sm"
                  >
                    Submit Review
                  </button>
                </form>
              </div>

            </div>
          )}
        </div>
      </section>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="pt-16 border-t border-outline-variant/30">
          <h2 className="text-2xl font-bold text-on-background tracking-tight mb-8">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

    </main>
  );
};

export default ProductDetailPage;
export { ProductDetailPage };
