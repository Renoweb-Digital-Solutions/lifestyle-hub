"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function ResearchFilter({ types, basePath = "/research" }) {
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

  // We'll add 'All' to the list of types
  const allFilters = [{ name: "All", slug: "all" }, ...types];

  return (
    <div className="sticky top-[72px] z-[100] bg-cream/95 backdrop-blur-md border-b border-sand-light py-4" id="research-filter-bar">
      <div className="container-editorial py-3 flex items-center gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide w-full">
          {allFilters.map((f) => {
            const isActive = currentType === f.slug;
            return (
              <button
                key={f.slug}
                onClick={() => handleFilterChange(f.slug)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide uppercase whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "text-white bg-sage"
                    : "text-charcoal-light bg-transparent hover:bg-sand-light"
                }`}
                id={`filter-${f.slug}`}
              >
                {f.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
