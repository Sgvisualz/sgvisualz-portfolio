"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  useEffect(() => {
    // OWNITT-style intro animation
    gsap.from(".hero-title span", {
      y: 120,
      opacity: 0,
      stagger: 0.08,
      duration: 1.4,
      ease: "power4.out",
    });

    // Scroll shrink effect
    gsap.to(".hero-title", {
      scale: 0.6,
      y: -120,
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }, []);

  return (
    <main className="bg-black text-white min-h-screen">
      {/* HERO SECTION */}
      <section className="hero-section h-screen flex items-center justify-center">
        <h1 className="hero-title text-8xl font-bold tracking-tight leading-none flex gap-2">
          <span>S</span>
          <span>G</span>
          <span>V</span>
          <span>I</span>
          <span>S</span>
          <span>U</span>
          <span>A</span>
          <span>L</span>
          <span>Z</span>
        </h1>
      </section>

      {/* NEXT SECTION (placeholder for now) */}
      <section className="h-screen bg-white text-black flex items-center justify-center text-4xl font-semibold">
        Next section coming next...
      </section>
    </main>
  );
}
