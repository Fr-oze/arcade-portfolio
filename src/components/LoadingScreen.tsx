"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface LoadingScreenProps {
  progress: number;
  isLoaded: boolean;
}

export default function LoadingScreen({ progress, isLoaded }: LoadingScreenProps) {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (isLoaded) {
      const t = setTimeout(() => setDismissed(true), 800);
      return () => clearTimeout(t);
    }
  }, [isLoaded]);

  const displayProgress = Math.min(Math.round(progress), 100);

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center"
          style={{ background: "var(--bg-primary)" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Scanlines on loader too */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `repeating-linear-gradient(
                0deg,
                transparent,
                transparent 3px,
                rgba(0, 0, 0, 0.06) 3px,
                rgba(0, 0, 0, 0.06) 4px
              )`,
            }}
          />

          <div className="relative flex flex-col items-center gap-8">
            {/* Title */}
            <motion.h1
              className="font-display uppercase tracking-[6px] leading-none"
              style={{
                fontSize: "clamp(36px, 8vw, 72px)",
                color: "var(--text-heading)",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              ARCADE
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="font-body uppercase tracking-[4px]"
              style={{
                fontSize: "var(--text-caption)",
                color: "var(--text-muted)",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              MONTEUR VIDÉO
            </motion.p>

            {/* Progress bar */}
            <motion.div
              className="relative overflow-hidden"
              style={{
                width: "clamp(200px, 40vw, 320px)",
                height: "3px",
                background: "var(--bg-elevated)",
                borderRadius: "var(--radius-sm)",
              }}
              initial={{ opacity: 0, scaleX: 0.8 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <motion.div
                className="absolute inset-y-0 left-0"
                style={{
                  background: "var(--accent-primary)",
                  borderRadius: "var(--radius-sm)",
                }}
                initial={{ width: "0%" }}
                animate={{ width: `${displayProgress}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            </motion.div>

            {/* Percentage */}
            <motion.span
              className="font-body tracking-[3px]"
              style={{
                fontSize: "var(--text-micro)",
                color: "var(--text-dim)",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.4 }}
            >
              {isLoaded ? "INSERT COIN" : `LOADING ${displayProgress}%`}
            </motion.span>

            {/* VHS bar decoration */}
            <motion.div
              className="absolute -bottom-12 left-1/2 -translate-x-1/2 overflow-hidden"
              style={{ width: "clamp(200px, 40vw, 320px)", height: "2px" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <div
                className="absolute inset-y-0 left-0"
                style={{ width: "30%", background: "var(--accent-primary)" }}
              />
              <div
                className="absolute inset-y-0"
                style={{
                  left: "32%",
                  width: "10%",
                  background: "var(--accent-secondary)",
                  opacity: 0.5,
                }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
