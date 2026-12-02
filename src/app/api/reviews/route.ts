import { NextRequest, NextResponse } from 'next/server';
import { getServerStoreData, saveServerStoreData } from '@/lib/server-store';
import { Review } from '@/lib/types';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function recalculateProductsFromReviews(
  products: ReturnType<typeof getServerStoreData>['products'],
  reviews: Review[],
  targetProductIds?: string[]
) {
  return products.map((product) => {
    if (targetProductIds && !targetProductIds.includes(product.id)) {
      return product;
    }
    const approved = reviews.filter(
      (r) => r.productId === product.id && r.isApproved !== false
    );
    if (approved.length === 0) return product;

    const avg =
      approved.reduce((sum, r) => sum + Number(r.rating || 5), 0) /
      approved.length;
    return {
      ...product,
      rating: Math.round(avg * 10) / 10,
      reviewCount: approved.length,
    };
  });
}

export async function GET() {
  const data = getServerStoreData();
  return NextResponse.json(
    { reviews: data.reviews || [] },
    {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
      },
    }
  );
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const current = getServerStoreData();

    if (body.newReview && typeof body.newReview === 'object') {
      const incoming = body.newReview as Review;
      const updatedReviews = [incoming, ...(current.reviews || [])];
      const updatedProducts = recalculateProductsFromReviews(
        current.products,
        updatedReviews,
        [incoming.productId]
      );
      const saved = saveServerStoreData({
        reviews: updatedReviews,
        products: updatedProducts,
      });
      return NextResponse.json({
        success: true,
        reviews: saved.reviews,
        products: saved.products,
      });
    }

    if (Array.isArray(body.reviews)) {
      const updatedReviews = body.reviews as Review[];
      const touchedIds = Array.from(
        new Set(updatedReviews.map((r) => r.productId))
      );
      const updatedProducts = recalculateProductsFromReviews(
        current.products,
        updatedReviews,
        touchedIds
      );
      const saved = saveServerStoreData({
        reviews: updatedReviews,
        products: updatedProducts,
      });
      return NextResponse.json({
        success: true,
        reviews: saved.reviews,
        products: saved.products,
      });
    }

    return NextResponse.json(
      { error: 'Either reviews array or newReview object is required' },
      { status: 400 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || 'Failed to save reviews' },
      { status: 500 }
    );
  }
}
