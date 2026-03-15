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

// Product type
export interface Product {
  sold: number;
  images: string[];
  subcategory: Subcategory[];
  ratingsQuantity: number;
  _id: string;
  title: string;
  slug: string;
  description: string;
  quantity: number;
  price: number;
  priceAfterDiscount?: number;
  imageCover: string;
  category: Category;
  brand: Brand;
  ratingsAverage: number;
  createdAt: string;
  updatedAt: string;
  id: string;
}

// Pagination metadata
export interface PaginationMetadata {
  currentPage: number;
  numberOfPages: number;
  limit: number;
  nextPage: number;
}

// Products API response
export interface ProductsResponse {
  results: number;
  metadata: PaginationMetadata;
  data: Product[];
}

export interface singleProductResponse {
  data : Product ;
}