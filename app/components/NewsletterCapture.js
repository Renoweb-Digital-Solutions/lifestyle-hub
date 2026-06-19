"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/app/components/ScrollReveal";

export default function NewsletterCapture() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section
      className="relative bg-charcoal overflow-hidden"
      id="newsletter"
      style={{ paddingTop: "var(--space-section)", paddingBottom: "var(--space-section)" }}
    >
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 25%, var(--color-sage) 1px, transparent 1px), radial-gradient(circle at 75% 75%, var(--color-terracotta) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <ScrollReveal className="container-editorial relative z-10 text-center" y={25}>
        <h2 className="text-h1 !text-cream mb-4 font-[family-name:var(--font-fraunces)]">
          Design a better baseline.
        </h2>
        <p className="text-body-lg !text-sand/70 mb-10 max-w-lg mx-auto">
          Get the week&apos;s most rigorous data on health, habits, and culture.
        </p>

        {submitted ? (
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-3 bg-sage/20 text-sage-light px-6 py-4 rounded-2xl">
              <div className="w-8 h-8 rounded-full bg-sage flex items-center justify-center">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="text-white"
                >
                  <path
                    d="M3 8.5L6.5 12L13 4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="text-sm font-medium">
                Welcome to the collective. Check your inbox.
              </span>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            id="newsletter-form"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email..."
              className="input-field !bg-white/8 !text-cream !border-white/15 !placeholder-sand/40 flex-1 focus:!border-sage"
              required
              id="newsletter-email"
            />
            <button
              type="submit"
              className="btn-sage group shrink-0 cursor-pointer"
              id="newsletter-submit"
            >
              Subscribe
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </button>
          </form>
        )}

        <p className="text-xs text-sand/30 mt-6">
          Join 50,000+ readers. Unsubscribe anytime.
        </p>
      </ScrollReveal>
    </section>
  );
}
