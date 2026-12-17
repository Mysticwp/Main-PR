export type InsightStat = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

export type InsightPanel = {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  stats: InsightStat[];
};

export const insightPanels: InsightPanel[] = [
  {
    id: "iman-developers",
    eyebrow: "Real estate · Jumeirah Village Circle · 2024 to 2026",
    title: "Iman Developers",
    summary:
      "For the One Sky Park launch we brought in Khalid Al Ameri, Alessia Sheglova and Saman Hayat Soomro. Their reels went up over three days in September 2024.",
    image: "/insights/iman-visual.webp",
    imageAlt: "Iman Developers One Sky Park tower visual",
    stats: [
      { value: 2.59, decimals: 2, suffix: "M", label: "views" },
      { value: 84.6, decimals: 1, suffix: "K", label: "engagements" },
      { value: 2024, suffix: "", label: "reshares" },
      { value: 3.27, decimals: 2, suffix: "%", label: "engagement rate" }
    ]
  },
  {
    id: "hmb-homes",
    eyebrow: "Real estate · Dubai · 2024 and 2025",
    title: "HMB Homes",
    summary:
      "We ran the influencer campaign for One Beverly in 2024. HMB came back for Beverly Grande in 2025, and this time we handled the launch event too.",
    image: "/insights/hmb-visual.webp",
    imageAlt: "HMB Homes development visual",
    stats: [
      {
        value: 1.39,
        decimals: 2,
        suffix: "M+",
        label: "views across both launches"
      },
      {
        value: 24,
        suffix: "K+",
        label: "likes and comments"
      },
      {
        value: 8,
        label: "creator collaborations"
      },
      {
        value: 3,
        label: "media partners at Beverly Grande"
      }
    ]
  }
];
