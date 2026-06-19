import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import AnalyticsContent from "./AnalyticsContent";

export const metadata = {
  title: "Analytics Dashboard — Lifestyle Research Hub",
  description:
    "Interactive lifestyle data visualizations. Compare sleep patterns, supplement efficacy, screen-time impacts, and circadian alignment across demographics.",
};

export default function AnalyticsPage() {
  return (
    <>
      <Header />
      <main className="flex-1 pt-[72px]">
        {/* Hero */}
        <section
          className="container-editorial text-center"
          style={{ paddingTop: "var(--space-section)", paddingBottom: "var(--space-block)" }}
        >
          <span className="text-eyebrow mb-3 block">Interactive Data</span>
          <h1 className="text-display max-w-3xl mx-auto mb-4">
            Analytics &amp; Routines
          </h1>
          <p className="text-body-lg text-slate max-w-xl mx-auto leading-relaxed">
            Beautiful, scannable data translating lifestyle choices into
            actionable insights. Compare your habits against broader
            demographic sets.
          </p>
        </section>

        <AnalyticsContent />
      </main>
      <Footer />
    </>
  );
}
