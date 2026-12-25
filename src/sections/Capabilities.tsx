import { CAPABILITIES } from "@/data/content";
import { ExpandIcon } from "@/components/Icons";
import type { LightboxSlide } from "@/components/Lightbox";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SectionHeading } from "@/components/SectionHeading";

interface CapabilitiesProps {
  onOpenLightbox: (slides: LightboxSlide[], startIndex?: number) => void;
}

const CAPABILITY_SLIDES: LightboxSlide[] = CAPABILITIES.map((item) => ({
  image: item.image,
  alt: item.imageAlt,
  title: item.title,
  category: item.english,
  description: item.description,
}));

export function Capabilities({ onOpenLightbox }: CapabilitiesProps) {
  return (
    <section
      id="capabilities"
      className="section capabilities-section"
      aria-labelledby="capabilities-title"
    >
      <div className="shell">
        <SectionHeading
          index="03"
          eyebrow="ENGINEERING CAPABILITIES"
          id="capabilities-title"
          title={
            <>
              از الکترونیک تا <span className="accent">پرواز</span>
            </>
          }
          description="شش حوزه‌ی مهندسی که در توسعه‌ی سامانه‌های هوایی به هم متصل می‌شوند."
        />

        <div className="capability-grid">
          {CAPABILITIES.map((item, idx) => {
            const isFeaturedWide = item.index === "06";
            const sizes = isFeaturedWide
              ? "(max-width: 900px) calc(100vw - 40px), 44vw"
              : item.index === "01" || item.index === "02"
                ? "(max-width: 600px) calc(100vw - 56px), (max-width: 900px) 46vw, 48vw"
                : "(max-width: 600px) calc(100vw - 56px), (max-width: 900px) 46vw, 31vw";

            return (
              <article
                key={item.index}
                className={`capability-card${isFeaturedWide ? " capability-card-wide" : ""}`}
                data-reveal
              >
                <div className="card-top">
                  <span className="capability-number mono" dir="ltr">
                    {item.index}
                  </span>
                  <span className="card-en en">{item.english}</span>
                </div>

                <div className={isFeaturedWide ? "capability-wide-body" : "capability-body"}>
                  <button
                    type="button"
                    className="capability-visual photo-trigger"
                    onClick={() => onOpenLightbox(CAPABILITY_SLIDES, idx)}
                    aria-label={`بزرگ‌نمایی تصویر ${item.title}`}
                  >
                    <ResponsiveImage
                      src={item.image}
                      alt={item.imageAlt}
                      width={item.imageWidth}
                      height={item.imageHeight}
                      sizes={sizes}
                    />
                    <span className="photo-zoom-badge" aria-hidden="true">
                      <ExpandIcon />
                    </span>
                  </button>

                  <div className="capability-copy">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <ul className="tag-list" aria-label="حوزه‌های تخصصی">
                      {item.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
