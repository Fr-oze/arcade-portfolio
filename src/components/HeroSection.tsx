"use client";

import dynamic from "next/dynamic";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
});

interface HeroSectionProps {
  onProgress?: (progress: number) => void;
  onLoaded?: () => void;
}

export default function HeroSection({
  onProgress,
  onLoaded,
}: HeroSectionProps) {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Neon gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 70% 50%, rgba(139, 92, 246, 0.08) 0%, transparent 70%), " +
            "radial-gradient(ellipse 60% 50% at 20% 80%, rgba(255, 45, 123, 0.06) 0%, transparent 60%), " +
            "radial-gradient(ellipse 50% 40% at 80% 20%, rgba(0, 180, 216, 0.05) 0%, transparent 60%), " +
            "#0d0a18",
        }}
      />

      <HeroCanvas onProgress={onProgress} onLoaded={onLoaded} />

      {/* Overlay text */}
      <div className="absolute inset-0 z-10 flex flex-col justify-between pointer-events-none px-8 py-24 md:px-16 md:py-32">
        {/* Top left */}
        <div>
          <h1
            className="font-display uppercase leading-none tracking-[4px]"
            style={{
              fontSize: "clamp(60px, 10vw, 140px)",
              color: "var(--text-heading)",
            }}
          >
            ARCADE
          </h1>
          <p
            className="font-body uppercase tracking-[6px] mt-4"
            style={{
              fontSize: "var(--text-caption)",
              color: "var(--text-muted)",
            }}
          >
            MONTEUR VIDÉO
          </p>
          {/* Accent line */}
          <div
            className="mt-6"
            style={{
              width: "60px",
              height: "2px",
              background:
                "linear-gradient(to right, var(--accent-primary), transparent)",
            }}
          />
        </div>

        {/* Bottom — scroll indicator */}
        <div className="flex flex-col items-center self-center">
          <span
            className="scroll-indicator font-body uppercase tracking-[3px]"
            style={{
              fontSize: "var(--text-micro)",
              color: "var(--text-dim)",
            }}
          >
            SCROLL
          </span>
          <span
            className="scroll-indicator mt-2 text-lg"
            style={{ color: "var(--text-dim)" }}
          >
            ↓
          </span>
        </div>
      </div>
    </section>
  );
}
