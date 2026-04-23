"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { X } from "lucide-react";

interface MobileMenuProps {
  onClose: () => void;
  links: { href: string; label: string }[];
}

export default function MobileMenu({ onClose, links }: MobileMenuProps) {
  return (
    <>
      {/* ── Backdrop ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* ── Panel ── */}
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: 0 }}
        exit={{ x: "-100%" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 bottom-0 z-[70] w-[85%] max-w-sm bg-base"
      >
        <div className="flex flex-col h-full">
          {/* ── Header ── */}
          <div className="flex items-center justify-between px-6 h-16 border-b border-subtle">
            <span className="text-body-lg font-semibold tracking-[0.2em] uppercase">
              Menu
            </span>
            <button
              onClick={onClose}
              className="p-2 -mr-2 text-accent hover:text-white/60 transition-colors"
              aria-label="Close menu"
            >
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>

          {/* ── Links ── */}
          <nav className="flex-1 px-6 py-8">
            <ul className="space-y-1">
              {links.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.1 + i * 0.06,
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="block py-4 text-display-sm font-medium text-accent hover:text-white/60 transition-colors border-b border-subtle"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>

          {/* ── Footer ── */}
          <div className="px-6 py-6 border-t border-subtle">
            <Link
              href="/login"
              onClick={onClose}
              className="block w-full text-center py-3.5 border border-accent/30 text-label text-accent hover:bg-white/5 transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </motion.div>
    </>
  );
}