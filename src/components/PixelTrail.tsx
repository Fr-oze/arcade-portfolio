"use client";

import { useEffect, useRef, useCallback } from "react";

const GRID_SIZE = 12;
const FADE_SPEED = 0.008;
const BRUSH_RADIUS = 3;
const MAX_ALPHA = 0.3;

export default function PixelTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pixelsRef = useRef<Float32Array | null>(null);
  const colsRef = useRef(0);
  const rowsRef = useRef(0);
  const rafRef = useRef(0);
  const mouseRef = useRef({ x: -1, y: -1 });

  const init = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    colsRef.current = Math.ceil(canvas.width / GRID_SIZE);
    rowsRef.current = Math.ceil(canvas.height / GRID_SIZE);
    pixelsRef.current = new Float32Array(colsRef.current * rowsRef.current);
  }, []);

  useEffect(() => {
    init();

    const onResize = () => init();
    window.addEventListener("resize", onResize, { passive: true });

    const onMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const loop = () => {
      const pixels = pixelsRef.current;
      if (!pixels) {
        rafRef.current = requestAnimationFrame(loop);
        return;
      }

      const cols = colsRef.current;
      const rows = rowsRef.current;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      if (mx >= 0 && my >= 0) {
        const col = Math.floor(mx / GRID_SIZE);
        const row = Math.floor(my / GRID_SIZE);

        for (let dy = -BRUSH_RADIUS; dy <= BRUSH_RADIUS; dy++) {
          for (let dx = -BRUSH_RADIUS; dx <= BRUSH_RADIUS; dx++) {
            const c = col + dx;
            const r = row + dy;
            if (c >= 0 && c < cols && r >= 0 && r < rows) {
              const dist = Math.sqrt(dx * dx + dy * dy);
              if (dist <= BRUSH_RADIUS) {
                const falloff = 1 - dist / (BRUSH_RADIUS + 0.5);
                const intensity = falloff * 0.25;
                const idx = r * cols + c;
                pixels[idx] = Math.min(pixels[idx] + intensity, MAX_ALPHA);
              }
            }
          }
        }
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < pixels.length; i++) {
        if (pixels[i] > 0.003) {
          const col = i % cols;
          const row = Math.floor(i / cols);
          const x = col * GRID_SIZE;
          const y = row * GRID_SIZE;

          ctx.fillStyle = `rgba(255, 92, 0, ${pixels[i]})`;
          ctx.fillRect(x + 1, y + 1, GRID_SIZE - 2, GRID_SIZE - 2);

          pixels[i] -= FADE_SPEED;
          if (pixels[i] < 0) pixels[i] = 0;
        }
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
    };
  }, [init]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 9996 }}
    />
  );
}
