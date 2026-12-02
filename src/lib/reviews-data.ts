import { Review } from './types';
import { getProductsData, saveLocalProducts } from './products-data';

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    author: 'Rohit Malhotra',
    city: 'Mumbai',
    rating: 5,
    comment: 'Exceeded expectations in terms of fabric weight and silhouette. The packaging is pure luxury.',
    date: '2026-11-12',
    verifiedPurchase: true,
    isApproved: true,
    source: 'customer',
  },
  {
    id: 'rev-2',
    productId: 'prod-1',
    author: 'Shreya Roy',
    city: 'Mumbai',
    rating: 5,
    comment: 'Placed order with UPI QR and verified quickly. Received delivery in Mumbai within 48 hours!',
    date: '2026-11-18',
    verifiedPurchase: true,
    isApproved: true,
    source: 'customer',
  },
  {
    id: 'rev-3',
    productId: 'prod-2',
    author: 'Aarav Deshmukh',
    city: 'Nagpur',
    rating: 5,
    comment: 'Sapphire glass clarity and the skeleton rotor movement look incredible in person. Worth every rupee.',
    date: '2026-11-20',
    verifiedPurchase: true,
    isApproved: true,
    source: 'customer',
  },
  {
    id: 'rev-4',
    productId: 'prod-3',
    author: 'Kabir Verma',
    city: 'Bengaluru',
    rating: 5,
    comment: 'Super comfortable memory foam insole and thick leather build. Fits true to UK sizing.',
    date: '2026-11-22',
    verifiedPurchase: true,
    isApproved: true,
    source: 'customer',
  },
  {
    id: 'rev-5',
    productId: 'prod-6',
    author: 'Rohan Joshi',
    city: 'Pune',
    rating: 5,
    comment: 'ANC blocks office noise completely and battery easily lasts a whole week.',
    date: '2026-11-25',
    verifiedPurchase: true,
    isApproved: true,
    source: 'customer',
  },
];

const REVIEWS_STORAGE_KEY = 'flexo_reviews_v1';

export function getReviewsData(): Review[] {
  if (typeof window === 'undefined') {
    return INITIAL_REVIEWS;
  }
  try {
    const stored = localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed reading reviews from localStorage', e);
  }
  return INITIAL_REVIEWS;
}

export function saveLocalReviews(reviews: Review[], syncServer = true): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    window.dispatchEvent(new Event('reviews-updated'));

    if (syncServer) {
      fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reviews }),
      }).catch((err) => console.warn('Server sync error for reviews:', err));
    }
  }
}

/**
 * Submit a single new review (used by customers on product pages or admin),
 * updates local reviews & recalculates that product's rating + reviewCount, and syncs to server.
 */
export async function submitCustomerReview(reviewInput: {
  productId: string;
  author: string;
  city?: string;
  rating: number;
  comment: string;
  verifiedPurchase?: boolean;
  isApproved?: boolean;
  source?: 'customer' | 'admin';
}): Promise<Review> {
  const newReview: Review = {
    id: `rev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    productId: reviewInput.productId,
    author: reviewInput.author.trim(),
    city: reviewInput.city?.trim() || undefined,
    rating: Math.max(1, Math.min(5, Math.round(reviewInput.rating))),
    comment: reviewInput.comment.trim(),
    date: new Date().toISOString().split('T')[0],
    verifiedPurchase: reviewInput.verifiedPurchase ?? false,
    isApproved: reviewInput.isApproved ?? true,
    source: reviewInput.source || 'customer',
  };

  const currentReviews = getReviewsData();
  const updatedReviews = [newReview, ...currentReviews];

  if (typeof window !== 'undefined') {
    localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(updatedReviews));
    syncProductRatingFromReviews(reviewInput.productId, updatedReviews, false);
    window.dispatchEvent(new Event('reviews-updated'));

    try {
      await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ newReview }),
      });
    } catch (err) {
      console.warn('Could not sync new review to server:', err);
    }
  }

  return newReview;
}

/**
 * Recalculate a product's rating & reviewCount when reviews are added/edited/deleted
 */
export function syncProductRatingFromReviews(
  productId: string,
  allReviews: Review[],
  syncProductsToServer = true
): void {
  if (typeof window === 'undefined') return;
  const approvedForProduct = allReviews.filter(
    (r) => r.productId === productId && r.isApproved !== false
  );
  if (approvedForProduct.length === 0) return;

  const avg =
    approvedForProduct.reduce((sum, r) => sum + Number(r.rating || 5), 0) /
    approvedForProduct.length;
  const roundedAvg = Math.round(avg * 10) / 10;

  const products = getProductsData();
  const updatedProducts = products.map((p) => {
    if (p.id === productId) {
      return {
        ...p,
        rating: roundedAvg,
        reviewCount: approvedForProduct.length,
      };
    }
    return p;
  });

  if (syncProductsToServer) {
    saveLocalProducts(updatedProducts);
  } else {
    localStorage.setItem('flexo_products_v2', JSON.stringify(updatedProducts));
    window.dispatchEvent(new Event('products-updated'));
  }
}
