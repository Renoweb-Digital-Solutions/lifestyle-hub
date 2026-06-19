"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { topics } from "@/app/data/topics";
import ScrollReveal from "@/app/components/ScrollReveal";
import { motion } from "framer-motion";

export default function TrendingScroll() {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    const amount = 360;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  const cardVariants = {
    hidden: { opacity: 0, x: 40 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.08,
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    }),
  };

  return (
    <section
      className="relative"
      id="trending-scroll"
      style={{ paddingTop: "var(--space-block)", paddingBottom: "var(--space-section)" }}
    >
      <ScrollReveal
        className="container-editorial mb-8 flex items-end justify-between"
        y={20}
      >
        <div className="mb-15">
          <span className="text-eyebrow mb-3 block">Curated Lifestyles</span>
          <h2 className="text-h2">Trending Cultural Sectors</h2>
        </div>
        <div className="hidden md:flex items-center gap-2 mb-15">
          <button
            onClick={() => scroll("left")}
            className="w-10 h-10 rounded-full border border-sand flex items-center justify-center text-charcoal-light hover:bg-charcoal hover:text-cream hover:border-charcoal transition-all duration-200 cursor-pointer"
            aria-label="Scroll left"
            id="trending-scroll-left"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-10 h-10 rounded-full border border-sand flex items-center justify-center text-charcoal-light hover:bg-charcoal hover:text-cream hover:border-charcoal transition-all duration-200 cursor-pointer"
            aria-label="Scroll right"
            id="trending-scroll-right"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </ScrollReveal>

      <motion.div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto scrollbar-hide px-6 md:px-10 lg:px-[max(2.5rem,calc((100vw-1280px)/2+2.5rem))] snap-x snap-mandatory"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
      >
        {topics.map((topic, i) => (
          <motion.div
            key={topic.slug}
            custom={i}
            variants={cardVariants}
            className="shrink-0 snap-start flex flex-col self-stretch"
          >
            <Link
              href={`/topics/${topic.slug}`}
              className="group flex flex-col w-[300px] md:w-[340px] flex-1 cursor-pointer bg-white rounded-[2rem] p-3 shadow-soft border border-sand hover:shadow-elevated hover:border-sage-light hover:-translate-y-2 transition-all duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
              id={`trending-card-${topic.slug}`}
            >
              <div className="relative aspect-[4/3] rounded-[1.5rem] overflow-hidden mb-5">
                <Image
                  src={topic.cardImage}
                  alt={topic.shortTitle}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 300px, 340px"
                />
                <div className="absolute inset-0 border border-black/5 rounded-[1.5rem] z-10 pointer-events-none" />
                
                <div className="absolute top-4 left-4 z-20">
                  <span
                    className="inline-flex items-center px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-md border border-white/20 shadow-sm transition-transform duration-300 group-hover:scale-105"
                    style={{ backgroundColor: `${topic.accentColor}E6` }}
                  >
                    {topic.shortTitle}
                  </span>
                </div>
              </div>
              
              <div className="px-3 pb-3 flex flex-col flex-grow">
                <h3 className="font-[family-name:var(--font-fraunces)] text-[1.15rem] font-bold text-charcoal mb-3 leading-snug group-hover:text-sage transition-colors duration-300">
                  {topic.title}
                </h3>
                <p className="text-sm text-slate leading-relaxed line-clamp-3 mb-5">
                  {topic.subtitle}
                </p>
                
                <div className="mt-auto pt-4 border-t border-sand-light/60 flex items-center justify-between text-charcoal-light group-hover:text-sage transition-colors duration-300">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate">Explore Lens</span>
                  <span className="w-7 h-7 rounded-full bg-sand-light/40 flex items-center justify-center group-hover:bg-sage/10 transition-colors">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
