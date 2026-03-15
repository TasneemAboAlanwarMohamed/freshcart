// Shipping Address type
export interface ShippingAddress {
  details: string;
  phone: string;
  city: string;
}

// User type
export interface OrderUser {
  _id: string;
  name: string;
  email: string;
  phone: string;
}

// Subcategory type
export interface Subcategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
}

// Category type
export interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

// Brand type
export interface Brand {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

// Product type within order
export interface OrderProduct {
  subcategory: Subcategory[];
  ratingsQuantity: number;
  _id: string;
  title: string;
  imageCover: string;
  category: Category;
  brand: Brand;
  ratingsAverage: number;
  id: string;
}

// Cart Item type
export interface CartItem {
  count: number;
  product: OrderProduct;
  price: number;
  _id: string;
}

// Order type
export interface Order {
  shippingAddress: ShippingAddress;
  taxPrice: number;
  shippingPrice: number;
  totalOrderPrice: number;
  paymentMethodType: 'cash' | 'card';
  isPaid: boolean;
  isDelivered: boolean;
  _id: string;
  user: OrderUser;
  cartItems: CartItem[];
  createdAt: string;
  updatedAt: string;
  paidAt?: string;
  id: number;
  __v: number;
}

// Orders API response
export interface OrdersResponse extends Array<Order> {}

