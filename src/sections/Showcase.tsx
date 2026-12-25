import { SHOWCASE_ITEMS } from "@/data/content";
import { ExpandIcon } from "@/components/Icons";
import type { LightboxSlide } from "@/components/Lightbox";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SectionHeading } from "@/components/SectionHeading";

interface ShowcaseProps {
  onOpenLightbox: (slides: LightboxSlide[], startIndex?: number) => void;
}

const SHOWCASE_SLIDES: LightboxSlide[] = SHOWCASE_ITEMS.map((item) => ({
  image: item.image,
  alt: item.alt,
  title: item.title,
  category: item.category,
  description: item.description,
}));

export function Showcase({ onOpenLightbox }: ShowcaseProps) {
  return (
    <section id="showcase" className="section showcase-section" aria-labelledby="showcase-title">
      <div className="shell">
        <SectionHeading
          index="05"
          eyebrow="PROJECTS & ENGINEERING"
          id="showcase-title"
          title={
            <>
              مستندات <span className="accent">مهندسی</span>
            </>
          }
          description="گالری‌ای از پلتفرم‌ها، سخت‌افزار و لحظه‌های عملی تیم؛ بدون ادعاهای اغراق‌آمیز."
        />

        <div className="gallery">
          {SHOWCASE_ITEMS.map((item, idx) => (
            <figure key={item.title} className="gallery-item" data-reveal>
              <button
                type="button"
                className="gallery-image photo-trigger"
                onClick={() => onOpenLightbox(SHOWCASE_SLIDES, idx)}
                aria-label={`مشاهده تصویر بزرگ ${item.title}`}
              >
                <ResponsiveImage
                  src={item.image}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 600px) calc(100vw - 30px), (max-width: 900px) 46vw, 42vw"
                />
                <span className="photo-zoom-badge" aria-hidden="true">
                  <ExpandIcon />
                </span>
              </button>
              <figcaption>
                <span className="gallery-index mono" dir="ltr">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="gallery-category en" dir="ltr">
                    {item.category}
                  </p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
