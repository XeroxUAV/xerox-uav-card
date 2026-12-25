import { useState } from "react";
import { APPLICATIONS, type TerrainZoneId } from "@/data/content";
import { ArrowIcon, DigitalTerrainSvg, ExpandIcon, TechnicalIcon } from "@/components/Icons";
import type { LightboxSlide } from "@/components/Lightbox";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SectionHeading } from "@/components/SectionHeading";

interface ApplicationsProps {
  onOpenLightbox: (slides: LightboxSlide[], startIndex?: number) => void;
}

const APPLICATION_SLIDES: LightboxSlide[] = APPLICATIONS.map((app) => ({
  image: app.image,
  alt: app.imageAlt,
  title: `${app.title} · ${app.subtitle}`,
  category: app.english,
  description: app.description,
}));

export function Applications({ onOpenLightbox }: ApplicationsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeApp = APPLICATIONS[activeIndex];

  const handleSelectZone = (zone: TerrainZoneId) => {
    const targetIdx = APPLICATIONS.findIndex((app) => app.id === zone);
    if (targetIdx >= 0) setActiveIndex(targetIdx);
  };

  return (
    <section
      id="applications"
      className="section applications-section"
      aria-labelledby="applications-title"
    >
      <div className="shell">
        <SectionHeading
          index="04"
          eyebrow="INDUSTRIAL APPLICATIONS"
          id="applications-title"
          title={
            <>
              آسمان، برای <span className="accent">صنعت</span>
            </>
          }
          description="سناریوهای کاربرد ربات‌های پرنده برای پایش، نقشه‌برداری و تصمیم‌گیری دقیق‌تر."
        />

        <div className="application-shell" data-reveal>
          <div className="terrain-wrap">
            <DigitalTerrainSvg activeZone={activeApp.id} onSelectZone={handleSelectZone} />
            <span className="terrain-label mono" dir="ltr">
              XEROX / DIGITAL TERRAIN MODEL
            </span>
          </div>

          <div className="application-layout">
            <div className="application-selector" role="group" aria-label="انتخاب حوزه‌ی کاربردی">
              {APPLICATIONS.map((app, idx) => (
                <button
                  key={app.id}
                  type="button"
                  className="application-button"
                  aria-pressed={activeIndex === idx}
                  onClick={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                >
                  <span className="application-index mono" dir="ltr">
                    {app.index}
                  </span>
                  <span>
                    <strong>{app.title}</strong>
                    <small>{app.subtitle}</small>
                  </span>
                  <ArrowIcon className="application-arrow arrow-rtl" />
                </button>
              ))}
            </div>

            <div className="application-detail" aria-live="polite">
              <button
                type="button"
                className="application-visual photo-trigger"
                onClick={() => onOpenLightbox(APPLICATION_SLIDES, activeIndex)}
                aria-label={`بزرگ‌نمایی تصویر ${activeApp.title}`}
              >
                <ResponsiveImage
                  key={activeApp.id}
                  src={activeApp.image}
                  alt={activeApp.imageAlt}
                  width={activeApp.imageWidth}
                  height={activeApp.imageHeight}
                  sizes="(max-width: 900px) calc(100vw - 60px), 44vw"
                />
                <span className="photo-zoom-badge" aria-hidden="true">
                  <ExpandIcon />
                </span>
              </button>

              <div className="application-detail-header">
                <div>
                  <p className="eyebrow en" dir="ltr">
                    {activeApp.english}
                  </p>
                  <h3>
                    {activeApp.title} <span>· {activeApp.subtitle}</span>
                  </h3>
                </div>
                <div className="application-detail-icon">
                  <TechnicalIcon name={activeApp.icon} />
                </div>
              </div>

              <p className="application-detail-desc">{activeApp.description}</p>
              <ul>
                {activeApp.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>
          </div>

          <p className="application-note">
            این بخش سناریوهای کاربرد را نشان می‌دهد؛ اجرای پروژه‌های صنعتی با تعریف مشترک نیاز و
            دامنه‌ی همکاری آغاز می‌شود.
          </p>
        </div>
      </div>
    </section>
  );
}
