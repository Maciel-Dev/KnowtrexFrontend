"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Filter, Star } from "lucide-react";
import { useState } from "react";
import type { ProductFilters } from "@/types/product";

interface MobileFilterSheetProps {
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

export function MobileFilterSheet({
  filters,
  onFilterChange,
}: MobileFilterSheetProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 rounded-lg border border-border bg-input px-4 py-2.5 text-sm font-medium text-foreground lg:hidden"
      >
        <Filter className="h-4 w-4" />
        Filters
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 z-50 w-80 max-w-[85vw] bg-card border-r border-border p-6 lg:hidden"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-foreground">
                  Filters
                </h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg p-2 text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
                  aria-label="Close filters"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-1">
                <h3 className="text-sm font-medium text-muted-foreground mb-3">
                  Product Type
                </h3>
                {filterOptions.map((option) => {
                  const isActive = filters.best_seller === option.value;
                  return (
                    <button
                      key={option.label}
                      onClick={() => {
                        onFilterChange({ ...filters, best_seller: option.value });
                        setIsOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-md text-sm transition-colors ${
                        isActive
                          ? "bg-accent text-accent-foreground font-medium"
                          : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-1 mt-6">
                <h3 className="text-sm font-medium text-muted-foreground mb-3">
                  Rating
                </h3>
                {ratingOptions.map((option) => {
                  const isActive = filters.min_rating === option.value;
                  return (
                    <button
                      key={option.label}
                      onClick={() => {
                        onFilterChange({ ...filters, min_rating: option.value });
                        setIsOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-md text-sm transition-colors flex items-center gap-2 ${
                        isActive
                          ? "bg-accent text-accent-foreground font-medium"
                          : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                      }`}
                    >
                      {option.value && <Star className="h-3.5 w-3.5 fill-yellow-500 text-yellow-500" />}
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
