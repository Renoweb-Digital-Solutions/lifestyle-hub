import { notFound } from "next/navigation";
import Image from "next/image";
import { reports, getReportById, getAllReportIds } from "@/app/data/reports";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import ReadingProgress from "@/app/components/ReadingProgress";
import InsightBox from "@/app/components/InsightBox";
import BrandedDisclaimer from "@/app/components/BrandedDisclaimer";
import LeadGate from "@/app/components/LeadGate";
import RecommendationGrid from "@/app/components/RecommendationGrid";
import ReportSidebar from "./ReportSidebar";
import ReportHero from "@/app/components/ReportHero";

export async function generateStaticParams() {
  return getAllReportIds().map((id) => ({ id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const report = getReportById(id);
  if (!report) return {};
  return {
    title: `${report.headline} — Lifestyle Research Hub`,
    description: report.coreInsight.metric.slice(0, 155),
  };
}

export default async function ReportPage({ params }) {
  const { id } = await params;
  const report = getReportById(id);

  if (!report) {
    notFound();
  }

  return (
    <>
      <Header />
      <ReadingProgress />
      <main className="flex-1">
        <ReportHero report={report} />

        {/* Content Area */}
        <div className="container-editorial" style={{ paddingTop: "var(--space-block)", paddingBottom: "var(--space-block)" }}>
          {/* Branded Disclaimer */}
          <BrandedDisclaimer branded={report.branded} />

          {/* Core Insight */}
          <InsightBox insight={report.coreInsight} />

          {/* Main Content with Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-12 mt-8">
            {/* Sidebar — Table of Contents */}
            <ReportSidebar toc={report.tableOfContents} />

            {/* Content Body */}
            <article className="min-w-0" id="report-body">
              {report.sections.map((section, i) => (
                <section
                  key={section.id}
                  id={`section-${section.id}`}
                  className="mb-12"
                >
                  <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-bold text-charcoal mb-5">
                    {section.title}
                  </h2>

                  {section.image && (
                    <div className="relative aspect-[16/9] rounded-xl overflow-hidden mb-6">
                      <Image
                        src={section.image}
                        alt={section.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 800px"
                      />
                    </div>
                  )}

                  {section.content.split("\n\n").map((paragraph, pi) => (
                    <p
                      key={pi}
                      className="text-charcoal-light leading-[1.85] mb-5 text-[15px]"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {/* Callout Box */}
                  {section.callout && (
                    <div className="bg-oat border border-sand rounded-xl p-5 md:p-6 my-6">
                      <span className="text-eyebrow !text-xs mb-3 block">
                        {section.callout.label}
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {section.callout.items.map((item) => (
                          <div key={item.key} className="flex items-baseline gap-2">
                            <span className="text-xs text-slate shrink-0 w-32">
                              {item.key}
                            </span>
                            <span className="text-sm font-bold text-charcoal">
                              {item.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Lead gate after 2nd section */}
                  {i === 1 && <LeadGate />}

                  {/* Divider between sections */}
                  {i < report.sections.length - 1 && (
                    <div className="divider" />
                  )}
                </section>
              ))}
            </article>
          </div>
        </div>

        {/* Recommendations */}
        <RecommendationGrid recommendations={report.recommendations} />
      </main>
      <Footer />
    </>
  );
}
