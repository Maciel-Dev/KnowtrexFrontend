"use client";

import { motion } from "framer-motion";
import { Star, ExternalLink, TrendingUp } from "lucide-react";
import type { Product } from "@/types/product";
import Image from "next/image";

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  const discount = product.original_price
    ? Math.round(
        ((product.original_price - product.price) / product.original_price) *
          100
      )
    : null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-ring/50"
    >
      {product.best_seller && (
        <div className="absolute top-3 left-3 z-10 flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground">
          <TrendingUp className="h-3 w-3" />
          Best Seller
        </div>
      )}

      {discount && discount > 0 && (
        <div className="absolute top-3 right-3 z-10 rounded-full bg-destructive px-2.5 py-1 text-xs font-medium text-destructive-foreground">
          -{discount}%
        </div>
      )}

      <div className="relative aspect-square overflow-hidden bg-secondary">
        {product.image_url ? (
          <Image
            src={product.image_url || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-contain scale-75 transition-transform duration-300 group-hover:scale-[0.8]"
            sizes="(max-width: 640px) 75vw, (max-width: 1024px) 37vw, 25vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            <span className="text-4xl font-bold opacity-20">
              {product.name.charAt(0)}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="font-semibold text-card-foreground line-clamp-2 text-sm leading-tight">
            {product.name}
          </h3>
          {product.url && (
            <a
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 text-muted-foreground hover:text-foreground transition-colors"
              aria-label={`View ${product.name} on external site`}
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>

        {product.description && (
          <p className="mb-3 text-xs text-muted-foreground line-clamp-2">
            {product.description}
          </p>
        )}

        {product.rating !== undefined && (
          <div className="mb-3 flex items-center gap-1.5">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={`star-${product.id}-${i}`}
                  className={`h-3.5 w-3.5 ${
                    i < Math.floor(product.rating ?? 0)
                      ? "fill-yellow-500 text-yellow-500"
                      : "text-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs font-medium text-foreground">
              {product.rating.toFixed(1)}
            </span>
            {product.reviews_count !== undefined && (
              <span className="text-xs text-muted-foreground">
                ({product.reviews_count.toLocaleString()})
              </span>
            )}
          </div>
        )}

        <div className="mt-auto flex items-baseline gap-2">
          <span className="text-lg font-bold text-foreground">
            R$ {product.price.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
          </span>
          {product.original_price && product.original_price > product.price && (
            <span className="text-sm text-muted-foreground line-through">
              R$ {product.original_price.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
            </span>
          )}
        </div>

        {product.category && (
          <span className="mt-2 inline-block w-fit rounded-md bg-secondary px-2 py-0.5 text-xs text-muted-foreground">
            {product.category}
          </span>
        )}
      </div>
    </motion.article>
  );
}
