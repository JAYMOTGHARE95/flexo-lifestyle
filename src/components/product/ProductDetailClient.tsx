'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Star, 
  ShoppingBag, 
  Zap, 
  MessageCircle, 
  Truck, 
  RotateCcw, 
  ShieldCheck, 
  Check, 
  Tag,
  ArrowLeft,
  Loader2,
  Send,
  PenLine
} from 'lucide-react';
import ProductGallery from '@/components/product/ProductGallery';
import PincodeChecker from '@/components/product/PincodeChecker';
import ProductCard from '@/components/product/ProductCard';
import { useCart } from '@/context/CartContext';
import { Product, Review } from '@/lib/types';
import { getProductsData } from '@/lib/products-data';
import { getReviewsData, submitCustomerReview } from '@/lib/reviews-data';
import { 
  formatPrice, 
  calculateDiscountPercentage, 
  getWhatsAppProductUrl 
} from '@/lib/utils';

interface ProductDetailClientProps {
  slug: string;
  initialProduct?: Product | null;
  initialRelatedProducts?: Product[];
}

export default function ProductDetailClient({
  slug,
  initialProduct,
  initialRelatedProducts,
}: ProductDetailClientProps) {
  const router = useRouter();
  const { addItem } = useCart();
  const reviewsSectionRef = useRef<HTMLDivElement | null>(null);

  const [product, setProduct] = useState<Product | null>(initialProduct || null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>(initialRelatedProducts || []);
  const [loading, setLoading] = useState(!initialProduct);
  const [reviews, setReviews] = useState<Review[]>([]);

  const [selectedSize, setSelectedSize] = useState(initialProduct?.sizes?.[0] || 'Standard');
  const [selectedColor, setSelectedColor] = useState(initialProduct?.colors?.[0]?.name || 'Standard');
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>('description');

  // Customer review submission states
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewCity, setReviewCity] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  useEffect(() => {
    const syncProductAndReviews = () => {
      const all = getProductsData();
      const found = all.find((p) => p.slug === slug);
      if (found) {
        setProduct(found);
        setSelectedSize((prev) => (found.sizes?.includes(prev) ? prev : found.sizes?.[0] || 'Standard'));
        setSelectedColor((prev) =>
          found.colors?.some((c) => c.name === prev) ? prev : found.colors?.[0]?.name || 'Standard'
        );

        const rel = all.filter((p) => p.category === found.category && p.id !== found.id).slice(0, 4);
        setRelatedProducts(rel);

        const allReviews = getReviewsData();
        setReviews(
          allReviews.filter(
            (r) => r.productId === found.id && r.isApproved !== false
          )
        );
      }
      setLoading(false);
    };

    syncProductAndReviews();

    window.addEventListener('products-updated', syncProductAndReviews);
    window.addEventListener('reviews-updated', syncProductAndReviews);
    return () => {
      window.removeEventListener('products-updated', syncProductAndReviews);
      window.removeEventListener('reviews-updated', syncProductAndReviews);
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="bg-zinc-950 min-h-screen py-24 flex flex-col items-center justify-center text-zinc-400 gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-gold-400" />
        <span className="text-xs uppercase tracking-widest font-mono">Loading product details...</span>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="bg-zinc-950 min-h-screen py-24 px-4 flex flex-col items-center justify-center text-center">
        <h2 className="font-display font-black text-2xl sm:text-3xl text-white mb-2">
          PRODUCT NOT FOUND
        </h2>
        <p className="text-xs sm:text-sm text-zinc-400 max-w-md mb-8">
          The requested product may have been moved or removed from our catalog inventory.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-400 text-black font-bold text-xs uppercase tracking-wider hover:bg-gold-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Browse All Products</span>
        </Link>
      </div>
    );
  }

  const discountPercent = calculateDiscountPercentage(product.price, product.discountPrice);
  const currentPrice = product.discountPrice || product.price;
  const originalPrice = product.discountPrice ? product.price : null;
  const savings = originalPrice ? originalPrice - currentPrice : 0;
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919579735623';

  const handleAddToCart = () => {
    addItem(product, quantity, selectedSize, selectedColor);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addItem(product, quantity, selectedSize, selectedColor);
    router.push('/checkout');
  };

  const handleWhatsAppOrder = () => {
    const productUrl = typeof window !== 'undefined'
      ? window.location.href
      : `/product/${product.slug}`;
    const url = getWhatsAppProductUrl(product.name, productUrl, whatsappNumber);
    window.open(url, '_blank');
  };

  // Dynamic rating computation when customer/admin reviews exist
  const displayRating =
    reviews.length > 0
      ? Math.round(
          (reviews.reduce((sum, r) => sum + Number(r.rating || 5), 0) / reviews.length) * 10
        ) / 10
      : product.rating;
  const displayReviewCount = reviews.length > 0 ? reviews.length : product.reviewCount;

  const handleJumpToReviews = () => {
    setActiveTab('reviews');
    setTimeout(() => {
      reviewsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) return;
    setReviewSubmitting(true);
    try {
      await submitCustomerReview({
        productId: product.id,
        author: reviewAuthor,
        city: reviewCity,
        rating: reviewRating,
        comment: reviewComment,
        verifiedPurchase: false,
        isApproved: true,
        source: 'customer',
      });
      setReviewAuthor('');
      setReviewCity('');
      setReviewComment('');
      setReviewRating(5);
      setShowReviewForm(false);
      setReviewSuccess(true);
      setTimeout(() => setReviewSuccess(false), 4000);
    } finally {
      setReviewSubmitting(false);
    }
  };

  return (
    <div className="bg-zinc-950 min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs text-zinc-500 mb-8 font-mono uppercase tracking-wider overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-gold-400">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-gold-400">Shop</Link>
          <span>/</span>
          <Link href={`/shop?category=${product.category}`} className="hover:text-gold-400 capitalize">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-zinc-300 truncate">{product.name}</span>
        </div>

        {/* Main Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left: Gallery (7 Cols on desktop) */}
          <div className="lg:col-span-7">
            <ProductGallery images={product.images} productName={product.name} />
          </div>

          {/* Right: Purchasing Details (5 Cols on desktop) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              {/* Category & Rating */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs uppercase tracking-widest font-mono text-gold-400 font-bold">
                  {product.category}
                </span>
                <button
                  type="button"
                  onClick={handleJumpToReviews}
                  className="flex items-center gap-1.5 text-xs bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-gold-400/50 px-2.5 py-1 rounded-full text-zinc-300 transition-colors cursor-pointer"
                  title="Read and write customer reviews"
                >
                  <Star className="w-3.5 h-3.5 text-gold-400 fill-gold-400" />
                  <span className="font-bold text-white">{displayRating}</span>
                  <span className="text-zinc-500">({displayReviewCount} Reviews)</span>
                </button>
              </div>

              {/* Title */}
              <h1 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight leading-tight">
                {product.name}
              </h1>

              {/* Stock Status Badge */}
              <div className="mt-2.5 flex items-center gap-2 text-xs">
                {product.stock > 0 ? (
                  product.stock < 15 ? (
                    <span className="text-amber-400 font-semibold flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                      Hurry, only {product.stock} units left in stock!
                    </span>
                  ) : (
                    <span className="text-emerald-400 font-semibold flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      In Stock • Ready to Dispatch
                    </span>
                  )
                ) : (
                  <span className="text-rose-400 font-semibold">Currently Sold Out</span>
                )}
              </div>
            </div>

            {/* Flipkart-Style Price Card */}
            <div className="p-4 rounded-2xl bg-zinc-900/70 border border-zinc-800/80 space-y-2">
              <div className="flex items-baseline gap-3">
                <span className="font-mono font-black text-3xl sm:text-4xl text-white">
                  {formatPrice(currentPrice)}
                </span>
                {originalPrice && (
                  <span className="font-mono text-sm sm:text-base text-zinc-500 line-through">
                    {formatPrice(originalPrice)}
                  </span>
                )}
                {discountPercent > 0 && (
                  <span className="px-2.5 py-1 rounded-md bg-rose-600 text-white font-mono text-xs font-bold uppercase tracking-wider">
                    {discountPercent}% OFF
                  </span>
                )}
              </div>

              {savings > 0 && (
                <p className="text-xs font-semibold text-emerald-400">
                  You save {formatPrice(savings)} on this purchase. (Inclusive of all taxes)
                </p>
              )}

              {/* Flipkart Offers Pill */}
              <div className="pt-2 border-t border-zinc-800 space-y-1.5 text-xs text-zinc-300">
                <div className="flex items-center gap-2">
                  <Tag className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                  <span>
                    <strong>Special Offer:</strong> Use coupon <code className="bg-zinc-800 px-1.5 py-0.5 rounded text-gold-400 font-bold">FLEXO10</code> for flat 10% OFF at checkout.
                  </span>
                </div>
                <div className="flex items-center gap-2 text-zinc-400">
                  <Tag className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                  <span>
                    <strong>UPI Bonus:</strong> Zero payment fees & instant priority dispatch on UPI verification.
                  </span>
                </div>
              </div>
            </div>

            {/* Color Selector */}
            {product.colors.length > 0 && (
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold uppercase tracking-wider text-zinc-400">
                    Color: <strong className="text-white">{selectedColor}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`relative w-8 h-8 rounded-full border-2 transition-all p-0.5 ${
                        selectedColor === c.name
                          ? 'border-gold-400 ring-2 ring-gold-400/30 scale-110'
                          : 'border-zinc-700 hover:border-zinc-500'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    >
                      {selectedColor === c.name && (
                        <Check className="w-3.5 h-3.5 text-white mx-auto drop-shadow" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector */}
            {product.sizes.length > 0 && (
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold uppercase tracking-wider text-zinc-400">
                    Select Size: <strong className="text-white">{selectedSize}</strong>
                  </span>
                  <span className="text-zinc-500 underline cursor-pointer hover:text-white">
                    Size Guide
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`min-w-[48px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                        selectedSize === s
                          ? 'bg-gold-400 text-black border-gold-400 font-bold shadow-md'
                          : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-700'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Flipkart Pincode Checker */}
            <PincodeChecker />

            {/* Main Purchasing Buttons */}
            <div className="space-y-3 pt-2">
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className={`w-full py-4 rounded-2xl font-display font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-xl ${
                    isAdded
                      ? 'bg-emerald-500 text-white'
                      : 'bg-zinc-900 hover:bg-zinc-850 text-white border border-zinc-700 hover:border-zinc-600'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Cart!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 text-gold-400" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleBuyNow}
                  disabled={product.stock === 0}
                  className="w-full py-4 rounded-2xl bg-gold-400 hover:bg-gold-300 text-black font-display font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-xl shadow-gold-500/10 active:scale-[0.98]"
                >
                  <Zap className="w-4 h-4 fill-black" />
                  <span>Buy Now (Instant)</span>
                </button>
              </div>

              {/* WhatsApp Direct Order / Inquiry Button */}
              <button
                onClick={handleWhatsAppOrder}
                className="w-full py-3.5 rounded-2xl bg-emerald-600/15 hover:bg-emerald-600 text-emerald-400 hover:text-white border border-emerald-500/30 font-semibold text-xs tracking-wide transition-all flex items-center justify-center gap-2 group"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 group-hover:text-white transition-colors" />
                <span>WhatsApp Help & Quick Order</span>
              </button>
            </div>

            {/* Trust Assurances */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-zinc-800 text-center text-zinc-400 text-[11px]">
              <Link href="/shipping" className="p-2.5 rounded-xl bg-zinc-900/40 border border-zinc-855 hover:border-gold-400/50 transition-colors">
                <Truck className="w-4 h-4 text-gold-400 mx-auto mb-1" />
                <span className="block">Free Shipping &gt; ₹999</span>
                <span className="text-[9px] text-zinc-500 underline">Shipping Policy</span>
              </Link>
              <Link href="/refund-policy" className="p-2.5 rounded-xl bg-zinc-900/40 border border-zinc-855 hover:border-gold-400/50 transition-colors">
                <RotateCcw className="w-4 h-4 text-gold-400 mx-auto mb-1" />
                <span className="block">7-Day Returns</span>
                <span className="text-[9px] text-zinc-500 underline">Refund Policy</span>
              </Link>
              <div className="p-2.5 rounded-xl bg-zinc-900/40 border border-zinc-855">
                <ShieldCheck className="w-4 h-4 text-gold-400 mx-auto mb-1" />
                <span className="block">100% Genuine</span>
                <span className="text-[9px] text-zinc-500">Quality Certified</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs (Description, Specs, Reviews) */}
        <div ref={reviewsSectionRef} className="mt-20 border-t border-zinc-800 pt-12 scroll-mt-24">
          {/* Tab Selector */}
          <div className="flex items-center gap-6 sm:gap-8 border-b border-zinc-800 mb-8 overflow-x-auto scrollbar-none">
            <button
              onClick={() => setActiveTab('description')}
              className={`pb-4 text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-colors relative ${
                activeTab === 'description' ? 'text-gold-400' : 'text-zinc-500 hover:text-white'
              }`}
            >
              Description &amp; Highlights
              {activeTab === 'description' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-400" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('specs')}
              className={`pb-4 text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-colors relative ${
                activeTab === 'specs' ? 'text-gold-400' : 'text-zinc-500 hover:text-white'
              }`}
            >
              Specifications &amp; Material
              {activeTab === 'specs' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-400" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-4 text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-colors relative ${
                activeTab === 'reviews' ? 'text-gold-400' : 'text-zinc-500 hover:text-white'
              }`}
            >
              Customer Reviews ({displayReviewCount})
              {activeTab === 'reviews' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-400" />
              )}
            </button>
          </div>

          {/* Tab Contents */}
          <div className="max-w-4xl">
            {activeTab === 'description' && (
              <div className="space-y-6">
                <p className="text-zinc-300 leading-relaxed text-sm sm:text-base">
                  {product.description}
                </p>

                {product.highlights && product.highlights.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-gold-400 mb-3">
                      Key Distinctions
                    </h4>
                    <ul className="space-y-2">
                      {product.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-300">
                          <Check className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="rounded-2xl border border-zinc-800 divide-y divide-zinc-800 overflow-hidden bg-zinc-900/40">
                {product.specs && Object.keys(product.specs).length > 0 ? (
                  Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="grid grid-cols-2 p-4 text-xs sm:text-sm">
                      <span className="font-bold text-zinc-400 uppercase tracking-wider">{key}</span>
                      <span className="text-white font-medium">{value}</span>
                    </div>
                  ))
                ) : (
                  <div className="p-6 text-sm text-zinc-400">
                    Standard high-grade artisanal craftsmanship. 100% genuine components.
                  </div>
                )}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                {/* Summary + Rating Distribution + Write Review CTA */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-5 sm:p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 items-center">
                  <div className="md:col-span-4 flex items-center gap-4">
                    <div className="text-4xl sm:text-5xl font-display font-black text-white">
                      {displayRating}
                    </div>
                    <div>
                      <div className="flex items-center text-gold-400 gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${
                              star <= Math.round(displayRating)
                                ? 'fill-current text-gold-400'
                                : 'text-zinc-700'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-xs text-zinc-400 mt-1">
                        Based on {displayReviewCount} {displayReviewCount === 1 ? 'review' : 'reviews'}
                      </p>
                    </div>
                  </div>

                  {/* Star Breakdown Bars */}
                  <div className="md:col-span-5 space-y-1.5 text-[11px] font-mono">
                    {[5, 4, 3, 2, 1].map((stars) => {
                      const count = reviews.filter((r) => Math.round(r.rating) === stars).length;
                      const pct = reviews.length > 0 ? Math.round((count / reviews.length) * 100) : stars === 5 ? 100 : 0;
                      return (
                        <div key={stars} className="flex items-center gap-2 text-zinc-400">
                          <span className="w-6 text-right">{stars}★</span>
                          <div className="flex-1 h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                            <div
                              className="h-full bg-gold-400 rounded-full transition-all"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="w-8 text-zinc-500">{pct}%</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="md:col-span-3 flex md:justify-end">
                    <button
                      type="button"
                      onClick={() => setShowReviewForm(!showReviewForm)}
                      className="w-full md:w-auto px-4 py-2.5 rounded-xl bg-gold-400 hover:bg-gold-300 text-black font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5"
                    >
                      <PenLine className="w-3.5 h-3.5" />
                      <span>{showReviewForm ? 'Close Form' : 'Rate Product'}</span>
                    </button>
                  </div>
                </div>

                {/* Success Toast */}
                {reviewSuccess && (
                  <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center gap-2">
                    <Check className="w-4 h-4 shrink-0" />
                    <span>Thank you! Your customer rating &amp; review has been published.</span>
                  </div>
                )}

                {/* Customer Rating & Review Submission Form */}
                {showReviewForm && (
                  <form
                    onSubmit={handleSubmitReview}
                    className="p-5 sm:p-6 rounded-2xl bg-zinc-900/80 border border-gold-400/30 space-y-4 text-xs"
                  >
                    <h4 className="font-display font-bold text-base text-white">
                      Share Your Experience
                    </h4>

                    {/* Interactive 5-Star Selector */}
                    <div className="space-y-1.5">
                      <label className="font-semibold text-zinc-300 block">
                        Your Star Rating *
                      </label>
                      <div className="flex items-center gap-2">
                        {[1, 2, 3, 4, 5].map((star) => {
                          const active = star <= (hoverRating || reviewRating);
                          return (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setReviewRating(star)}
                              onMouseEnter={() => setHoverRating(star)}
                              onMouseLeave={() => setHoverRating(0)}
                              className="p-1 transition-transform hover:scale-110"
                              aria-label={`Rate ${star} stars`}
                            >
                              <Star
                                className={`w-6 h-6 ${
                                  active ? 'text-gold-400 fill-gold-400' : 'text-zinc-600'
                                }`}
                              />
                            </button>
                          );
                        })}
                        <span className="ml-2 text-gold-400 font-bold font-mono">
                          {reviewRating} / 5
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="font-semibold text-zinc-300 block mb-1">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={reviewAuthor}
                          onChange={(e) => setReviewAuthor(e.target.value)}
                          placeholder="e.g. Aarav Sharma"
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-base sm:text-xs text-white focus:outline-none focus:border-gold-400"
                        />
                      </div>

                      <div>
                        <label className="font-semibold text-zinc-300 block mb-1">
                          City (Optional)
                        </label>
                        <input
                          type="text"
                          value={reviewCity}
                          onChange={(e) => setReviewCity(e.target.value)}
                          placeholder="e.g. Nagpur, Mumbai"
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-base sm:text-xs text-white focus:outline-none focus:border-gold-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="font-semibold text-zinc-300 block mb-1">
                        Your Review *
                      </label>
                      <textarea
                        required
                        rows={3}
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="Share feedback on quality, fit, delivery, or packaging..."
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-base sm:text-xs text-white resize-none focus:outline-none focus:border-gold-400"
                      />
                    </div>

                    <div className="flex justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setShowReviewForm(false)}
                        className="px-4 py-2 rounded-xl border border-zinc-700 text-zinc-300 font-semibold"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={reviewSubmitting}
                        className="px-5 py-2 rounded-xl bg-gold-400 hover:bg-gold-300 text-black font-bold uppercase tracking-wider flex items-center gap-1.5 disabled:opacity-50"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{reviewSubmitting ? 'Submitting...' : 'Submit Rating'}</span>
                      </button>
                    </div>
                  </form>
                )}

                {/* Reviews List */}
                {reviews.length > 0 ? (
                  <div className="space-y-4">
                    {reviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="p-4 sm:p-5 rounded-2xl border border-zinc-800 bg-zinc-900/30 space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs sm:text-sm font-bold text-white">
                              {rev.author}
                            </span>
                            {rev.city && (
                              <span className="text-[11px] text-zinc-500">• {rev.city}</span>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            {rev.verifiedPurchase && (
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold">
                                Verified Purchase
                              </span>
                            )}
                            <span className="text-[10px] font-mono text-zinc-500">{rev.date}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-3.5 h-3.5 ${
                                star <= rev.rating
                                  ? 'text-gold-400 fill-gold-400'
                                  : 'text-zinc-700'
                              }`}
                            />
                          ))}
                        </div>

                        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                          {rev.comment}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 rounded-2xl border border-zinc-800/80 bg-zinc-900/20 text-center space-y-3">
                    <p className="text-xs sm:text-sm text-zinc-400">
                      No written reviews yet for this piece. Be the first to rate and review!
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowReviewForm(true)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-800 hover:bg-gold-400 hover:text-black text-white text-xs font-bold transition-colors"
                    >
                      <Star className="w-3.5 h-3.5" />
                      <span>Write the First Review</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-24 border-t border-zinc-800 pt-16">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold">
                  Curated Pairings
                </p>
                <h3 className="font-display font-black text-2xl text-white tracking-tight mt-1">
                  YOU MAY ALSO APPRECIATE
                </h3>
              </div>
              <Link
                href="/shop"
                className="text-xs font-bold uppercase tracking-wider text-zinc-400 hover:text-gold-400 transition-colors"
              >
                View Collection &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
