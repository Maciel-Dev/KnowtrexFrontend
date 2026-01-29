"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Package, Loader2, AlertCircle, RefreshCw } from "lucide-react";
import { ProductCard } from "./product-card";
import type { Product } from "@/types/product";

interface ProductGridProps {
  products: Product[];
  isLoading: boolean;
  isError: Error | undefined;
  onRefresh: () => void;
}

export function ProductGrid({
  products,
  isLoading,
  isError,
  onRefresh,
}: ProductGridProps) {
  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-20"
      >
        <Loader2 className="h-10 w-10 animate-spin text-muted-foreground" />
        <p className="mt-4 text-sm text-muted-foreground">
          Loading products...
        </p>
      </motion.div>
    );
  }

  if (isError) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-20"
      >
        <AlertCircle className="h-10 w-10 text-destructive" />
        <p className="mt-4 text-sm text-muted-foreground">
          Failed to load products. Make sure your API is running.
        </p>
        <p className="mt-1 text-xs text-muted-foreground/70">
          Expected endpoint: http://localhost:8000/list_products
        </p>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onRefresh}
          className="mt-4 flex items-center gap-2 rounded-lg bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground hover:bg-accent transition-colors"
        >
          <RefreshCw className="h-4 w-4" />
          Try Again
        </motion.button>
      </motion.div>
    );
  }

  if (products.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-20"
      >
        <Package className="h-10 w-10 text-muted-foreground" />
        <p className="mt-4 text-sm text-muted-foreground">
          No products found matching your criteria.
        </p>
        <p className="mt-1 text-xs text-muted-foreground/70">
          Try adjusting your search or filters.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
    >
      <AnimatePresence mode="popLayout">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
