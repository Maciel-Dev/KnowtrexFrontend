export interface Product {
  id: string;
  name: string;
  price: number;
  original_price?: number;
  image_url?: string;
  description?: string;
  best_seller: boolean;
  rating?: number;
  reviews_count?: number;
  url?: string;
  category?: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
}

export interface ProductFilters {
  name: string;
  best_seller: boolean | null;
  min_rating: number | null;
}
