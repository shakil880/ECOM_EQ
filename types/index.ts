/**
 * Product Interface
 * Prepared for MongoDB integration with standard fields
 */
export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  category: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  featured?: boolean;
  sku?: string;
  tags?: string[];
  createdAt?: string;
  updatedAt?: string;
}

/**
 * Cart Item Interface
 */
export interface CartItem {
  product: Product;
  quantity: number;
}

/**
 * Order Interface
 * For future API integration
 */
export interface Order {
  _id?: string;
  userId: string;
  items: CartItem[];
  total: number;
  shippingAddress: Address;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt?: string;
  updatedAt?: string;
}

/**
 * Address Interface
 */
export interface Address {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

/**
 * API Response Interface
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

/**
 * Category Interface
 */
export interface Category {
  _id: string;
  name: string;
  description?: string;
  slug?: string;
  createdAt?: string;
  updatedAt?: string;
}
