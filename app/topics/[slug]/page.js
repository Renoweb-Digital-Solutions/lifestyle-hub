import { notFound } from "next/navigation";
import { topics, getTopicBySlug, getAllSlugs } from "@/app/data/topics";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import NicheHero from "@/app/components/NicheHero";
import TopicContent from "./TopicContent";
import { getResearchArticles, getResearchTypes } from "@/lib/wp";

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);
  if (!topic) return {};
  return {
    title: `${topic.title} — Lifestyle Research Hub`,
    description: topic.subtitle,
  };
}

export default async function TopicPage({ params, searchParams }) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const type = resolvedSearchParams.type || null;
  const topic = getTopicBySlug(slug);

  if (!topic) {
    notFound();
  }

  const articles = await getResearchArticles({ categorySlug: slug, typeSlug: type });
  const types = await getResearchTypes();

  return (
    <>
      <Header />
      <main className="flex-1">
        <NicheHero topic={topic} />
        <TopicContent topic={topic} articles={articles} types={types} />
      </main>
      <Footer />
    </>
  );
}
