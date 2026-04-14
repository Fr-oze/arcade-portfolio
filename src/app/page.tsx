"use client";

import { useState, useCallback } from "react";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import LoadingScreen from "@/components/LoadingScreen";
import PixelTrail from "@/components/PixelTrail";

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const handleProgress = useCallback((p: number) => setProgress(p), []);
  const handleLoaded = useCallback(() => setIsLoaded(true), []);

  return (
    <>
      <LoadingScreen progress={progress} isLoaded={isLoaded} />
      <PixelTrail />
      <Navigation />
      <main>
        <HeroSection onProgress={handleProgress} onLoaded={handleLoaded} />
        <ProjectsSection />
        <FAQSection />
        <ContactSection />
      </main>
    </>
  );
}
