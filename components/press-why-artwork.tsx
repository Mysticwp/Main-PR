import { pressPublications } from "@/lib/press-media-data";

const shots = [
  pressPublications[2],
  pressPublications[8],
  pressPublications[4],
  pressPublications[9],
  pressPublications[11],
  pressPublications[5]
];

export function PressWhyArtwork() {
  return (
    <div className="mpr-press-royal" aria-hidden="true">
      <div className="mpr-press-royal__frame">
        <div className="mpr-press-royal__glow" />
        <div className="mpr-press-royal__stage">
          {shots.map((item, index) => (
            <figure
              key={item.image}
              className={`mpr-press-royal__card mpr-press-royal__card--${index + 1}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt="" loading="lazy" />
              <span className="mpr-press-royal__tag">{item.name}</span>
            </figure>
          ))}
        </div>
        <div className="mpr-press-royal__badge">
          <strong>20+</strong>
          <span>UAE &amp; regional placements</span>
        </div>
      </div>
    </div>
  );
}
