"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { RefreshCw } from "lucide-react";
import { useDebounce } from "@/hooks/use-debounce";
import { useProducts } from "@/hooks/use-products";
import { Header } from "./header";
import { SearchInput } from "./search-input";
import { FilterSidebar } from "./filter-sidebar";
import { MobileFilterSheet } from "./mobile-filter-sheet";
import { ProductGrid } from "./product-grid";
import type { ProductFilters } from "@/types/product";

export function ProductsPage() {
  const [searchValue, setSearchValue] = useState("");
  const [filters, setFilters] = useState<ProductFilters>({
    name: "",
    best_seller: null,
    min_rating: null,
  });

  const debouncedSearch = useDebounce(searchValue, 300);

  const activeFilters = useMemo(
    () => ({
      ...filters,
      name: debouncedSearch,
    }),
    [filters, debouncedSearch]
  );

  const { products, isLoading, isError, refresh } = useProducts(activeFilters);

  const handleFilterChange = (newFilters: ProductFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center"
        >
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Find Your Product
          </h1>
          <p className="mt-3 text-muted-foreground max-w-2xl mx-auto text-pretty">
            Search and discover products from our web scraping database. Filter
            by name or browse best sellers.
          </p>
        </motion.div>

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex-1">
            <SearchInput
              value={searchValue}
              onChange={setSearchValue}
              placeholder="Search products by name..."
            />
          </div>
          <div className="flex items-center gap-3">
            <MobileFilterSheet
              filters={filters}
              onFilterChange={handleFilterChange}
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => refresh()}
              className="flex items-center gap-2 rounded-lg border border-border bg-input px-4 py-2.5 text-sm font-medium text-foreground hover:bg-accent transition-colors"
              aria-label="Refresh products"
            >
              <RefreshCw className="h-4 w-4" />
              <span className="hidden sm:inline">Refresh</span>
            </motion.button>
          </div>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          <div className="hidden lg:block">
            <FilterSidebar filters={filters} onFilterChange={handleFilterChange} />
          </div>

          <div className="flex-1 min-w-0">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {isLoading
                  ? "Loading..."
                  : `${products.length} product${products.length !== 1 ? "s" : ""} found`}
              </p>
            </div>

            <ProductGrid
              products={products}
              isLoading={isLoading}
              isError={isError}
              onRefresh={refresh}
            />
          </div>
        </div>
      </main>

      <footer className="border-t border-border py-6 mt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-muted-foreground">
            Knowtrex Product Search - Data sourced from web scraping
          </p>
        </div>
      </footer>
    </div>
  );
}
