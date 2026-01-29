"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import type { ProductFilters } from "@/types/product";

interface FilterSidebarProps {
  filters: ProductFilters;
  onFilterChange: (filters: ProductFilters) => void;
}

const filterOptions = [
  { label: "All Products", value: null },
  { label: "Best Sellers", value: true },
  { label: "Regular Products", value: false },
];

const ratingOptions = [
  { label: "All Ratings", value: null },
  { label: "4 stars & up", value: 4 },
  { label: "4.5 stars & up", value: 4.5 },
  { label: "4.7 stars & up", value: 4.7 },
];

export function FilterSidebar({ filters, onFilterChange }: FilterSidebarProps) {
  return (
    <motion.aside
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full lg:w-64 shrink-0"
    >
      <div className="sticky top-6">
        <h2 className="text-sm font-semibold text-foreground mb-4">
          Filter Products
        </h2>

        <div className="space-y-1">
          <h3 className="text-xs font-medium text-muted-foreground mb-2 px-3">
            Product Type
          </h3>
          {filterOptions.map((option) => {
            const isActive = filters.best_seller === option.value;
            return (
              <motion.button
                key={option.label}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  onFilterChange({ ...filters, best_seller: option.value })
                }
                className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                  isActive
                    ? "bg-accent text-accent-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                }`}
              >
                {option.label}
              </motion.button>
            );
          })}
        </div>

        <div className="space-y-1 mt-6">
          <h3 className="text-xs font-medium text-muted-foreground mb-2 px-3">
            Rating
          </h3>
          {ratingOptions.map((option) => {
            const isActive = filters.min_rating === option.value;
            return (
              <motion.button
                key={option.label}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  onFilterChange({ ...filters, min_rating: option.value })
                }
                className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors flex items-center gap-2 ${
                  isActive
                    ? "bg-accent text-accent-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                }`}
              >
                {option.value && <Star className="h-3.5 w-3.5 fill-yellow-500 text-yellow-500" />}
                {option.label}
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.aside>
  );
}
