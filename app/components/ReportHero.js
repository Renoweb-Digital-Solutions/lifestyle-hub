"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight, Bookmark, Share2, Printer, Headphones } from "lucide-react";

export default function ReportHero({ report }) {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);

  const actionIcons = {
    "Save Protocol": Bookmark,
    "Save to Profile": Bookmark,
    "Share Briefing": Share2,
    Share: Share2,
    "Print Blueprint": Printer,
    "Listen to Audio Version": Headphones,
  };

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
  }, [report]);

  return (
    <section 
      ref={sectionRef} 
      className="relative min-h-[50vh] md:min-h-[55vh] flex items-end overflow-hidden" 
      id="report-hero"
    >
      {/* Background Image Container */}
      <div ref={bgRef} className="absolute inset-0 z-0 w-full h-[120%] -top-[10%]">
        <Image
          src={report.heroImage}
          alt={report.headline}
          fill
          className="object-cover"
          sizes="100vw"
          preload="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cream via-charcoal/40 to-charcoal/20" />
      </div>

      <div className="relative z-10 container-editorial pb-8 md:pb-12 pt-32">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-6" id="breadcrumb">
          {report.breadcrumb.map((crumb, i) => (
            <span key={i} className="flex items-center gap-2">
              <span className="text-xs text-sand-light/70 hover:text-cream transition-colors cursor-pointer">
                {crumb}
              </span>
              {i < report.breadcrumb.length - 1 && (
                <ChevronRight size={12} className="text-sand-light/40" />
              )}
            </span>
          ))}
        </nav>

        {/* Headline */}
        <motion.h1
          className="text-display !text-cream max-w-3xl mb-6 font-[family-name:var(--font-fraunces)]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {report.headline}
        </motion.h1>

        {/* Meta Row */}
        <motion.div
          className="flex flex-wrap items-center gap-4 mb-4"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
        >
          <span className="text-sm text-sand-light/80">
            By {report.metaAuthor}
          </span>
          <span className="w-1 h-1 rounded-full bg-sand-light/40" />
          <span className="text-sm text-sand-light/80">
            {report.metaReadTime}
          </span>
          <span className="w-1 h-1 rounded-full bg-sand-light/40" />
          <span className="text-sm text-sand-light/80">
            {report.metaDate}
          </span>
        </motion.div>

        {/* Action Row */}
        <motion.div
          className="flex flex-wrap gap-2"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {report.actions.map((action) => {
            const IconComp = actionIcons[action] || Bookmark;
            return (
              <button
                key={action}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-cream/90 bg-white/10 backdrop-blur-sm border border-white/15 hover:bg-white/20 transition-all duration-200 cursor-pointer"
                id={`action-${action.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <IconComp size={14} />
                {action}
              </button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
