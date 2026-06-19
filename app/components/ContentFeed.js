"use client";

import ContentCard from "./ContentCard";
import { motion, AnimatePresence } from "framer-motion";

export default function ContentFeed({ cards, filter }) {
  const filtered =
    filter === "All" ? cards : cards.filter((c) => c.tag === filter);

  return (
    <div 
      className="container-editorial" 
      id="content-feed" 
      style={{ paddingTop: "var(--space-block)", paddingBottom: "var(--space-section)" }}
    >
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-slate text-sm">
            No content matches this filter yet. Check back soon.
          </p>
        </div>
      ) : (
        <motion.div 
          layout="position"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((card, i) => (
              <motion.div
                key={card.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 15 }}
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94], delay: i * 0.03 }}
              >
                <ContentCard card={card} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
