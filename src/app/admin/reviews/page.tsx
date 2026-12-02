'use client';

import React, { useState, useEffect } from 'react';
import {
  Star,
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  Check,
  X,
  ShieldCheck,
  MessageSquareText,
} from 'lucide-react';
import { getReviewsData, saveLocalReviews, syncProductRatingFromReviews } from '@/lib/reviews-data';
import { getProductsData } from '@/lib/products-data';
import { Review, Product } from '@/lib/types';

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [selectedProductFilter, setSelectedProductFilter] = useState('all');
  const [selectedStarFilter, setSelectedStarFilter] = useState('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingReview, setEditingReview] = useState<Review | null>(null);
  const [formData, setFormData] = useState({
    productId: '',
    author: '',
    city: '',
    rating: 5,
    comment: '',
    date: '',
    verifiedPurchase: true,
    isApproved: true,
  });

  useEffect(() => {
    const loadAll = () => {
      setReviews(getReviewsData());
      setProducts(getProductsData());
    };
    loadAll();

    window.addEventListener('reviews-updated', loadAll);
    window.addEventListener('products-updated', loadAll);
    return () => {
      window.removeEventListener('reviews-updated', loadAll);
      window.removeEventListener('products-updated', loadAll);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const persistReviews = (updated: Review[], affectedProductId?: string, msg = 'Reviews updated.') => {
    setReviews(updated);
    saveLocalReviews(updated);
    if (affectedProductId) {
      syncProductRatingFromReviews(affectedProductId, updated);
    }
    showToast(msg);
  };

  const getProductById = (id: string) => products.find((p) => p.id === id);

  const filtered = reviews.filter((rev) => {
    if (selectedProductFilter !== 'all' && rev.productId !== selectedProductFilter) return false;
    if (selectedStarFilter !== 'all' && Math.round(rev.rating) !== Number(selectedStarFilter)) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const prodName = getProductById(rev.productId)?.name.toLowerCase() || '';
      return (
        rev.author.toLowerCase().includes(q) ||
        rev.comment.toLowerCase().includes(q) ||
        (rev.city && rev.city.toLowerCase().includes(q)) ||
        prodName.includes(q)
      );
    }
    return true;
  });

  const approvedReviews = reviews.filter((r) => r.isApproved !== false);
  const averageRating =
    approvedReviews.length > 0
      ? (
          approvedReviews.reduce((sum, r) => sum + Number(r.rating || 5), 0) /
          approvedReviews.length
        ).toFixed(1)
      : '5.0';
  const hiddenCount = reviews.filter((r) => r.isApproved === false).length;

  const handleOpenAdd = () => {
    setEditingReview(null);
    setFormData({
      productId: products[0]?.id || '',
      author: '',
      city: '',
      rating: 5,
      comment: '',
      date: new Date().toISOString().split('T')[0],
      verifiedPurchase: true,
      isApproved: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (rev: Review) => {
    setEditingReview(rev);
    setFormData({
      productId: rev.productId,
      author: rev.author,
      city: rev.city || '',
      rating: rev.rating,
      comment: rev.comment,
      date: rev.date || new Date().toISOString().split('T')[0],
      verifiedPurchase: rev.verifiedPurchase,
      isApproved: rev.isApproved !== false,
    });
    setIsModalOpen(true);
  };

  const handleToggleVisibility = (rev: Review) => {
    const nextApproved = rev.isApproved === false;
    const updated = reviews.map((r) =>
      r.id === rev.id ? { ...r, isApproved: nextApproved } : r
    );
    persistReviews(
      updated,
      rev.productId,
      nextApproved ? 'Review is now visible on website.' : 'Review hidden from website.'
    );
  };

  const handleDelete = (rev: Review) => {
    if (confirm(`Delete review by "${rev.author}"?`)) {
      const updated = reviews.filter((r) => r.id !== rev.id);
      persistReviews(updated, rev.productId, `Deleted review by "${rev.author}".`);
    }
  };

  const handleSaveModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.productId) {
      alert('Please select a product.');
      return;
    }

    if (editingReview) {
      const updated = reviews.map((r) =>
        r.id === editingReview.id
          ? {
              ...r,
              productId: formData.productId,
              author: formData.author.trim(),
              city: formData.city.trim() || undefined,
              rating: Number(formData.rating),
              comment: formData.comment.trim(),
              date: formData.date || r.date,
              verifiedPurchase: formData.verifiedPurchase,
              isApproved: formData.isApproved,
            }
          : r
      );
      persistReviews(updated, formData.productId, 'Updated rating & review. Live on website.');
      if (editingReview.productId !== formData.productId) {
        syncProductRatingFromReviews(editingReview.productId, updated);
      }
    } else {
      const newRev: Review = {
        id: `rev-${Date.now()}`,
        productId: formData.productId,
        author: formData.author.trim(),
        city: formData.city.trim() || undefined,
        rating: Number(formData.rating),
        comment: formData.comment.trim(),
        date: formData.date || new Date().toISOString().split('T')[0],
        verifiedPurchase: formData.verifiedPurchase,
        isApproved: formData.isApproved,
        source: 'admin',
      };
      persistReviews([newRev, ...reviews], formData.productId, 'Added new rating & review. Live on website.');
    }

    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-zinc-800 gap-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-gold-400 font-bold">
            Feedback &amp; Social Proof
          </span>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
            CUSTOMER RATINGS &amp; REVIEWS
          </h1>
          <p className="text-xs text-zinc-400 mt-0.5">
            View customer feedback, add new ratings &amp; reviews, or edit existing star ratings anytime.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 rounded-xl bg-gold-400 hover:bg-gold-300 text-black font-bold text-xs uppercase tracking-wider transition-colors flex items-center gap-2 shadow-lg self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Rating / Review</span>
        </button>
      </div>

      {/* Toast */}
      {toastMessage && (
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-semibold">
          <Check className="w-4 h-4 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 3 Quick Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-1">
          <span className="text-xs text-zinc-400 flex items-center gap-1.5">
            <MessageSquareText className="w-4 h-4 text-gold-400" />
            Total Reviews
          </span>
          <div className="font-mono font-black text-2xl text-white">{reviews.length}</div>
          <span className="text-[11px] text-zinc-500">{approvedReviews.length} visible on store</span>
        </div>

        <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-1">
          <span className="text-xs text-zinc-400 flex items-center gap-1.5">
            <Star className="w-4 h-4 text-gold-400 fill-gold-400" />
            Average Store Rating
          </span>
          <div className="font-mono font-black text-2xl text-gold-400">{averageRating} / 5.0</div>
          <span className="text-[11px] text-emerald-400">Live calculated across products</span>
        </div>

        <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-1">
          <span className="text-xs text-zinc-400 flex items-center gap-1.5">
            <EyeOff className="w-4 h-4 text-zinc-400" />
            Hidden / Pending
          </span>
          <div className="font-mono font-black text-2xl text-white">{hiddenCount}</div>
          <span className="text-[11px] text-zinc-500">Toggle visibility anytime</span>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customer, review text, or product..."
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-gold-400"
          />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <select
            value={selectedProductFilter}
            onChange={(e) => setSelectedProductFilter(e.target.value)}
            className="flex-1 sm:w-52 bg-zinc-950 border border-zinc-800 text-white text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-gold-400"
          >
            <option value="all">All Products</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          <select
            value={selectedStarFilter}
            onChange={(e) => setSelectedStarFilter(e.target.value)}
            className="bg-zinc-950 border border-zinc-800 text-white text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-gold-400"
          >
            <option value="all">All Stars</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
        </div>
      </div>

      {/* Reviews Cards List */}
      <div className="space-y-3">
        {filtered.length > 0 ? (
          filtered.map((rev) => {
            const prod = getProductById(rev.productId);
            const isVisible = rev.isApproved !== false;
            return (
              <div
                key={rev.id}
                className={`p-4 sm:p-5 rounded-2xl border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isVisible
                    ? 'bg-zinc-900/60 border-zinc-800'
                    : 'bg-zinc-950/60 border-zinc-800/50 opacity-70'
                }`}
              >
                <div className="flex items-start gap-3.5 min-w-0 flex-1">
                  {prod?.images?.[0] && (
                    <img
                      src={prod.images[0]}
                      alt={prod.name}
                      className="w-12 h-14 object-cover rounded-xl border border-zinc-800 shrink-0"
                    />
                  )}
                  <div className="min-w-0 space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-sm text-white">{rev.author}</span>
                      {rev.city && <span className="text-[11px] text-zinc-500">({rev.city})</span>}
                      {rev.verifiedPurchase && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-semibold text-emerald-400">
                          <ShieldCheck className="w-3 h-3" />
                          Verified
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded bg-zinc-800 text-[10px] font-mono text-zinc-400">
                        {rev.source === 'admin' ? 'Admin Added' : 'Customer'}
                      </span>
                      <span className="text-[11px] font-mono text-zinc-500">{rev.date}</span>
                    </div>

                    <div className="flex items-center gap-2">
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
                      <span className="text-xs font-semibold text-gold-400 truncate">
                        • {prod?.name || 'Product'}
                      </span>
                    </div>

                    <p className="text-xs text-zinc-300 leading-relaxed">{rev.comment}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  <button
                    onClick={() => handleToggleVisibility(rev)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-semibold border transition-colors ${
                      isVisible
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                        : 'bg-zinc-800 border-zinc-700 text-zinc-400'
                    }`}
                    title={isVisible ? 'Visible on website (click to hide)' : 'Hidden (click to show)'}
                  >
                    {isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    <span>{isVisible ? 'Visible' : 'Hidden'}</span>
                  </button>

                  <button
                    onClick={() => handleOpenEdit(rev)}
                    className="p-2 text-zinc-300 hover:text-white bg-zinc-800/80 hover:bg-zinc-700 rounded-xl transition-colors"
                    title="Edit Rating / Review"
                  >
                    <Edit className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleDelete(rev)}
                    className="p-2 text-zinc-400 hover:text-rose-400 bg-zinc-800/80 hover:bg-zinc-700 rounded-xl transition-colors"
                    title="Delete Review"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="p-12 text-center rounded-2xl bg-zinc-900/40 border border-zinc-800 text-xs text-zinc-400">
            No customer ratings or reviews match your filters.
          </div>
        )}
      </div>

      {/* Add / Edit Review Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl w-full max-w-lg p-6 sm:p-8 space-y-6 shadow-2xl my-8">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <div>
                <h3 className="font-display font-bold text-lg text-white">
                  {editingReview ? 'Edit Customer Rating & Review' : 'Add Customer Rating & Review'}
                </h3>
                <p className="text-[11px] text-zinc-400">
                  Changes sync immediately to the live product page and rating score.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveModal} className="space-y-4 text-xs">
              <div>
                <label className="font-semibold text-zinc-300 block mb-1">Select Product *</label>
                <select
                  required
                  value={formData.productId}
                  onChange={(e) => setFormData({ ...formData, productId: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2.5 text-white focus:outline-none focus:border-gold-400"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Interactive 5-Star Picker */}
              <div>
                <label className="font-semibold text-zinc-300 block mb-1.5">Star Rating (1–5) *</label>
                <div className="flex items-center gap-2 p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setFormData({ ...formData, rating: star })}
                      className="p-1 hover:scale-110 transition-transform"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= formData.rating
                            ? 'text-gold-400 fill-gold-400'
                            : 'text-zinc-600'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 font-mono font-bold text-gold-400">
                    {formData.rating} / 5 Stars
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold text-zinc-300 block mb-1">Customer Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    placeholder="e.g. Rohan Sharma"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-gold-400"
                  />
                </div>

                <div>
                  <label className="font-semibold text-zinc-300 block mb-1">City (Optional)</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g. Nagpur"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-gold-400"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-zinc-300 block mb-1">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 text-white font-mono focus:outline-none focus:border-gold-400"
                />
              </div>

              <div>
                <label className="font-semibold text-zinc-300 block mb-1">Review Comment *</label>
                <textarea
                  required
                  rows={3}
                  value={formData.comment}
                  onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                  placeholder="Write customer feedback here..."
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 text-white resize-none focus:outline-none focus:border-gold-400"
                />
              </div>

              <div className="flex items-center gap-6 pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.verifiedPurchase}
                    onChange={(e) =>
                      setFormData({ ...formData, verifiedPurchase: e.target.checked })
                    }
                    className="w-4 h-4 rounded accent-gold-400"
                  />
                  <span className="font-medium text-zinc-300">Verified Purchase Badge</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isApproved}
                    onChange={(e) => setFormData({ ...formData, isApproved: e.target.checked })}
                    className="w-4 h-4 rounded accent-gold-400"
                  />
                  <span className="font-medium text-zinc-300">Visible on Website</span>
                </label>
              </div>

              <div className="pt-4 border-t border-zinc-800 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-zinc-700 bg-zinc-900 text-zinc-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gold-400 hover:bg-gold-300 text-black font-bold uppercase tracking-wider transition-colors"
                >
                  Save Rating
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
