"use client";

import { useState } from "react";
import {
  chartData,
  demographicLabels,
  lifestyleTags,
  frequencyLabels,
} from "@/app/data/charts";
import ChartDisplay from "@/app/components/ChartDisplay";
import DemographicSlider from "@/app/components/DemographicSlider";
import PersonalBenchmark from "@/app/components/PersonalBenchmark";
import { Bookmark, Share2, Download } from "lucide-react";

const chartKeys = Object.keys(chartData);
const tagCategories = Object.entries(lifestyleTags);

export default function AnalyticsContent() {
  const [activeChart, setActiveChart] = useState(chartKeys[0]);
  const [selectedTags, setSelectedTags] = useState([]);
  const [frequency, setFrequency] = useState(0);

  const chart = chartData[activeChart];

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="container-editorial" style={{ paddingBottom: "var(--space-section)" }}>
      <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-8">
        {/* Left Sidebar — Filters */}
        <aside className="space-y-6" id="analytics-filters">
          {/* Demographic Slider */}
          <div className="card p-5">
            <DemographicSlider labels={demographicLabels} onChange={() => { }} />
          </div>

          {/* Frequency Slider */}
          <div className="card p-5">
            <label className="text-xs font-semibold text-charcoal uppercase tracking-wider mb-3 block">
              Routine Frequency
            </label>
            <input
              type="range"
              min="0"
              max={frequencyLabels.length - 1}
              value={frequency}
              onChange={(e) => setFrequency(parseInt(e.target.value, 10))}
              className="w-full h-1.5 bg-sand rounded-full appearance-none cursor-pointer accent-terracotta"
              style={{
                background: `linear-gradient(to right, var(--color-terracotta) 0%, var(--color-terracotta) ${(frequency / (frequencyLabels.length - 1)) * 100
                  }%, var(--color-sand) ${(frequency / (frequencyLabels.length - 1)) * 100
                  }%, var(--color-sand) 100%)`,
              }}
              id="frequency-slider"
            />
            <div className="flex justify-between mt-2">
              {frequencyLabels.map((label, i) => (
                <span
                  key={label}
                  className={`text-xs transition-all duration-200 ${i === frequency
                    ? "text-terracotta font-bold"
                    : "text-slate"
                    }`}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* Lifestyle Tags */}
          <div className="card p-5">
            <label className="text-xs font-semibold text-charcoal uppercase tracking-wider mb-3 block">
              Contextual Tags
            </label>
            {tagCategories.map(([category, tags]) => (
              <div key={category} className="mb-4 last:mb-0">
                <span className="text-xs text-slate capitalize mb-2 block">
                  {category}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {tags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${selectedTags.includes(tag)
                        ? "bg-sage text-white"
                        : "bg-sand-light text-charcoal-light hover:bg-sand"
                        }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Right — Charts */}
        <div className="space-y-6" id="analytics-charts">
          {/* Chart Selector */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {chartKeys.map((key) => (
              <button
                key={key}
                onClick={() => setActiveChart(key)}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${activeChart === key
                  ? "bg-charcoal text-cream"
                  : "bg-white text-charcoal-light border border-sand-light hover:border-sage"
                  }`}
                id={`chart-select-${key}`}
              >
                {chartData[key].title.split(":")[0] || chartData[key].title}
              </button>
            ))}
          </div>

          {/* Chart */}
          <ChartDisplay chart={chart} />

          {/* Personal Benchmark */}
          <PersonalBenchmark chart={chart} />

          {/* Action Bar */}
          <div className="card p-4 flex flex-wrap items-center gap-3" id="action-bar">
            <button className="btn-secondary !py-2 !px-4 !text-xs cursor-pointer" id="action-save">
              <Bookmark size={14} />
              Add to Wellness Journal
            </button>
            <button className="btn-secondary !py-2 !px-4 !text-xs cursor-pointer" id="action-share">
              <Share2 size={14} />
              Share to IG/Pinterest
            </button>
            <button className="btn-secondary !py-2 !px-4 !text-xs cursor-pointer" id="action-download">
              <Download size={14} />
              Download Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
