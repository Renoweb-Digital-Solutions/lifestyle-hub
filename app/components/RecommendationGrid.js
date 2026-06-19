import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";

const tagStyles = {
  Analytics: "tag-analytics",
  Academic: "tag-academic",
  Narrative: "tag-narrative",
  Branded: "tag-branded",
};

export default function RecommendationGrid({ recommendations }) {
  return (
    <section
      className="border-t border-sand-light"
      id="recommendations"
      style={{ paddingTop: "var(--space-block)", paddingBottom: "var(--space-section)" }}
    >
      <div className="container-editorial">
        <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-bold text-charcoal mb-8">
          Optimize Further
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recommendations.map((rec, i) => (
            <Link
              key={i}
              href={`/report/${rec.reportId}`}
              className="group card cursor-pointer"
              id={`rec-${i}`}
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={rec.image}
                  alt={rec.headline}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-300" />
              </div>
              <div className="p-5">
                <span className={`tag ${tagStyles[rec.tag] || "tag-analytics"} mb-2`}>
                  {rec.tag}
                </span>
                <h4 className="font-[family-name:var(--font-fraunces)] text-base font-bold text-charcoal group-hover:text-sage-dark transition-colors duration-200 mt-2 leading-snug">
                  {rec.headline}
                </h4>
                <div className="flex items-center gap-1 mt-3 text-xs text-slate">
                  <Clock size={12} />
                  {rec.readTime}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
