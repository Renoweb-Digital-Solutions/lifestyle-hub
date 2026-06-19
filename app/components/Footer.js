import Link from "next/link";
import { topics } from "@/app/data/topics";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-sand-light pt-15 pb-8" id="site-footer">
      <div className="container-editorial py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4 cursor-pointer group">
              <div className="w-8 h-8 rounded-full bg-cream flex items-center justify-center group-hover:bg-sage transition-colors duration-250">
                <span className="text-charcoal text-xs font-bold font-[family-name:var(--font-fraunces)] group-hover:text-white transition-colors duration-250">
                  L
                </span>
              </div>
              <span className="text-cream font-[family-name:var(--font-fraunces)] text-lg font-bold tracking-tight">
                Lifestyle Hub
              </span>
            </Link>
            <p className="text-sm text-sand/70 leading-relaxed max-w-xs">
              Rigorous lifestyle research and cultural data.
              Built for the curious and the intentional.
            </p>
          </div>

          {/* Topics */}
          <div>
            <h4 className="text-eyebrow !text-sand/50 mb-4 text-xs">Topics</h4>
            <ul className="space-y-2.5">
              {topics.map((topic) => (
                <li key={topic.slug}>
                  <Link
                    href={`/topics/${topic.slug}`}
                    className="text-sm text-sand-light/80 hover:text-cream transition-colors duration-200 cursor-pointer"
                  >
                    {topic.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-eyebrow !text-sand/50 mb-4 text-xs">Explore</h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/analytics"
                  className="text-sm text-sand-light/80 hover:text-cream transition-colors duration-200 cursor-pointer"
                >
                  Analytics Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/"
                  className="text-sm text-sand-light/80 hover:text-cream transition-colors duration-200 cursor-pointer"
                >
                  Trending Reports
                </Link>
              </li>
              <li>
                <Link
                  href="/"
                  className="text-sm text-sand-light/80 hover:text-cream transition-colors duration-200 cursor-pointer"
                >
                  Methodology
                </Link>
              </li>
              <li>
                <Link
                  href="/"
                  className="text-sm text-sand-light/80 hover:text-cream transition-colors duration-200 cursor-pointer"
                >
                  About the Collective
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-eyebrow !text-sand/50 mb-4 text-xs">Legal</h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/"
                  className="text-sm text-sand-light/80 hover:text-cream transition-colors duration-200 cursor-pointer"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/"
                  className="text-sm text-sand-light/80 hover:text-cream transition-colors duration-200 cursor-pointer"
                >
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link
                  href="/"
                  className="text-sm text-sand-light/80 hover:text-cream transition-colors duration-200 cursor-pointer"
                >
                  Cookie Preferences
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-sand/50">
            © 2026 Lifestyle Research Hub. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-xs text-sand/50 hover:text-cream transition-colors duration-200 cursor-pointer"
            >
              Instagram
            </a>
            <a
              href="#"
              className="text-xs text-sand/50 hover:text-cream transition-colors duration-200 cursor-pointer"
            >
              LinkedIn
            </a>
            <a
              href="#"
              className="text-xs text-sand/50 hover:text-cream transition-colors duration-200 cursor-pointer"
            >
              Newsletter
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
