import { getResearchArticles, getResearchTypes } from "@/lib/wp";
import ResearchFilter from "./ResearchFilter";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";

// Revalidate every 60 seconds (ISR)
export const revalidate = 60;

export const metadata = {
  title: "Research Articles — Lifestyle Research Hub",
  description: "Browse our latest research articles, data analytics, and cultural lifestyle shifts.",
};

export default async function ResearchListingPage({ searchParams }) {
  // In Next.js 15+, searchParams is a promise
  const resolvedSearchParams = await searchParams;
  const type = resolvedSearchParams.type || null;
  
  const articles = await getResearchArticles({ typeSlug: type });
  const types = await getResearchTypes();

  return (
    <>
      <Header />
      <main className="min-h-screen bg-cream pt-24 pb-20">
        <div className="container-editorial mb-8">
          <span className="text-eyebrow mb-3 block">Insights & Data</span>
          <h1 className="text-h1 mb-4">Research Articles</h1>
          <p className="text-body-lg text-slate max-w-2xl">
            Dive into our deep-dive research, analytics, and peer-reviewed protocols spanning nutrition, biohacking, and digital ecology.
          </p>
        </div>

        <ResearchFilter types={types} />

        <div className="container-editorial py-12">
          {articles.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-sand">
              <h3 className="text-xl font-[family-name:var(--font-fraunces)] text-charcoal mb-2">No articles found</h3>
              <p className="text-slate">We couldn't find any published research articles for this category yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => {
                const bannerImage = article.acf?.banner_image;
                const authorName = article.acf?.author_name;
                const shortDesc = article.acf?.short_desc;
                
                // Find the main category if assigned
                const typeTerms = article['research-type'] || [];
                const mainType = typeTerms.length > 0 ? types.find(t => t.id === typeTerms[0]) : null;

                return (
                  <Link
                    href={`/research/${article.slug}`}
                    key={article.id}
                    className="group flex flex-col h-full bg-white rounded-[1.5rem] overflow-hidden shadow-soft border border-sand hover:shadow-card hover:-translate-y-1 transition-all duration-300"
                  >
                    {/* Image Area */}
                    <div className="relative aspect-[4/3] bg-sand-light/30">
                      {bannerImage && (
                        <Image
                          src={bannerImage}
                          alt={article.title.rendered}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      )}
                      {mainType && (
                        <div className="absolute top-4 left-4 z-20">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-charcoal bg-white/90 backdrop-blur-md shadow-sm">
                            {mainType.name}
                          </span>
                        </div>
                      )}
                    </div>
                    
                    {/* Content Area */}
                    <div className="p-6 flex flex-col flex-grow">
                      <h3
                        className="font-[family-name:var(--font-fraunces)] text-xl font-bold text-charcoal mb-3 group-hover:text-sage-dark transition-colors line-clamp-2"
                        dangerouslySetInnerHTML={{ __html: article.title.rendered }}
                      />
                      {shortDesc && (
                        <p className="text-sm text-slate leading-relaxed line-clamp-3 mb-5">
                          {shortDesc}
                        </p>
                      )}
                      
                      <div className="mt-auto pt-4 border-t border-sand-light flex items-center justify-between text-xs font-semibold text-slate uppercase tracking-wide">
                        <span>{authorName || 'Editorial Team'}</span>
                        <span className="text-sage group-hover:text-sage-dark transition-colors">Read Article &rarr;</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
