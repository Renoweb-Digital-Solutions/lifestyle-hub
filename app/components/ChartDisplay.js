"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ChartDisplay({ chart }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const barMaxHeight = 200;
  const barWidth = 48;

  return (
    <div className="card p-6 md:p-8" id="chart-display">
      <div className="mb-6">
        <h3 className="font-[family-name:var(--font-fraunces)] text-xl font-bold text-charcoal mb-1">
          {chart.title}
        </h3>
        <p className="text-sm text-slate">{chart.subtitle}</p>
      </div>

      {/* Chart */}
      <div className="relative">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 bottom-8 flex flex-col justify-between text-xs text-slate pr-2">
          <span>{chart.maxValue}</span>
          <span>{Math.round(chart.maxValue / 2)}</span>
          <span>0</span>
        </div>

        {/* Bars */}
        <div className="ml-10 flex items-end justify-around gap-3 min-h-[240px] border-b border-sand-light pb-2">
          {chart.data.map((item, i) => {
            const height = (item.value / chart.maxValue) * barMaxHeight;
            const isHovered = hoveredIdx === i;

            return (
              <div
                key={chart.title + item.label}
                className="flex flex-col items-center gap-2 cursor-pointer"
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                {/* Tooltip */}
                <div
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold text-white shadow-lg transition-all duration-200 whitespace-nowrap ${
                    isHovered
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-1"
                  }`}
                  style={{ backgroundColor: item.color }}
                >
                  {item.value}
                  {chart.unit}
                </div>

                {/* Bar */}
                <motion.div
                  className="rounded-t-lg relative overflow-hidden"
                  initial={{ height: 0 }}
                  animate={{ height: `${height}px` }}
                  transition={{ type: "spring", stiffness: 90, damping: 14, delay: i * 0.04 }}
                  style={{
                    width: `${barWidth}px`,
                    backgroundColor: isHovered ? item.color : `${item.color}40`,
                  }}
                >
                  {/* Gradient overlay */}
                  <div
                    className="absolute inset-0 opacity-60 transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(to top, ${item.color}, ${item.color}88)`,
                      opacity: isHovered ? 1 : 0.5,
                    }}
                  />
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* X-axis labels */}
        <div className="ml-10 flex justify-around mt-3">
          {chart.data.map((item, i) => (
            <span
              key={item.label}
              className={`text-xs text-center transition-colors duration-200 ${
                hoveredIdx === i ? "text-charcoal font-semibold" : "text-slate"
              }`}
              style={{ width: `${barWidth}px` }}
            >
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
