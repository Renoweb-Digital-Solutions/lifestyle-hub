"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Droplets, Sun } from "lucide-react";

export default function FeaturedProtocol() {
  const canvasRef = useRef(null);

  // Simple vanilla JS fluid/noise interaction for the canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    
    let width, height;
    let particles = [];
    let mouse = { x: -1000, y: -1000 };

    const resize = () => {
      width = canvas.parentElement.clientWidth;
      height = canvas.parentElement.clientHeight;
      canvas.width = width;
      canvas.height = height;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const numParticles = (width * height) / 15000; // responsive count
      for (let i = 0; i < numParticles; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 2 + 1,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          baseColor: Math.random() > 0.5 ? "rgba(198, 123, 92, " : "rgba(107, 143, 163, " // Terracotta or Slate
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Draw smooth connecting lines
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        
        // Move
        p1.x += p1.vx;
        p1.y += p1.vy;
        
        // Bounce
        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        // Interaction
        const dx = mouse.x - p1.x;
        const dy = mouse.y - p1.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          p1.x -= dx * 0.02;
          p1.y -= dy * 0.02;
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fillStyle = p1.baseColor + "0.6)";
        ctx.fill();

        // Connect near particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 100) {
            ctx.beginPath();
            ctx.strokeStyle = p1.baseColor + (1 - dist / 100) * 0.2 + ")";
            ctx.lineWidth = 1;
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resize);
    canvas.parentElement.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    canvas.parentElement.addEventListener("mouseleave", () => {
      mouse.x = -1000;
      mouse.y = -1000;
    });

    resize();
    draw();

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);

  const steps = [
    { icon: <Droplets size={20} />, title: "Hydration Matrix", desc: "32oz of filtered water with Celtic sea salt and trace minerals immediately upon waking." },
    { icon: <Sun size={20} />, title: "Photon Absorption", desc: "15-30 minutes of direct, unfiltered sunlight exposure to reset the circadian clock." },
    { icon: <Clock size={20} />, title: "Caffeine Delay", desc: "Wait 90-120 minutes before consuming caffeine to allow adenosine clearing." }
  ];

  return (
    <section className="container-editorial py-24" id="featured-protocol">
      <div className="bg-white rounded-[2rem] overflow-hidden shadow-card border border-sand grid grid-cols-1 lg:grid-cols-2 relative">
        
        {/* Left Side: Interactive Canvas Area */}
        <div className="relative h-[400px] lg:h-auto bg-cream overflow-hidden">
          {/* Canvas wrapper */}
          <div className="absolute inset-0 z-0 opacity-70 mix-blend-multiply">
            <canvas ref={canvasRef} className="block w-full h-full" />
          </div>
          
          <div className="absolute inset-0 z-10 p-10 md:p-16 flex flex-col justify-between pointer-events-none">
            <span className="tag tag-analytics self-start">Featured Protocol</span>
            <div>
              <h3 className="font-[family-name:var(--font-fraunces)] text-4xl md:text-5xl font-bold text-charcoal mb-4 leading-tight">
                The Circadian <br /> Reset Routine
              </h3>
              <p className="text-slate text-lg max-w-sm">
                A clinically-backed framework to align your biology with your environment for peak diurnal energy.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Protocol Steps */}
        <div className="p-10 md:p-16 bg-sand-light/20 flex flex-col justify-center">
          <div className="space-y-6">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                className="group p-6 rounded-2xl bg-white border border-sand shadow-sm cursor-pointer"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              >
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-cream text-sage-dark flex items-center justify-center group-hover:bg-sage group-hover:text-white transition-colors duration-300">
                    {step.icon}
                  </div>
                  <div>
                    <h4 className="text-charcoal font-bold mb-1 group-hover:text-sage-dark transition-colors">{step.title}</h4>
                    <p className="text-sm text-slate leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <button className="mt-10 self-start flex items-center gap-2 text-sage font-bold uppercase tracking-wider text-sm hover:text-sage-dark transition-colors group">
            View Full Protocol Breakdown
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
