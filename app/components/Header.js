"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, X, ChevronDown, Menu } from "lucide-react";
import { topics } from "@/app/data/topics";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        id="site-header"
        onMouseLeave={() => setMenuOpen(false)}
        className={`fixed top-0 left-0 right-0 z-[200] transition-all duration-300 border-b ${scrolled || menuOpen
          ? "bg-cream/95 backdrop-blur-md shadow-soft border-transparent"
          : "bg-cream/75 backdrop-blur-lg shadow-sm border-sand-light/40"
          }`}
      >
        <div className="container-editorial flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 cursor-pointer group"
            id="header-logo"
            onMouseEnter={() => setMenuOpen(false)}
          >
            <div className="w-8 h-8 rounded-full bg-charcoal flex items-center justify-center transition-colors duration-250 group-hover:bg-sage">
              <span className="text-cream text-xs font-bold font-[family-name:var(--font-fraunces)]">
                L
              </span>
            </div>
            <span className="text-charcoal font-[family-name:var(--font-fraunces)] text-lg font-bold tracking-tight hidden sm:block">
              Lifestyle Hub
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8" id="desktop-nav">
            <Link
              href="/"
              className="text-sm font-medium text-charcoal-light hover:text-charcoal transition-colors duration-200 cursor-pointer py-2"
              onMouseEnter={() => setMenuOpen(false)}
            >
              Explore Cultural Trends
            </Link>
            <button
              className="flex items-center gap-1 text-sm font-medium text-charcoal-light hover:text-charcoal transition-colors duration-200 cursor-pointer py-2"
              onMouseEnter={() => setMenuOpen(true)}
              onClick={() => setMenuOpen(!menuOpen)}
              id="topics-dropdown-btn"
            >
              Topics
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${menuOpen ? "rotate-180" : ""
                  }`}
              />
            </button>
            <Link
              href="/analytics"
              className="text-sm font-medium text-charcoal-light hover:text-charcoal transition-colors duration-200 cursor-pointer py-2"
              onMouseEnter={() => setMenuOpen(false)}
            >
              Methodology
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button
              className="w-9 h-9 rounded-full flex items-center justify-center text-charcoal-light hover:text-charcoal hover:bg-sand-light transition-all duration-200 cursor-pointer"
              onMouseEnter={() => setMenuOpen(false)}
              onClick={() => setSearchOpen(!searchOpen)}
              id="search-btn"
              aria-label="Search"
            >
              {searchOpen ? <X size={18} /> : <Search size={18} />}
            </button>
            <Link
              href="#newsletter"
              className="btn-primary hidden sm:inline-flex !py-2.5 !px-5 !text-xs"
              onMouseEnter={() => setMenuOpen(false)}
              id="join-cta"
            >
              Join the Collective
            </Link>
            <button
              className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center text-charcoal-light hover:text-charcoal hover:bg-sand-light transition-all duration-200 cursor-pointer"
              onClick={() => setMobileOpen(!mobileOpen)}
              id="mobile-menu-btn"
              aria-label="Menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div className="border-t border-sand-light bg-cream/98 animate-fade-in-down">
            <div className="container-editorial py-4">
              <input
                type="text"
                placeholder="Search topics, reports, and protocols..."
                className="input-field !rounded-xl !bg-white"
                autoFocus
                id="search-input"
              />
            </div>
          </div>
        )}

        {/* Mega Menu */}
        {menuOpen && (
          <div className="hidden lg:block border-t border-sand-light bg-cream/98 animate-fade-in-down">
            <div className="container-editorial py-12 lg:py-16">
              <div className="grid grid-cols-4 gap-x-8 gap-y-8 my-10">
                {topics.map((topic) => (
                  <Link
                    key={topic.slug}
                    href={`/topics/${topic.slug}`}
                    className="group p-6 rounded-2xl hover:bg-white hover:shadow-soft border border-transparent hover:border-sand-light/30 transition-all duration-300 cursor-pointer flex flex-col justify-between h-full min-h-[170px]"
                    onClick={() => setMenuOpen(false)}
                    id={`mega-menu-${topic.slug}`}
                  >
                    <div>
                      <div
                        className="w-8 h-8 rounded-lg mb-4 flex items-center justify-center"
                        style={{ backgroundColor: topic.accentBg }}
                      >
                        <div
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: topic.accentColor }}
                        />
                      </div>
                      <h4 className="text-sm font-semibold text-charcoal mb-1.5 font-[family-name:var(--font-sans)] group-hover:text-sage-dark transition-colors">
                        {topic.shortTitle}
                      </h4>
                      <p className="text-xs text-slate leading-relaxed line-clamp-2">
                        {topic.subtitle}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mega Menu backdrop */}
      {menuOpen && (
        <div
          className="mega-menu-backdrop"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[199] bg-cream pt-[72px] lg:hidden overflow-y-auto animate-fade-in">
          <nav className="container-editorial py-8 flex flex-col gap-2">
            <Link
              href="/"
              className="text-lg font-medium text-charcoal py-3 border-b border-sand-light cursor-pointer"
              onClick={() => setMobileOpen(false)}
            >
              Explore Cultural Trends
            </Link>
            <Link
              href="/analytics"
              className="text-lg font-medium text-charcoal py-3 border-b border-sand-light cursor-pointer"
              onClick={() => setMobileOpen(false)}
            >
              Methodology
            </Link>
            <div className="mt-4">
              <p className="text-eyebrow mb-4">Topics</p>
              <div className="grid grid-cols-1 gap-1">
                {topics.map((topic) => (
                  <Link
                    key={topic.slug}
                    href={`/topics/${topic.slug}`}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-white transition-all duration-200 cursor-pointer"
                    onClick={() => setMobileOpen(false)}
                  >
                    <div
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: topic.accentColor }}
                    />
                    <span className="text-sm font-medium text-charcoal">
                      {topic.shortTitle}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="#newsletter"
              className="btn-primary mt-6 justify-center"
              onClick={() => setMobileOpen(false)}
            >
              Join the Collective
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
