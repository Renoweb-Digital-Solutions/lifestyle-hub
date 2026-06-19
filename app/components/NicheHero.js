"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function NicheHero({ topic }) {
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
      }, sectionRef);

      return () => ctx.revert();
    }
  }, [topic]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[50vh] md:min-h-[70vh] flex items-center overflow-hidden"
      id="niche-hero"
    >
      {/* Background Image Container */}
      <div ref={bgRef} className="absolute inset-0 z-0 w-full h-[120%] -top-[10%]">
        <Image
          src={topic.heroImage}
          alt={topic.title}
          fill
          className="object-cover"
          sizes="100vw"
          preload="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cream via-charcoal/45 to-charcoal/20" />
        <div
          className="absolute inset-0 mix-blend-multiply opacity-25"
          style={{ backgroundColor: topic.accentColor }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container-editorial pb-12 md:pb-16 pt-32">
        <div className="max-w-2xl">
          <motion.div
            className="inline-block w-3 h-3 rounded-full mb-4"
            style={{ backgroundColor: topic.accentColor }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          />

          <motion.h1
            className="text-display !text-cream mb-4 font-[family-name:var(--font-fraunces)]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {topic.title}
          </motion.h1>

          <motion.p
            className="text-body-lg !text-charcoal font-medium max-w-xl leading-relaxed bg-cream/50 backdrop-blur-md rounded-2xl p-5 md:p-6 shadow-sm border border-white/30"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6, ease: "easeOut" }}
          >
            {topic.subtitle}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
