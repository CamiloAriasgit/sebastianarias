"use client";

import { useEffect, useRef, useState } from "react";
import Header from '../components/layout/HeaderVersion'
import ScrollRuler from '../components/ui/ScrollRuler'
import HeroSection, { heroGradient } from "../components/sections/desing/Hero";
import AboutSection, { aboutGradient } from "../components/sections/desing/Features1";
import Pricing, { pricingGradient } from "../components/sections/desing/Pricing";
import ServiceSection, { serviceGradient } from "../components/sections/desing/ServiceSection";
import GradientBackground from "../components/sections/desing/GradientBackground";
import { FloatingGlassPill } from "../components/ui/floating-glass-pill";

const gradients = [heroGradient, aboutGradient, pricingGradient, serviceGradient];

export default function VersionPage() {
  const [activeId, setActiveId] = useState(gradients[0].id);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { threshold: 0.6 } // umbral más alto = cambia justo cuando la sección "encaja"
    );

    const sections = containerRef.current?.querySelectorAll("section");
    sections?.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <ScrollRuler
        scrollContainerRef={containerRef}
      />
      <GradientBackground layers={gradients} activeId={activeId} />
      <main
        ref={containerRef}
        className="relative h-[100dvh] snap-y snap-mandatory overflow-y-scroll scroll-smooth"
      >
        <FloatingGlassPill width={220} height={56}>
          <span></span>
        </FloatingGlassPill>
        <Header />
        <HeroSection />
        <AboutSection />
        <Pricing />
        <ServiceSection />
      </main>
    </>
  );
}