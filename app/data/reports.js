export const reports = [
  {
    id: "sourdough-microclimate",
    topicSlug: "nutritional-architecture",
    breadcrumb: ["Lifestyle Vault", "Cooking Science", "Narrative"],
    headline: "The Anatomy of Crumb: Engineering the Perfect Sourdough Hydration Ratio",
    metaAuthor: "The Culinary Lab",
    metaReadTime: "11 Min Read",
    metaDate: "Published June 12, 2026",
    heroImage: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1920&q=80&auto=format&fit=crop",
    actions: ["Save Protocol", "Share Briefing", "Print Blueprint"],
    coreInsight: {
      title: "The Core Protocol",
      metric: "An 78% hydration level combined with a strict 4-hour bulk fermentation at 26°C yields the optimal balance between open crumb architecture and dough structural integrity.",
      takeaway: "Increasing hydration past 80% without professional flour blends results in a 14% higher risk of structural collapse during the bake phase.",
    },
    tableOfContents: [
      "Flour Hydration Data",
      "Fermentation Pacing",
      "Oven-Spring Variables",
      "Complete Recipe Blueprint",
    ],
    sections: [
      {
        id: "flour-hydration",
        title: "Flour Hydration Data",
        content: "The relationship between flour protein content and water absorption capacity is non-linear. High-extraction bread flours (12–14% protein) demonstrate a hydration ceiling at approximately 82%, beyond which gluten network integrity degrades exponentially. Our laboratory analysis of 47 artisan flour samples reveals that stone-milled heritage wheats absorb 6–8% more water than roller-milled equivalents at identical protein levels, suggesting that particle size distribution—not protein alone—is the primary driver of hydration capacity.\n\nWe mapped hydration levels from 65% to 85% across three flour categories: commercial bread flour (King Arthur), heritage stone-ground (Anson Mills), and high-extraction regional blends (Cairnspring Mills). The resulting crumb architecture was photographed at 40x magnification and analyzed for alveolar distribution using open-source image processing.",
        callout: {
          label: "Key Parameter",
          items: [
            { key: "Optimal Hydration", value: "78%" },
            { key: "Protein Target", value: "12.5–13.5%" },
            { key: "Absorption Delta", value: "+6–8% (stone vs. roller)" },
          ],
        },
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1200&q=80&auto=format&fit=crop",
      },
      {
        id: "fermentation-pacing",
        title: "Fermentation Pacing",
        content: "Bulk fermentation duration is the single most impactful variable in crumb structure development. Our controlled trials at 24°C, 26°C, and 28°C ambient temperatures reveal that the 26°C window produces the most consistent results across all hydration levels tested. At this temperature, a 4-hour bulk fermentation with fold intervals at 30-minute marks during the first 2 hours produced a 23% improvement in crumb openness compared to a passive 4-hour bulk.\n\nThe folding protocol matters considerably. Coil folds at 30-minute intervals during hours 1–2, transitioning to lamination at the 2.5-hour mark, creates a layered gluten structure that supports larger alveolar pockets without sacrificing structural integrity. Temperature deviations of ±2°C from the 26°C target require proportional adjustments: +1°C shortens optimal bulk by approximately 20 minutes, while -1°C extends it by 25 minutes.",
        callout: {
          label: "Fermentation Protocol",
          items: [
            { key: "Target Temperature", value: "26°C ± 1°C" },
            { key: "Bulk Duration", value: "4 hours" },
            { key: "Fold Schedule", value: "30 min intervals (first 2 hrs)" },
            { key: "Lamination", value: "At 2.5 hour mark" },
          ],
        },
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=1200&q=80&auto=format&fit=crop",
      },
      {
        id: "oven-spring",
        title: "Oven-Spring Variables",
        content: "Oven spring—the dramatic rise that occurs in the first 10–15 minutes of baking—is determined by three controllable factors: initial oven temperature, steam delivery method, and scoring depth. Our testing across 120 bakes reveals that a 260°C preheat with a cast-iron Dutch oven produces the most reliable oven spring, achieving an average 42% volume increase in the first 12 minutes.\n\nScoring depth matters more than pattern. Cuts at a 35-degree angle, penetrating 8–10mm into the dough surface, create a controlled weak point that directs expansion. Deeper cuts risk deflation; shallower cuts produce \"blow-outs\" at random stress points along the dough surface.",
        callout: {
          label: "Baking Parameters",
          items: [
            { key: "Preheat Temperature", value: "260°C" },
            { key: "Steam Method", value: "Dutch oven (lid on 20 min)" },
            { key: "Score Angle", value: "35° at 8–10mm depth" },
            { key: "Volume Increase", value: "~42% in first 12 min" },
          ],
        },
        image: "https://images.unsplash.com/photo-1549931319-a545753467c8?w=1200&q=80&auto=format&fit=crop",
      },
      {
        id: "recipe-blueprint",
        title: "Complete Recipe Blueprint",
        content: "The following protocol synthesizes our laboratory findings into a reproducible home-kitchen format. This blueprint has been tested across 30 home bakers with varying experience levels, achieving a 91% success rate for open-crumb sourdough with optimal crust development.\n\nThe key insight: precision in temperature and timing matters more than technique refinement. A baker who maintains strict 26°C bulk temperature with accurate timing will outperform an experienced baker working in an uncontrolled environment.",
        callout: {
          label: "Master Recipe",
          items: [
            { key: "Bread Flour", value: "450g (12.5%+ protein)" },
            { key: "Whole Wheat", value: "50g (stone-ground)" },
            { key: "Water", value: "390g (78% hydration)" },
            { key: "Starter", value: "90g (100% hydration, peak activity)" },
            { key: "Salt", value: "10g (2% baker's percentage)" },
          ],
        },
        image: "https://images.unsplash.com/photo-1586444248879-bc604bc77ddd?w=1200&q=80&auto=format&fit=crop",
      },
    ],
    branded: {
      partner: "Cairnspring Mills",
      copy: "This research was conducted in collaboration with Cairnspring Mills, adhering strictly to our independent scientific testing standards.",
    },
    recommendations: [
      {
        tag: "Analytics",
        headline: "Glucose Spiking & Grain Sequencing",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80&auto=format&fit=crop",
        readTime: "8 min",
        reportId: "glucose-spiking",
      },
      {
        tag: "Academic",
        headline: "The Gut Microbiome & Wild Yeasts",
        image: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600&q=80&auto=format&fit=crop",
        readTime: "14 min",
        reportId: "maillard-reaction",
      },
      {
        tag: "Narrative",
        headline: "The Sleep Schedules of Artisanal Bakers",
        image: "https://images.unsplash.com/photo-1495364141860-b0d03eccd065?w=600&q=80&auto=format&fit=crop",
        readTime: "10 min",
        reportId: "baker-sleep",
      },
    ],
  },
  {
    id: "dopamine-deficit",
    topicSlug: "digital-wellness",
    breadcrumb: ["Home", "Digital Wellness", "Analytics"],
    headline: "The Dopamine Deficit: Mapping Screen-Time Against Resting Heart Rate",
    metaAuthor: "The Behavioral Team",
    metaReadTime: "9 Min Read",
    metaDate: "Published June 1, 2026",
    heroImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1920&q=80&auto=format&fit=crop",
    actions: ["Save to Profile", "Share", "Listen to Audio Version"],
    coreInsight: {
      title: "The Core Insight",
      metric: "Limiting social media consumption to 30-minute batched windows twice a day correlates with a 12% drop in resting cortisol levels over a 4-week period.",
      takeaway: "Participants who eliminated push notifications entirely showed an additional 8% improvement in self-reported focus scores compared to those who simply reduced screen time.",
    },
    tableOfContents: [
      "Screen-Time Baselines",
      "Heart Rate Variability Data",
      "Cortisol Response Patterns",
      "The Digital Detox Protocol",
    ],
    sections: [
      {
        id: "screen-time-baselines",
        title: "Screen-Time Baselines",
        content: "Our cohort of 2,400 participants across four age demographics (18–25, 26–35, 36–50, 50+) reported average daily screen time ranging from 4.2 hours (50+) to 7.8 hours (18–25). These figures include both productive and recreational use, tracked via device-level screen time APIs over a 12-week observation period.\n\nThe critical finding: the relationship between screen time and physiological stress markers is not linear. A threshold effect emerges at approximately 5.5 hours of daily non-productive screen time, beyond which resting heart rate elevates by an average of 4.2 BPM and heart rate variability decreases by 11%.",
        callout: {
          label: "Threshold Data",
          items: [
            { key: "Critical Threshold", value: "5.5 hrs/day (non-productive)" },
            { key: "Heart Rate Impact", value: "+4.2 BPM above threshold" },
            { key: "HRV Decrease", value: "-11% above threshold" },
          ],
        },
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80&auto=format&fit=crop",
      },
      {
        id: "hrv-data",
        title: "Heart Rate Variability Data",
        content: "Heart rate variability (HRV) serves as a proxy for autonomic nervous system balance. Higher HRV indicates greater parasympathetic (rest-and-digest) dominance, while lower HRV suggests sympathetic (fight-or-flight) activation. Our data reveals a clear inverse correlation between recreational screen time and overnight HRV readings.\n\nParticipants who reduced recreational screen time by 40% over the 12-week period showed a mean HRV increase of 8.3ms (RMSSD), bringing many participants from below-average ranges into healthy population norms for their age group.",
        callout: {
          label: "HRV Improvement",
          items: [
            { key: "Mean HRV Gain", value: "+8.3ms RMSSD" },
            { key: "Reduction Required", value: "40% screen time decrease" },
            { key: "Observation Period", value: "12 weeks" },
          ],
        },
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80&auto=format&fit=crop",
      },
    ],
    branded: null,
    recommendations: [
      {
        tag: "Narrative",
        headline: "30 Days Without a Smartphone",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80&auto=format&fit=crop",
        readTime: "16 min",
        reportId: "digital-sabbatical",
      },
      {
        tag: "Academic",
        headline: "Melatonin Timing & Screen-Derived Blue Light",
        image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=600&q=80&auto=format&fit=crop",
        readTime: "13 min",
        reportId: "melatonin-timing",
      },
      {
        tag: "Analytics",
        headline: "The 4-Day Work Week & Cognitive Load",
        image: "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=600&q=80&auto=format&fit=crop",
        readTime: "9 min",
        reportId: "4-day-workweek",
      },
    ],
  },
];

export function getReportById(id) {
  return reports.find((r) => r.id === id);
}

export function getAllReportIds() {
  return reports.map((r) => r.id);
}
