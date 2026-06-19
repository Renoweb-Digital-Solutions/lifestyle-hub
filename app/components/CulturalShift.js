"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function CulturalShift() {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const bgRef = useRef(null);
  const panelsRef = useRef([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        // Pin the container
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "+=300%", // Scroll duration
          pin: true,
          scrub: true,
          id: "cultural-shift-pin"
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=300%",
            scrub: true,
          }
        });

        // Background color morphing
        timeline.to(bgRef.current, {
          backgroundColor: "#C67B5C", // Terracotta
          duration: 1,
          ease: "none"
        }, 0)
        .to(bgRef.current, {
          backgroundColor: "#6B8FA3", // Slate
          duration: 1,
          ease: "none"
        }, 1)
        .to(bgRef.current, {
          backgroundColor: "#8B7355", // Mocha
          duration: 1,
          ease: "none"
        }, 2);

        // Animate text panels in and out
        panelsRef.current.forEach((panel, i) => {
          if (!panel) return;
          const isLast = i === panelsRef.current.length - 1;
          
          timeline.fromTo(panel, 
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
            i // Start at time = i
          );
          
          if (!isLast) {
            timeline.to(panel, 
              { opacity: 0, y: -50, duration: 0.5, ease: "power2.in" },
              i + 0.5 // Fade out halfway through next section
            );
          }
        });
      }, sectionRef);

      return () => ctx.revert();
    }
  }, []);

  const shifts = [
    {
      title: "The Decline of Fast Fashion",
      stat: "42%",
      description: "Gen Z demographics are systematically rejecting micro-trends in favor of circular economies, driving a massive surge in archival fashion investment."
    },
    {
      title: "Asynchronous Living",
      stat: "6.5 hrs",
      description: "The traditional 9-to-5 is fracturing. Knowledge workers are reclaiming their circadian rhythms, spreading deep work across non-standard hours for peak cognitive output."
    },
    {
      title: "Nutritional Architecture",
      stat: "3x",
      description: "Food is no longer just sustenance. The hyper-optimization of the microbiome has tripled the market for clinically-backed, bioavailability-focused supplements."
    }
  ];

  return (
    <section ref={sectionRef} className="relative h-screen w-full overflow-hidden bg-charcoal" id="cultural-shift">
      {/* Dynamic Background */}
      <div 
        ref={bgRef}
        className="absolute inset-0 z-0 opacity-40 transition-colors duration-1000"
        style={{ backgroundColor: "#5A9B9B" }}
      >
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-50 mix-blend-overlay"></div>
        {/* Animated Orbs */}
        <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-cream/30 rounded-full mix-blend-overlay filter blur-[100px] animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-[50vw] h-[50vw] bg-charcoal/40 rounded-full mix-blend-overlay filter blur-[120px] animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-1/4 left-1/3 w-[60vw] h-[60vw] bg-sand/30 rounded-full mix-blend-overlay filter blur-[140px] animate-blob animation-delay-4000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full h-full flex items-center">
        <div className="container-editorial w-full grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Static Title */}
          <div className="flex flex-col justify-center">
            <h2 className="text-eyebrow text-sand mb-4">Macro Trends</h2>
            <h3 className="font-[family-name:var(--font-fraunces)] text-5xl md:text-6xl text-cream font-bold leading-tight">
              The Cultural <br /> Shift
            </h3>
          </div>

          {/* Scrolling Panels */}
          <div ref={containerRef} className="relative h-[300px] flex items-center">
            {shifts.map((shift, idx) => (
              <div 
                key={idx}
                ref={el => panelsRef.current[idx] = el}
                className="absolute inset-0 flex flex-col justify-center opacity-0"
              >
                <div className="text-sage text-7xl md:text-8xl font-[family-name:var(--font-fraunces)] font-black mb-4 tracking-tighter">
                  {shift.stat}
                </div>
                <h4 className="text-2xl text-cream font-bold mb-3">
                  {shift.title}
                </h4>
                <p className="text-sand-light/80 text-lg leading-relaxed max-w-md">
                  {shift.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
