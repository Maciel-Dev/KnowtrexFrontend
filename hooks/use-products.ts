"use client";

import useSWR from "swr";
import type { Product, ProductFilters } from "@/types/product";

const API_BASE_URL = "http://localhost:8000";

interface ApiProduct {
  product_name: string;
  product_price: number;
  is_bestseller: boolean;
  rating: number;
  img_url: string;
}

const fetcher = async (url: string): Promise<Product[]> => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }
  const data = await res.json();
  return data.products.map((p: ApiProduct, index: number) => ({
    id: String(index),
    name: p.product_name,
    price: p.product_price,
    best_seller: p.is_bestseller,
    rating: p.rating,
    image_url: p.img_url,
  }));
};

export function useProducts(filters: ProductFilters) {
  const params = new URLSearchParams();
  
  if (filters.name) {
    params.set("name", filters.name);
  }
  
  if (filters.best_seller !== null) {
    params.set("best_seller", String(filters.best_seller));
  }

  if (filters.min_rating !== null) {
    params.set("min_rating", String(filters.min_rating));
  }

  const queryString = params.toString();
  const url = `${API_BASE_URL}/list_products${queryString ? `?${queryString}` : ""}`;

  const { data, error, isLoading, mutate } = useSWR<Product[]>(url, fetcher, {
    revalidateOnFocus: false,
    shouldRetryOnError: false,
  });

  return {
    products: data ?? [],
    isLoading,
    isError: error,
    refresh: mutate,
  };
}
