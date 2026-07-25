export interface PriceTier {
  minQty: number;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  sku: string;
  priceTiers: PriceTier[]; // Wholesale quantity-based price tiers
  image: string;
  images: string[];        // Multi-angle images for 360 degree view
  moq: number;            // Minimum Order Quantity
  stock: number;
  specifications: Record<string, string>; // material, dimensions, weight, packaging, etc.
  brand: string;
  material: string;
  rating: number;
  dimensions: string;
  weight: string;
  packagingDetails: string;
  featured?: boolean;
  trending?: boolean;
}

export interface EnquiryItem {
  productId: string;
  name: string;
  sku: string;
  qty: number;
  price: number;
  image: string;
}

export interface Enquiry {
  id: string;
  customerName: string;
  companyName: string;
  gstin: string;
  email: string;
  phone: string;
  items: EnquiryItem[];
  requirements: string; // Customer comments/notes
  timeline: string;
  shippingCity: string;
  shippingState: string;
  status: 'pending' | 'processing' | 'shipped' | 'cancelled';
  createdAt: string;
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: string;
  author: string;
  readTime: string;
  date: string;
  image: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'enquiry' | 'system';
  read: boolean;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  action: string;
  user: string;
  timestamp: string;
  details: string;
}
