"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/utils";

export default function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/api/products?featured=true&limit=4")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setProducts(data.data);
      })
      .catch(console.error);
  }, []);

  if (products.length === 0) return null;

  return (
    <section className="max-w-[1400px] mx-auto px-6 lg:px-10 py-24 lg:py-40">
      {/* ── Section Header ── */}
      <ScrollReveal>
        <div className="flex items-end justify-between mb-16">
          <div>
            <p className="text-label text-muted mb-3">Curated Selection</p>
            <h2 className="text-display-md text-accent">Featured Pieces</h2>
          </div>
          <Link
            href="/shop"
            className="hidden sm:block text-label text-muted hover:text-accent line-hover transition-colors duration-500"
          >
            View All
          </Link>
        </div>
      </ScrollReveal>

      {/* ── Product Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {products.map((product, index) => (
          <ScrollReveal
            key={product._id}
            delay={index * 0.12}
            direction="up"
          >
            <Link href={`/product/${product.slug}`} className="group block">
              {/* ── Image ── */}
              <div className="relative aspect-[3/4] bg-elevated overflow-hidden mb-4">
                <Image
                  src={product.images[0]?.url || "/images/products/placeholder.jpg"}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* ── Hover overlay ── */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-700" />
              </div>

              {/* ── Info ── */}
              <div className="space-y-1.5">
                <h3 className="text-body-md font-medium text-accent group-hover:text-white/70 transition-colors duration-500">
                  {product.name}
                </h3>
                <p className="text-body-sm text-muted">
                  {formatPrice(product.price)}
                </p>
              </div>
            </Link>
          </ScrollReveal>
        ))}
      </div>

      {/* ── Mobile View All ── */}
      <div className="mt-12 text-center sm:hidden">
        <Link
          href="/shop"
          className="inline-block text-label text-muted hover:text-accent line-hover transition-colors"
        >
          View All Products
        </Link>
      </div>
    </section>
  );
}