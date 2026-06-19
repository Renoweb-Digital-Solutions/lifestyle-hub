"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function FilterBar({ accentColor, toggleLabel, toggleActive, onToggle, types, basePath }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentType = searchParams.get("type") || "all";

  const handleFilterChange = (slug) => {
    if (slug === "all") {
      router.push(basePath);
    } else {
      router.push(`${basePath}?type=${slug}`);
    }
  };

  const allFilters = [{ name: "All", slug: "all" }, ...(types || [])];

  return (
    <div
      className="sticky top-[72px] z-[100] bg-cream/95 backdrop-blur-md border-b border-sand-light py-4"
      id="filter-bar"
    >
      <div className="container-editorial py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        {/* Primary Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide w-full sm:w-auto">
          {allFilters.map((f) => {
            const isActive = currentType === f.slug;
            return (
              <button
                key={f.slug}
                onClick={() => handleFilterChange(f.slug)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide uppercase whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "text-white"
                    : "text-charcoal-light bg-transparent hover:bg-sand-light"
                }`}
                style={isActive && accentColor ? { backgroundColor: accentColor } : {}}
                id={`filter-${f.slug}`}
              >
                {f.name}
              </button>
            );
          })}
        </div>

        {/* Toggle */}
        {toggleLabel && (
          <button
            onClick={onToggle}
            className="flex items-center gap-2.5 shrink-0 cursor-pointer group"
            id="focus-toggle"
          >
            {/* Toggle switch */}
            <div
              className={`relative w-10 h-5.5 rounded-full transition-colors duration-250 ${
                toggleActive ? "bg-sage" : "bg-sand"
              }`}
            >
              <div
                className={`absolute top-0.5 w-4.5 h-4.5 rounded-full bg-white shadow-sm transition-transform duration-250 ${
                  toggleActive ? "translate-x-5" : "translate-x-0.5"
                }`}
              />
            </div>
            <span className="text-xs font-medium text-slate group-hover:text-charcoal transition-colors duration-200">
              {toggleLabel}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
