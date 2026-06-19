import { Info } from "lucide-react";

export default function BrandedDisclaimer({ branded }) {
  if (!branded) return null;

  return (
    <div
      className="flex items-start gap-3 bg-oat/60 border border-sand-light rounded-xl p-4 my-6"
      id="branded-disclaimer"
    >
      <Info size={16} className="text-warm-clay shrink-0 mt-0.5" />
      <p className="text-xs text-charcoal-light leading-relaxed">
        <span className="font-semibold text-warm-clay">Curated Partnership:</span>{" "}
        {branded.copy}
      </p>
    </div>
  );
}
