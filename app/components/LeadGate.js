"use client";

import { useState } from "react";
import { X } from "lucide-react";

export default function LeadGate() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="gate-overlay relative" id="lead-gate">
      <div className="bg-cream border border-sand rounded-2xl p-8 md:p-12 text-center relative">
        <button
          onClick={() => setDismissed(true)}
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-slate hover:text-charcoal hover:bg-sand-light transition-all duration-200 cursor-pointer"
          aria-label="Close"
          id="gate-close"
        >
          <X size={16} />
        </button>

        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-sage/10 mb-5">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-sage"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </div>

        <h3 className="font-[family-name:var(--font-fraunces)] text-2xl font-bold text-charcoal mb-3">
          Unlock the Complete 7-Day Protocol
        </h3>
        <p className="text-sm text-slate mb-8 max-w-sm mx-auto leading-relaxed">
          Join our community of 50,000+ readers optimizing their daily baseline.
        </p>

        <div className="flex flex-col gap-3 max-w-xs mx-auto">
          <button
            className="flex items-center justify-center gap-3 w-full py-3 px-6 bg-charcoal text-cream rounded-full text-sm font-semibold hover:bg-charcoal-light transition-colors duration-200 cursor-pointer"
            id="gate-google"
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Continue with Google
          </button>
          <button
            className="flex items-center justify-center gap-3 w-full py-3 px-6 bg-black text-white rounded-full text-sm font-semibold hover:bg-charcoal transition-colors duration-200 cursor-pointer"
            id="gate-apple"
          >
            <svg width="16" height="18" viewBox="0 0 17 20" fill="currentColor">
              <path d="M13.54 10.58c-.03-2.83 2.31-4.2 2.42-4.27-1.32-1.93-3.37-2.19-4.1-2.22-1.74-.18-3.42 1.03-4.31 1.03-.9 0-2.27-1.01-3.73-.98C1.74 4.17 0 5.47 0 8.5c0 1.77.69 3.63 1.54 4.84.84 1.2 1.84 2.53 3.16 2.48 1.26-.05 1.74-.82 3.27-.82 1.52 0 1.95.82 3.28.79 1.37-.02 2.22-1.21 3.05-2.42.96-1.39 1.36-2.73 1.38-2.8-.03-.01-2.65-1.02-2.68-4.04.03-2.52 2.06-3.72 2.16-3.79" />
            </svg>
            Continue with Apple
          </button>
        </div>
      </div>
    </div>
  );
}
