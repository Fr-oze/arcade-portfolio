"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef } from "react";
import { useProgress } from "@react-three/drei";
import { MathUtils } from "three";
import ArcadeBorne from "./ArcadeBorne";

function ProgressTracker({
  onProgress,
  onLoaded,
}: {
  onProgress?: (p: number) => void;
  onLoaded?: () => void;
}) {
  const { progress, active } = useProgress();

  useEffect(() => {
    onProgress?.(progress);
  }, [progress, onProgress]);

  useEffect(() => {
    if (!active && progress >= 100) {
      const t = setTimeout(() => onLoaded?.(), 400);
      return () => clearTimeout(t);
    }
  }, [active, progress, onLoaded]);

  return null;
}

function CameraParallax() {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });
  const smoothed = useRef({ x: 0, y: 0 });
  const basePos = useRef({ x: camera.position.x, y: camera.position.y });

  useEffect(() => {
    basePos.current = { x: camera.position.x, y: camera.position.y };

    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [camera]);

  useFrame(() => {
    smoothed.current.x = MathUtils.lerp(smoothed.current.x, mouse.current.x, 0.05);
    smoothed.current.y = MathUtils.lerp(smoothed.current.y, mouse.current.y, 0.05);

    camera.position.x = basePos.current.x + smoothed.current.x * 0.04;
    camera.position.y = basePos.current.y + smoothed.current.y * 0.025;
  });

  return null;
}

interface HeroCanvasProps {
  onProgress?: (progress: number) => void;
  onLoaded?: () => void;
}

export default function HeroCanvas({ onProgress, onLoaded }: HeroCanvasProps) {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        }}
        camera={{
          fov: 22,
          position: [1.4, 0.5, -2.0],
          near: 0.1,
          far: 100,
        }}
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <color attach="background" args={["#0d0a18"]} />
        <fogExp2 attach="fog" args={["#0d0a18", 0.12]} />
        <ProgressTracker onProgress={onProgress} onLoaded={onLoaded} />
        <Suspense fallback={null}>
          <ambientLight intensity={0.3} color="#b8a9d4" />
          <pointLight
            position={[-2, -0.5, -1]}
            intensity={2}
            color="#FF2D7B"
            distance={6}
            decay={2}
          />
          <pointLight
            position={[2, 2.5, -1]}
            intensity={1.5}
            color="#00B4D8"
            distance={7}
            decay={2}
          />
          <pointLight
            position={[0, 1, 2]}
            intensity={1.2}
            color="#8b5cf6"
            distance={5}
            decay={2}
          />
          <pointLight
            position={[-1, 0.3, -2]}
            intensity={0.6}
            color="#E8DCC8"
            distance={4}
            decay={2}
          />
          <pointLight
            position={[1.5, 0, 1]}
            intensity={0.5}
            color="#FF5C00"
            distance={3}
            decay={2}
          />
          <CameraParallax />
          <ArcadeBorne />
        </Suspense>
      </Canvas>
    </div>
  );
}
