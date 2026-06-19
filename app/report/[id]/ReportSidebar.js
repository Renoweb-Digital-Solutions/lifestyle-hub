"use client";

import { useState, useEffect } from "react";

export default function ReportSidebar({ toc }) {
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = parseInt(entry.target.dataset.sectionIndex, 10);
            if (!isNaN(idx)) setActiveSection(idx);
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );

    const sections = document.querySelectorAll("[data-section-index]");
    sections.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className="hidden lg:block sticky top-[100px] self-start"
      id="report-toc"
    >
      <span className="text-xs font-semibold text-slate uppercase tracking-wider mb-4 block">
        Contents
      </span>
      <ul className="space-y-2 border-l border-sand-light pl-4">
        {toc.map((item, i) => (
          <li key={i}>
            <a
              href={`#section-${item.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}`}
              className={`text-sm transition-all duration-200 cursor-pointer block py-1 ${
                activeSection === i
                  ? "text-sage-dark font-semibold -ml-[1px] border-l-2 border-sage pl-3.5"
                  : "text-slate hover:text-charcoal"
              }`}
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
