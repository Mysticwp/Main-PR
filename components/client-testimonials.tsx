"use client";

import { useEffect, useState } from "react";
import { clientTestimonials } from "@/lib/testimonials-data";

type ClientTestimonialsProps = {
  title?: string;
  kicker?: string;
};

export function ClientTestimonials({
  title = "What our clients say",
  kicker = "CLIENT VOICES"
}: ClientTestimonialsProps) {
  const [active, setActive] = useState(0);
  const total = clientTestimonials.length;
  const item = clientTestimonials[active];

  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, 7000);
    return () => window.clearInterval(id);
  }, [total]);

  const companyTitle = item.project
    ? `${item.company} | ${item.project}`
    : item.company;

  return (
    <section className="mpr-testimonials section bg-white" aria-label="Client testimonials">
      <div className="container">
        <div className="mpr-testimonials__head">
          <div>
            <span className="mpr-kicker">{kicker}</span>
            <h2 className="mpr-section-title">{title}</h2>
          </div>
          <div className="mpr-testimonials__nav">
            <button
              type="button"
              className="mpr-testimonials__arrow"
              aria-label="Previous testimonial"
              onClick={() => setActive((prev) => (prev - 1 + total) % total)}
            >
              ←
            </button>
            <button
              type="button"
              className="mpr-testimonials__arrow"
              aria-label="Next testimonial"
              onClick={() => setActive((prev) => (prev + 1) % total)}
            >
              →
            </button>
          </div>
        </div>

        <article className="mpr-testimonials__panel" key={item.company + item.project}>
          <p className="mpr-testimonials__company">{companyTitle}</p>
          <p className="mpr-testimonials__tags">{item.tags.join(" · ")}</p>
          <blockquote className="mpr-testimonials__quote">
            “{item.quote}”
          </blockquote>
          <cite className="mpr-testimonials__cite">
            — {item.name}, {item.role}
          </cite>
        </article>

        <div className="mpr-testimonials__dots" role="tablist" aria-label="Testimonials">
          {clientTestimonials.map((entry, index) => (
            <button
              key={`${entry.company}-${entry.project || "main"}`}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={`${entry.company} testimonial`}
              className={index === active ? "is-active" : undefined}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
