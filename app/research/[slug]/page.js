import { getResearchArticleBySlug, getResearchArticles } from "@/lib/wp";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";

export const revalidate = 60; // ISR

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const article = await getResearchArticleBySlug(resolvedParams.slug);
  
  if (!article) {
    return { title: 'Article Not Found' };
  }
  
  return {
    title: `${article.title.rendered} — Lifestyle Research Hub`,
    description: article.acf?.short_desc || "Read the full research article.",
  };
}

export async function generateStaticParams() {
  const articles = await getResearchArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default async function ResearchArticlePage({ params }) {
  const resolvedParams = await params;
  const article = await getResearchArticleBySlug(resolvedParams.slug);

  if (!article) {
    notFound();
  }

  const {
    banner_image,
    short_desc,
    article: contentHTML,
    author_name,
    author_designation,
    author_image,
    date_of_
  } = article.acf || {};

  // Format YYYYMMDD to readable date
  let formattedDate = null;
  if (date_of_ && date_of_.length === 8) {
    const year = parseInt(date_of_.substring(0, 4), 10);
    const month = parseInt(date_of_.substring(4, 6), 10) - 1;
    const day = parseInt(date_of_.substring(6, 8), 10);
    formattedDate = new Date(year, month, day).toLocaleDateString('en-US', { 
      year: 'numeric', month: 'long', day: 'numeric' 
    });
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-cream pt-24 pb-20">
        <article className="container-editorial">
          
          <div className="mb-8 max-w-3xl mx-auto">
            <Link href="/research" className="inline-flex items-center text-sm font-semibold text-charcoal hover:text-sage-dark transition-colors mb-8">
              &larr; Back to Research
            </Link>
            
            <h1 
              className="text-h1 mb-6"
              dangerouslySetInnerHTML={{ __html: article.title.rendered }}
            />
            
            {short_desc && (
              <p className="text-body-lg text-slate leading-relaxed mb-8">
                {short_desc}
              </p>
            )}

            {/* Author Info */}
            <div className="flex items-center gap-4 py-6 border-y border-sand-light mb-10">
              {author_image && (
                <div className="relative w-12 h-12 rounded-full overflow-hidden bg-sand">
                  <Image
                    src={author_image}
                    alt={author_name || 'Author'}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
              )}
              <div>
                <p className="font-semibold text-charcoal">{author_name || 'Editorial Team'}</p>
                <div className="text-xs text-slate flex items-center gap-2">
                  <span>{author_designation || 'Researcher'}</span>
                  {formattedDate && (
                    <>
                      <span>&bull;</span>
                      <span>{formattedDate}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Banner Image */}
          {banner_image && (
            <div className="relative w-full aspect-[21/9] md:aspect-[2.5/1] rounded-[2rem] overflow-hidden shadow-soft mb-16 max-w-5xl mx-auto bg-sand-light/30">
              <Image
                src={banner_image}
                alt={article.title.rendered}
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 1024px"
                priority
              />
            </div>
          )}

          {/* Article Content */}
          <div className="container-editorial">
            <div className="max-w-3xl mx-auto bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-sand">
              {contentHTML ? (
                <div 
                  className="prose prose-lg prose-slate max-w-none 
                             prose-headings:font-[family-name:var(--font-fraunces)] prose-headings:text-charcoal
                             prose-a:text-sage-dark hover:prose-a:text-sage
                             prose-img:rounded-xl prose-img:mx-auto prose-img:w-full prose-img:my-12"
                  dangerouslySetInnerHTML={{ 
                    __html: contentHTML
                      // 1. Remove WP thumbnail sizing (-300x300) from image URLs to load high-res originals
                      .replace(/-\d+x\d+(?=\.[a-z]{3,4})/gi, '')
                      // 2. Remove hardcoded width and height attributes so images expand to container width
                      .replace(/<img[^>]*>/g, (img) => img.replace(/\s(width|height)="[^"]*"/g, '')) 
                  }}
                />
            ) : (
              <p className="text-slate italic">Content coming soon...</p>
            )}
          </div>
        </div>
      </article>
    </main>
    <Footer />
  </>
);
}
