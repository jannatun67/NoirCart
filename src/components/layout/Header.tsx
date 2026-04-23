"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X, User } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { useAuthStore } from "@/store/auth-store";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const itemCount = useCartStore((s) => s.getItemCount());
  const toggleCart = useCartStore((s) => s.toggleCart);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isAdmin = useAuthStore((s) => s.isAdmin);
  const clearAuth = useAuthStore((s) => s.clearAuth);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    { href: "/shop?category=outerwear", label: "Outerwear" },
    { href: "/shop?category=essentials", label: "Essentials" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-base/80 backdrop-blur-xl">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* ── Left: Mobile Menu Toggle ── */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-2 text-accent hover:text-white/60 transition-colors"
              aria-label="Open menu"
            >
              <Menu size={20} strokeWidth={1.5} />
            </button>

            {/* ── Center: Logo ── */}
            <Link href="/" className="absolute left-1/2 -translate-x-1/2">
              <span className="text-body-lg font-semibold tracking-[0.2em] uppercase">
                Tonda
              </span>
            </Link>

            {/* ── Right: Actions ── */}
            <div className="flex items-center gap-1">
              {isAuthenticated && isAdmin && (
                <Link
                  href="/admin"
                  className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-label text-muted hover:text-accent transition-colors"
                >
                  <User size={14} strokeWidth={1.5} />
                  Admin
                </Link>
              )}

              {isAuthenticated ? (
                <Link
                  href="/login"
                  className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-label text-muted hover:text-accent transition-colors"
                  onClick={() => {
                    clearAuth();
                  }}
                >
                  <User size={14} strokeWidth={1.5} />
                  Sign Out
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-label text-muted hover:text-accent transition-colors"
                >
                  <User size={14} strokeWidth={1.5} />
                  Sign In
                </Link>
              )}

              <button
                onClick={toggleCart}
                className="relative p-2 text-accent hover:text-white/60 transition-colors"
                aria-label="Open cart"
              >
                <ShoppingBag size={20} strokeWidth={1.5} />
                <AnimatePresence>
                  {itemCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-white text-base text-[10px] font-bold flex items-center justify-center rounded-full"
                      style={{ width: 18, height: 18, fontSize: 10 }}
                    >
                      {itemCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>

          {/* ── Desktop Navigation ── */}
          <nav className="hidden lg:flex items-center justify-center gap-10 pb-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-label text-muted hover:text-accent line-hover transition-colors duration-500"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* ── Bottom Border ── */}
        <div className="h-px bg-white/[0.06]" />
      </header>

      {/* ── Mobile Menu Overlay ── */}
      <AnimatePresence>
        {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} links={navLinks} />}
      </AnimatePresence>
    </>
  );
}