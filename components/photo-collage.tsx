type CollageItem = {
  src: string;
  alt: string;
};

type PhotoCollageProps = {
  items: CollageItem[];
  variant?: "about" | "talent" | "influencer" | "press";
  className?: string;
};

export function PhotoCollage({
  items,
  variant = "about",
  className = ""
}: PhotoCollageProps) {
  return (
    <div className={`mpr-collage mpr-collage--${variant} ${className}`.trim()}>
      {items.map((item, index) => (
        <figure key={`${item.src}-${index}`} className={`mpr-collage__item mpr-collage__item--${index + 1}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.src} alt={item.alt} loading="lazy" />
        </figure>
      ))}
    </div>
  );
}
