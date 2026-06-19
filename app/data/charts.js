export const chartData = {
  deepSleepByAge: {
    title: "Average Deep Sleep Duration by Age Group",
    subtitle: "Population benchmark data from 12,000+ wearable users",
    xLabel: "Age Group",
    yLabel: "Deep Sleep (minutes)",
    unit: "min",
    data: [
      { label: "18–24", value: 105, color: "#7A8B6F" },
      { label: "25–34", value: 92, color: "#7A8B6F" },
      { label: "35–44", value: 78, color: "#C67B5C" },
      { label: "45–54", value: 65, color: "#C67B5C" },
      { label: "55–64", value: 54, color: "#B5651D" },
      { label: "65+", value: 47, color: "#B5651D" },
    ],
    maxValue: 120,
  },
  supplementEfficacy: {
    title: "Supplement Biomarker Impact Over 90 Days",
    subtitle: "Measured blood panel improvement from daily supplementation",
    xLabel: "Supplement",
    yLabel: "Biomarker Improvement (%)",
    unit: "%",
    data: [
      { label: "Vitamin D3", value: 34, color: "#C4A76C" },
      { label: "Omega-3", value: 28, color: "#7BA3A3" },
      { label: "Creatine", value: 22, color: "#6B8FA3" },
      { label: "Magnesium", value: 19, color: "#7A8B6F" },
      { label: "Zinc", value: 15, color: "#C67B5C" },
      { label: "B-Complex", value: 12, color: "#6B5FA3" },
    ],
    maxValue: 40,
  },
  screenTimeVsHR: {
    title: "Recreational Screen-Time vs. Resting Heart Rate",
    subtitle: "Cohort study: 2,400 participants over 12 weeks",
    xLabel: "Daily Screen Time (hours)",
    yLabel: "Resting HR (BPM)",
    unit: "BPM",
    data: [
      { label: "1h", value: 58, color: "#7A8B6F" },
      { label: "2h", value: 60, color: "#7A8B6F" },
      { label: "3h", value: 62, color: "#7A8B6F" },
      { label: "4h", value: 64, color: "#C67B5C" },
      { label: "5h", value: 67, color: "#C67B5C" },
      { label: "6h", value: 71, color: "#B5651D" },
      { label: "7h+", value: 76, color: "#B5651D" },
    ],
    maxValue: 85,
  },
  circadianAlignment: {
    title: "Circadian Rhythm Alignment Score by Wake Time",
    subtitle: "Optimal alignment measured via core body temperature curves",
    xLabel: "Wake Time",
    yLabel: "Alignment Score",
    unit: "/100",
    data: [
      { label: "5 AM", value: 72, color: "#6B5FA3" },
      { label: "6 AM", value: 91, color: "#7A8B6F" },
      { label: "7 AM", value: 88, color: "#7A8B6F" },
      { label: "8 AM", value: 79, color: "#C67B5C" },
      { label: "9 AM", value: 65, color: "#C67B5C" },
      { label: "10 AM", value: 48, color: "#B5651D" },
    ],
    maxValue: 100,
  },
};

export const demographicLabels = ["Gen Z", "Millennial", "Gen X", "Boomer"];

export const lifestyleTags = {
  nutrition: ["Glucose Sequencing", "Fermentation Chemistry", "Macronutrient Ratios", "Supplement Efficacy", "Plant-Based Scaling"],
  biohacking: ["Circadian Alignment", "Thermal Exposure Metrics", "VO2 Max Tracking", "Recovery Protocols"],
  sleep: ["Deep Sleep Duration", "REM Architecture", "Caffeine Metabolism", "Napping Protocols"],
  digital: ["Screen-Time Thresholds", "Dopamine Regulation", "Notification Impact", "Focus Metrics"],
};

export const frequencyLabels = ["Daily Ritual", "Weekly Habit", "Seasonal / Occasional"];
