"use client";

import { useEffect, useRef, useState } from "react";
import type { InsightStat } from "@/lib/insights-data";

function formatValue(value: number, decimals = 0) {
  if (decimals > 0) {
    return value.toFixed(decimals);
  }
  return Math.round(value).toLocaleString("en-US");
}

function StatCounter({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  label,
  active
}: InsightStat & { active: boolean }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) {
      setDisplay(0);
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    const duration = 1400;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, value]);

  return (
    <div className="mpr-insight-stat">
      <strong>
        {prefix}
        {formatValue(display, decimals)}
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  );
}

export function InsightCounters({ stats }: { stats: InsightStat[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="mpr-insight-stats">
      {stats.map((stat) => (
        <StatCounter key={stat.label} {...stat} active={active} />
      ))}
    </div>
  );
}
