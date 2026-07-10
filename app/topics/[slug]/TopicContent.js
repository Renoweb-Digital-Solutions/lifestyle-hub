"use client";

import { useState } from "react";
import FilterBar from "@/app/components/FilterBar";
import ContentFeed from "@/app/components/ContentFeed";

export default function TopicContent({ topic, articles, types }) {
  const [toggleActive, setToggleActive] = useState(false);

  // Map WP articles to the format expected by ContentCard
  const mappedCards = articles.map(article => {
    const typeTerms = article['research-type'] || [];
    const mainType = typeTerms.length > 0 ? types.find(t => t.id === typeTerms[0]) : null;

    return {
      id: article.id,
      image: typeof article.acf?.banner_image === 'string' 
        ? article.acf.banner_image 
        : (article.acf?.banner_image?.url || ''),
      headline: article.title.rendered,
      tag: mainType ? mainType.name : 'Analytics',
      readTime: '',
      footer: article.acf?.author_name || 'Editorial Team',
      reportId: `../research/${article.slug}` // Route to actual research article
    };
  });

  return (
    <>
      <FilterBar
        accentColor={topic.accentColor}
        toggleLabel={topic.toggleLabel}
        types={types}
        basePath={`/topics/${topic.slug}`}
        toggleActive={toggleActive}
        onToggle={() => setToggleActive(!toggleActive)}
      />
      <ContentFeed cards={mappedCards} filter="All" />
    </>
  );
}
