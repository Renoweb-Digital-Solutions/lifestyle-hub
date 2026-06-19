"use client";

import { useState } from "react";

export default function DemographicSlider({ labels, onChange }) {
  const [value, setValue] = useState(1);

  const handleChange = (e) => {
    const v = parseInt(e.target.value, 10);
    setValue(v);
    onChange?.(labels[v]);
  };

  return (
    <div className="mb-6" id="demographic-slider">
      <label className="text-xs font-semibold text-charcoal uppercase tracking-wider mb-3 block">
        Demographic Filter
      </label>
      <div className="relative">
        <input
          type="range"
          min="0"
          max={labels.length - 1}
          value={value}
          onChange={handleChange}
          className="w-full h-1.5 bg-sand rounded-full appearance-none cursor-pointer accent-sage"
          style={{
            background: `linear-gradient(to right, var(--color-sage) 0%, var(--color-sage) ${(value / (labels.length - 1)) * 100}%, var(--color-sand) ${(value / (labels.length - 1)) * 100}%, var(--color-sand) 100%)`,
          }}
          id="demo-slider-input"
        />
        <div className="flex justify-between mt-2">
          {labels.map((label, i) => (
            <span
              key={label}
              className={`text-xs transition-all duration-200 ${
                i === value
                  ? "text-sage font-bold scale-105"
                  : "text-slate"
              }`}
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
