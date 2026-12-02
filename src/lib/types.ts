export type CategorySlug = string;

export interface Subcategory {
  id: string;
  name: string;
  slug: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  subcategories?: Subcategory[];
  itemCount?: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  subcategory?: string;
  price: number;
  discountPrice?: number;
  images: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  stock: number;
  isFeatured: boolean;
  isActive: boolean;
  rating: number;
  reviewCount: number;
  highlights?: string[];
  specs?: Record<string, string>;
  createdAt?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
export type PaymentMethod = 'cod' | 'upi';
export type PaymentStatus = 'pending_verification' | 'verified' | 'failed' | 'cod';

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  size: string;
  color: string;
  image: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  pincode: string;
  city: string;
  state: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  upiUtr?: string;
  status: OrderStatus;
  createdAt: string;
  trackingNumber?: string;
  notes?: string;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  city?: string;
  rating: number;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
  isApproved?: boolean;
  source?: 'customer' | 'admin';
}

export interface SiteSettings {
  brandName: string;
  tagline: string;
  whatsappNumber: string;
  whatsappGroupLink: string;
  whatsappQrCodeUrl: string;
  upiId: string;
  upiName: string;
  announcementText: string;
  announcementCoupon: string;
  freeShippingThreshold: number;
}
