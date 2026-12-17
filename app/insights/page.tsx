import type { Metadata } from "next";
import { InsightCounters } from "@/components/insight-counters";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SmoothScroll } from "@/components/smooth-scroll";
import { insightPanels } from "@/lib/insights-data";

export const metadata: Metadata = {
  title: "Insights | Campaign Results & Case Highlights | Mystic PR",
  description:
    "Campaign insights from Mystic PR — Iman Developers and HMB Homes influencer and launch results with measurable reach, engagement, and creator impact.",
  alternates: {
    canonical: "https://mysticpr.com/insights"
  }
};

export default function InsightsPage() {
  return (
    <>
      <SmoothScroll />
      <SiteHeader theme="dark" activeHref="/insights" />
      <main className="mpr-insights-page">
        <section className="mpr-insights-intro section">
          <div className="container">
            <span className="mpr-kicker mpr-kicker--light">INSIGHTS</span>
            <h1>Campaign results that moved the market</h1>
            <p>
              Selected launches where influencer storytelling, creator timing,
              and launch support translated into measurable attention.
            </p>
          </div>
        </section>

        {insightPanels.map((panel) => (
          <section key={panel.id} id={panel.id} className="mpr-insight-panel">
            <div className="container mpr-insight-panel__grid">
              <div className="mpr-insight-panel__copy">
                <p className="mpr-insight-panel__eyebrow">{panel.eyebrow}</p>
                <h2>{panel.title}</h2>
                <p className="mpr-insight-panel__summary">{panel.summary}</p>
                <InsightCounters stats={panel.stats} />
              </div>
              <div className="mpr-insight-panel__media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={panel.image} alt={panel.imageAlt} />
              </div>
            </div>
          </section>
        ))}
      </main>
      <SiteFooter />
    </>
  );
}
