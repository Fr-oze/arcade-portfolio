"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface StarRatingProps {
  rating: number;
  max?: number;
}

function PixelStar({ filled, index, inView }: { filled: boolean; index: number; inView: boolean }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0 }}
      animate={
        inView
          ? { opacity: 1, scale: 1 }
          : { opacity: 0, scale: 0 }
      }
      transition={{
        duration: 0.3,
        delay: index * 0.15,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="inline-block text-[18px] leading-none"
      style={{
        color: filled ? "var(--accent-primary)" : "var(--text-dim)",
        imageRendering: "pixelated",
      }}
    >
      ★
    </motion.span>
  );
}

export default function StarRating({ rating, max = 5 }: StarRatingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="flex items-center gap-3">
      <div className="flex gap-1">
        {Array.from({ length: max }).map((_, i) => (
          <PixelStar key={i} filled={i < rating} index={i} inView={inView} />
        ))}
      </div>
      <span
        className="font-body uppercase tracking-[2px]"
        style={{
          fontSize: "var(--text-caption)",
          color: "var(--text-dim)",
        }}
      >
        COMPLEXITÉ : {rating}/{max}
      </span>
    </div>
  );
}
