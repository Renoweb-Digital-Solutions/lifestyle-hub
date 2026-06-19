"use client";

import Image from "next/image";
import { quadrants } from "@/app/data/topics";
import ScrollReveal, { ScrollRevealItem } from "@/app/components/ScrollReveal";

export default function QuadrantNav() {
  return (
    <section 
      className="container-editorial" 
      id="quadrant-nav" 
      style={{ paddingTop: "var(--space-section)", paddingBottom: "var(--space-section)" }}
    >
      <ScrollReveal className="text-center mb-12" y={20}>
        <span className="text-eyebrow mb-3 block">The Four Pillars</span>
        <h2 className="text-h2 max-w-lg mx-auto">
          Research through every lens
        </h2>
      </ScrollReveal>

      <ScrollReveal 
        stagger={true} 
        staggerDelay={0.12} 
        className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto"
      >
        {quadrants.map((q) => (
          <ScrollRevealItem key={q.id}>
            <div
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] md:aspect-[16/10] block"
              id={`quadrant-${q.id}`}
            >
              {/* Image */}
              <Image
                src={q.image}
                alt={q.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              {/* Overlay */}
              <div
                className="absolute inset-0 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(to top, rgba(20, 20, 20, 0.75) 0%, ${q.color}99 60%, ${q.color}44 100%)`,
                }}
              />
              <div className="absolute inset-0 bg-charcoal/10 group-hover:bg-charcoal/5 transition-colors duration-300" />

              {/* Content Container (translates slightly up on hover) */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 z-10 transition-transform duration-300 ease-out group-hover:-translate-y-1">
                <h3 className="font-[family-name:var(--font-fraunces)] text-2xl md:text-3xl font-bold !text-cream text-shadow-md mb-2">
                  {q.title}
                </h3>
                <p className="text-sm !text-sand-light/95 text-shadow-sm max-w-sm leading-relaxed">
                  {q.description}
                </p>
              </div>
            </div>
          </ScrollRevealItem>
        ))}
      </ScrollReveal>
    </section>
  );
}
