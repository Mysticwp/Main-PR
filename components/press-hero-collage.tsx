import { pressPublications } from "@/lib/press-media-data";

const heroShots = [
  pressPublications[0],
  pressPublications[1],
  pressPublications[3],
  pressPublications[7],
  pressPublications[6]
];

export function PressHeroCollage() {
  return (
    <div className="mpr-press-hero-art" aria-hidden="true">
      <div className="mpr-press-hero-art__glow" />
      <div className="mpr-press-hero-art__stage">
        {heroShots.map((item, index) => (
          <figure
            key={item.image}
            className={`mpr-press-hero-art__card mpr-press-hero-art__card--${index + 1}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.image} alt="" loading={index < 2 ? "eager" : "lazy"} />
            <figcaption>{item.name}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
