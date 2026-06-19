"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const { gsap } = require("gsap");
      const { ScrollTrigger } = require("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.fromTo(
          bgRef.current,
          { yPercent: -8, scale: 1.12 },
          {
            yPercent: 8,
            scale: 1.02,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );

        const elements = gsap.utils.toArray(".gsap-reveal");
        if (elements.length > 0) {
          gsap.fromTo(
            elements,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 1.2,
              stagger: 0.15,
              ease: "power3.out",
              delay: 0.2
            }
          );
        }
      }, sectionRef);

      return () => ctx.revert();
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      id="hero-section"
    >
      {/* Background Image Container */}
      <div ref={bgRef} className="absolute inset-0 z-0 w-full h-[120%] -top-[10%]">
        <Image
          src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1920&q=80&auto=format&fit=crop"
          alt="Artisan sourdough bread representing the science of fermentation"
          fill
          className="object-cover"
          sizes="100vw"
          preload="true"
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/50 to-charcoal/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/55 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-editorial pb-24 md:pb-36 pt-10">
        <div className="max-w-2xl">
          <span className="gsap-reveal text-eyebrow !text-terracotta-light mb-4 block opacity-0">
            Featured Analysis
          </span>

          <h1 className="gsap-reveal text-display !text-cream mb-6 font-[family-name:var(--font-fraunces)] opacity-0">
            The Science of Fermentation: How Sourdough Alters the Gut Microbiome
          </h1>

          <p className="gsap-reveal text-body-lg !text-sand-light/95 mb-8 max-w-xl leading-relaxed opacity-0">
            A nutritional breakdown of wild yeast, insulin response data, and
            the engineering of the perfect crumb.
          </p>

          <div className="gsap-reveal opacity-0">
            <Link
              href="/report/sourdough-microclimate"
              className="btn-sage group cursor-pointer"
              id="hero-cta"
            >
              Read the Breakdown
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Fade to page background */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream via-cream/80 to-transparent z-1 pointer-events-none" />
    </section>
  );
}
