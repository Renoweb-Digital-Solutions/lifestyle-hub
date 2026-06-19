export default function InsightBox({ insight }) {
  return (
    <div
      className="relative bg-oat border border-sand rounded-2xl p-6 md:p-8 my-8"
      id="insight-box"
    >
      {/* Accent bar */}
      <div className="absolute top-0 left-8 right-8 h-0.5 bg-gradient-to-r from-sage via-sage-light to-transparent rounded-full" />

      <h3 className="font-[family-name:var(--font-fraunces)] text-xl font-bold text-charcoal mb-4 mt-1">
        {insight.title}
      </h3>

      <div className="space-y-4">
        <div>
          <span className="text-eyebrow !text-sage-dark !text-xs mb-1 block">
            The Metric
          </span>
          <p className="text-body-lg text-charcoal leading-relaxed font-medium">
            {insight.metric}
          </p>
        </div>

        <div className="border-t border-sand-light pt-4">
          <span className="text-eyebrow !text-terracotta !text-xs mb-1 block">
            The Takeaway
          </span>
          <p className="text-sm text-charcoal-light leading-relaxed">
            {insight.takeaway}
          </p>
        </div>
      </div>
    </div>
  );
}
