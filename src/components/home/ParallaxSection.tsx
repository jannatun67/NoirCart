"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function ParallaxSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const textY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden py-24"
    >
      {/* ── Left: Large Image ── */}
      <motion.div
        style={{ y: imageY }}
        className="absolute right-0 top-0 w-[55%] h-full hidden lg:block"
      >
        <div className="relative w-full h-full">
          <Image
            src="https://picsum.photos/seed/tonda-parallax/1200/1600.jpg"
            alt="Editorial"
            fill
            className="object-cover"
            quality={80}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-base via-base/40 to-transparent" />
        </div>
      </motion.div>

      {/* ── Right: Text Content ── */}
      <motion.div
        style={{ y: textY }}
        className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10 w-full lg:w-[50%]"
      >
        <ScrollReveal>
          <p className="text-label text-muted mb-6 tracking-[0.2em]">
            Philosophy
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2 className="text-display-lg text-accent mb-8">
            Designed to
            <br />
            disappear into
            <br />
            your life.
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-body-lg text-muted max-w-lg leading-relaxed">
            We believe the best design is the kind you don&apos;t notice. Every
            stitch, every seam, every silhouette is considered with one goal:
            to create pieces that feel inevitable.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="mt-12 flex gap-16">
            <div>
              <p className="text-display-sm text-accent">100%</p>
              <p className="text-label text-muted mt-1">Organic Cotton</p>
            </div>
            <div>
              <p className="text-display-sm text-accent">Zero</p>
              <p className="text-label text-muted mt-1">Waste Design</p>
            </div>
            <div>
              <p className="text-display-sm text-accent">3yr</p>
              <p className="text-label text-muted mt-1">Guarantee</p>
            </div>
          </div>
        </ScrollReveal>
      </motion.div>
    </section>
  );
}