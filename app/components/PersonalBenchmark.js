"use client";

import { useState } from "react";

export default function PersonalBenchmark({ chart }) {
  const [userValue, setUserValue] = useState("");
  const [showDot, setShowDot] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (userValue.trim()) setShowDot(true);
  };

  const numValue = parseFloat(userValue) || 0;
  const position = Math.min(
    Math.max((numValue / chart.maxValue) * 100, 5),
    95
  );

  return (
    <div className="card p-5 md:p-6 mt-4" id="personal-benchmark">
      <h4 className="font-[family-name:var(--font-sans)] text-sm font-bold text-charcoal mb-1">
        Your Personal Benchmark
      </h4>
      <p className="text-xs text-slate mb-4">
        Enter your value to see where you stand against the dataset.
      </p>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <input
          type="number"
          value={userValue}
          onChange={(e) => {
            setUserValue(e.target.value);
            setShowDot(false);
          }}
          placeholder={`Your ${chart.unit}...`}
          className="input-field !py-2 !text-sm flex-1"
          id="benchmark-input"
        />
        <button type="submit" className="btn-secondary !py-2 !px-4 !text-xs" id="benchmark-submit">
          Plot
        </button>
      </form>

      {/* Visual Indicator */}
      {showDot && (
        <div className="relative h-8 bg-sand-light/60 rounded-full overflow-hidden animate-fade-in">
          {/* Gradient bar */}
          <div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{
              width: `${position}%`,
              background: "linear-gradient(90deg, var(--color-sage-light), var(--color-sage))",
            }}
          />
          {/* User dot */}
          <div
            className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-terracotta border-2 border-white shadow-md transition-all duration-500"
            style={{ left: `calc(${position}% - 10px)` }}
          >
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-charcoal text-cream text-xs font-bold px-2 py-1 rounded-md whitespace-nowrap">
              {userValue}{chart.unit}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
