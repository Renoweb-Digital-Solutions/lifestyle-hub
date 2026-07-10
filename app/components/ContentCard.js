import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";

const tagStyles = {
  Analytics: "tag-analytics",
  Academic: "tag-academic",
  Narrative: "tag-narrative",
  Branded: "tag-branded",
};

export default function ContentCard({ card }) {
  return (
    <Link
      href={`/report/${card.reportId}`}
      className="group card cursor-pointer flex flex-col"
      id={`card-${card.id}`}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate/10 flex items-center justify-center">
        {typeof card.image === 'string' && card.image !== '' ? (
          <Image
            src={card.image}
            alt={card.headline || "Content image"}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <span className="text-slate/40 text-sm font-medium">No Image</span>
        )}
        <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-300" />

        {/* Arrow */}
        <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
          <ArrowUpRight size={14} className="text-charcoal" />
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="mb-3">
          <span className={`tag ${tagStyles[card.tag] || "tag-analytics"}`}>
            {card.tag}
          </span>
        </div>
        <h3 className="font-[family-name:var(--font-fraunces)] text-lg font-bold text-charcoal leading-snug mb-auto group-hover:text-sage-dark transition-colors duration-200">
          {card.headline}
        </h3>
        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-sand-light/60">
          <span className="text-xs text-slate">{card.footer}</span>
          {card.readTime && (
            <span className="flex items-center gap-1 text-xs text-slate ml-auto">
              <Clock size={12} />
              {card.readTime}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
