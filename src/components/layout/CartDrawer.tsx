"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";
import Button from "@/components/ui/Button";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function CartDrawer() {
  const { items, isOpen, setCartOpen, removeItem, updateQuantity, getSubtotal } =
    useCartStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* ── Backdrop ── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          />

          {/* ── Drawer ── */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 bottom-0 z-[90] w-full max-w-md bg-base border-l border-subtle flex flex-col"
          >
            {/* ── Header ── */}
            <div className="flex items-center justify-between px-6 h-16 border-b border-subtle">
              <div className="flex items-center gap-2">
                <ShoppingBag size={16} strokeWidth={1.5} />
                <span className="text-label">
                  Cart ({items.length})
                </span>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="p-2 -mr-2 text-accent hover:text-white/60 transition-colors"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            {/* ── Items ── */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag
                    size={48}
                    strokeWidth={1}
                    className="text-faint mb-4"
                  />
                  <p className="text-body-md text-muted mb-6">
                    Your cart is empty
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCartOpen(false)}
                  >
                    <Link href="/shop" className="flex items-center gap-2">
                      Continue Shopping
                      <ArrowRight size={14} strokeWidth={1.5} />
                    </Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map((item, index) => (
                    <ScrollReveal
                      key={item._id}
                      delay={index * 0.05}
                      direction="right"
                      duration={0.4}
                      once={false}
                    >
                      <div className="flex gap-4">
                        {/* ── Image ── */}
                        <div className="relative w-20 h-24 flex-shrink-0 bg-elevated overflow-hidden">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        </div>

                        {/* ── Details ── */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <Link
                                href={`/product/${item.slug}`}
                                className="text-body-md font-medium text-accent hover:text-white/70 transition-colors line-clamp-1"
                                onClick={() => setCartOpen(false)}
                              >
                                {item.name}
                              </Link>
                              <p className="text-body-sm text-muted mt-0.5">
                                {formatPrice(item.price)}
                              </p>
                            </div>
                            <button
                              onClick={() => removeItem(item._id)}
                              className="text-faint hover:text-accent transition-colors p-1 -mr-1"
                              aria-label="Remove item"
                            >
                              <X size={14} strokeWidth={1.5} />
                            </button>
                          </div>

                          {/* ── Quantity Controls ── */}
                          <div className="flex items-center gap-3 mt-3">
                            <button
                              onClick={() =>
                                updateQuantity(item._id, item.quantity - 1)
                              }
                              disabled={item.quantity <= 1}
                              className="w-7 h-7 flex items-center justify-center border border-subtle text-muted hover:text-accent hover:border-accent/30 transition-colors disabled:opacity-30"
                            >
                              <Minus size={12} strokeWidth={1.5} />
                            </button>
                            <span className="text-body-sm font-medium w-6 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item._id, item.quantity + 1)
                              }
                              disabled={item.quantity >= item.stock}
                              className="w-7 h-7 flex items-center justify-center border border-subtle text-muted hover:text-accent hover:border-accent/30 transition-colors disabled:opacity-30"
                            >
                              <Plus size={12} strokeWidth={1.5} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              )}
            </div>

            {/* ── Footer ── */}
            {items.length > 0 && (
              <div className="border-t border-subtle px-6 py-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-label text-muted">Subtotal</span>
                  <span className="text-body-md font-medium">
                    {formatPrice(getSubtotal())}
                  </span>
                </div>
                <p className="text-body-sm text-faint">
                  Shipping and taxes calculated at checkout.
                </p>
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={() => setCartOpen(false)}
                >
                  <Link href="/checkout" className="flex items-center justify-center gap-2">
                    Checkout
                    <ArrowRight size={14} strokeWidth={2} />
                  </Link>
                </Button>
                <button
                  onClick={() => setCartOpen(false)}
                  className="w-full text-center text-body-sm text-muted hover:text-accent transition-colors py-2"
                >
                  <Link href="/cart">View Full Cart</Link>
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}