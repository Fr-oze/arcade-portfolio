"use client";

import { useRef, useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import {
  Group,
  VideoTexture,
  SRGBColorSpace,
  LinearFilter,
  MeshBasicMaterial,
  Mesh,
  Object3D,
  Vector3,
} from "three";

const FLOATING_NAMES = [
  "Game Boy Color Cartridge",
  "Brick Game Console",
  "Nintendo DS",
];

export default function ArcadeBorne() {
  const groupRef = useRef<Group>(null);
  const { scene } = useGLTF("/models/borne4.glb");
  const floatingRefs = useRef<{ obj: Object3D; baseY: number; offset: number }[]>([]);

  const clonedScene = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    const video = document.createElement("video");
    video.src = "/videos/showreel.mp4";
    video.crossOrigin = "anonymous";
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.autoplay = true;
    video.play().catch(() => {});

    const texture = new VideoTexture(video);
    texture.colorSpace = SRGBColorSpace;
    texture.minFilter = LinearFilter;
    texture.magFilter = LinearFilter;
    texture.flipY = false;

    const floaters: typeof floatingRefs.current = [];

    clonedScene.traverse((child) => {
      if ((child as Mesh).isMesh && child.name === "screen") {
        (child as Mesh).material = new MeshBasicMaterial({
          map: texture,
          toneMapped: false,
        });
      }

      if (FLOATING_NAMES.includes(child.name)) {
        const worldPos = new Vector3();
        child.getWorldPosition(worldPos);
        floaters.push({
          obj: child,
          baseY: child.position.y,
          offset: floaters.length * 2.1,
        });
      }
    });

    floatingRefs.current = floaters;

    return () => {
      video.pause();
      video.removeAttribute("src");
      video.load();
      texture.dispose();
    };
  }, [clonedScene]);

  useFrame((state) => {
    if (!groupRef.current) return;

    groupRef.current.rotation.y =
      Math.sin(state.clock.elapsedTime * 0.3) * 0.05;

    const t = state.clock.elapsedTime;
    for (const f of floatingRefs.current) {
      f.obj.position.y = f.baseY + Math.sin(t * 1.2 + f.offset) * 0.04;
    }
  });

  return (
    <group ref={groupRef} position={[-0.3, -1.15, 0]}>
      <primitive object={clonedScene} />
    </group>
  );
}

useGLTF.preload("/models/borne4.glb");
