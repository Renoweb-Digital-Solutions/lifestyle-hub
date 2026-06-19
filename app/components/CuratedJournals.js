"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, ArrowRight } from "lucide-react";

export default function CuratedJournals({ articles }) {
  // If no articles passed from WP, use high-end placeholders
  const displayArticles = articles && articles.length > 0 ? articles.slice(0, 4) : [
    {
      id: "ph1",
      slug: "#",
      title: { rendered: "The Neuroscience of Awe: How Natural Landscapes Restructure the Brain" },
      acf: { 
        banner_image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80&auto=format&fit=crop",
        author_name: "Dr. Elena Rostova",
        short_desc: "A deep dive into fMRI scans showing the deactivation of the default mode network during exposure to vast natural landscapes."
      },
      tag: "Academic"
    },
    {
      id: "ph2",
      slug: "#",
      title: { rendered: "The Death of the 9-to-5: Analyzing Remote Worker Cognitive Load" },
      acf: { 
        banner_image: "https://images.unsplash.com/photo-1522199755839-a2bacb67c546?w=800&q=80&auto=format&fit=crop",
        author_name: "Marcus Chen",
        short_desc: "Is asynchronous communication actually increasing our baseline cortisol? The data says yes."
      },
      tag: "Analytics"
    },
    {
      id: "ph3",
      slug: "#",
      title: { rendered: "Microdosing Sunlight: The Lux-Protocol for Seasonal Affective Disorder" },
      acf: { 
        banner_image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=800&q=80&auto=format&fit=crop",
        author_name: "Sarah Jenkins",
        short_desc: "Why brief, intense bursts of 10,000 lux light might be more effective than continuous low-level exposure."
      },
      tag: "Narrative"
    },
    {
      id: "ph4",
      slug: "#",
      title: { rendered: "Beyond Polyester: The Economics of Bio-Fabric in High Fashion" },
      acf: { 
        banner_image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80&auto=format&fit=crop",
        author_name: "Lydia Grant",
        short_desc: "Mushroom leather and algae knits are leaving the lab and entering the runway. Here's what it costs."
      },
      tag: "Branded"
    }
  ];

  return (
    <section className="bg-cream py-24" id="curated-journals">
      <div className="container-editorial">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-eyebrow mb-3 block">Editorial Depth</span>
            <h2 className="text-h2 text-charcoal font-[family-name:var(--font-fraunces)] leading-tight">
              Curated Journals & <br /> Deep Dives
            </h2>
          </div>
          <Link href="/research" className="flex items-center gap-2 text-sage font-bold uppercase tracking-wider text-sm hover:text-sage-dark transition-colors group pb-2">
            View All Research
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Asymmetrical Masonry-style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          {displayArticles.map((article, idx) => {
            // Logic for staggering grid sizes
            let colSpan = "md:col-span-4";
            let imageHeight = "aspect-[4/5]";
            
            if (idx === 0) {
              colSpan = "md:col-span-8";
              imageHeight = "aspect-[16/10]";
            } else if (idx === 3) {
              colSpan = "md:col-span-8 md:col-start-5"; // Offset the last large one
              imageHeight = "aspect-[16/9]";
            }

            const tag = article.tag || "Research";
            const image = article.acf?.banner_image;
            const author = article.acf?.author_name || "Editorial Team";
            const title = article.title?.rendered || "Research Article";
            const excerpt = article.acf?.short_desc || "";

            return (
              <motion.div
                key={article.id}
                className={`${colSpan} group cursor-pointer flex flex-col`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: (idx % 2) * 0.1 }}
              >
                <Link href={article.slug === "#" ? "#" : `/research/${article.slug}`}>
                  <div className={`relative w-full ${imageHeight} overflow-hidden rounded-[1.5rem] bg-sand-light/50 mb-6`}>
                    {image && (
                      <Image
                        src={image}
                        alt="Article hero"
                        fill
                        className="object-cover transition-transform duration-1000 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    )}
                    <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-500" />
                    
                    {/* Hover Arrow */}
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 shadow-sm">
                      <ArrowUpRight size={18} className="text-charcoal" />
                    </div>
                  </div>

                  <div className="flex flex-col flex-1 px-2">
                    <span className="text-xs font-bold text-sage uppercase tracking-wider mb-3">
                      {tag}
                    </span>
                    <h3 
                      className={`${idx === 0 || idx === 3 ? 'text-3xl' : 'text-2xl'} font-[family-name:var(--font-fraunces)] font-bold text-charcoal leading-snug mb-3 group-hover:text-sage transition-colors`}
                      dangerouslySetInnerHTML={{ __html: title }}
                    />
                    {excerpt && (
                      <p className="text-slate text-sm leading-relaxed line-clamp-2 mb-4">
                        {excerpt}
                      </p>
                    )}
                    <div className="mt-auto pt-4 border-t border-sand flex items-center justify-between text-xs font-semibold text-slate uppercase tracking-wide">
                      <span>{author}</span>
                      <span className="flex items-center gap-1"><Clock size={12}/> 8 min read</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
