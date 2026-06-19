import Header from "@/app/components/Header";
import HeroSection from "@/app/components/HeroSection";
import QuadrantNav from "@/app/components/QuadrantNav";
import TrendingScroll from "@/app/components/TrendingScroll";
import CulturalShift from "@/app/components/CulturalShift";
import FeaturedProtocol from "@/app/components/FeaturedProtocol";
import CuratedJournals from "@/app/components/CuratedJournals";
import NewsletterCapture from "@/app/components/NewsletterCapture";
import Footer from "@/app/components/Footer";
import { getResearchArticles } from "@/lib/wp";

export default async function HomePage() {
  // Try to fetch latest articles, otherwise CuratedJournals uses its premium placeholders
  const latestArticles = await getResearchArticles().catch(() => []);

  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <QuadrantNav />
        <div className="divider container-editorial" />
        <TrendingScroll />
        
        {/* New Premium Sections */}
        <CulturalShift />
        <FeaturedProtocol />
        <CuratedJournals articles={latestArticles} />

        <NewsletterCapture />
      </main>
      <Footer />
    </>
  );
}
