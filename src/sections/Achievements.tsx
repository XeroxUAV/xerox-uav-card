import { ACHIEVEMENTS } from "@/data/content";
import { ExpandIcon, LaurelIcon } from "@/components/Icons";
import type { LightboxSlide } from "@/components/Lightbox";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SectionHeading } from "@/components/SectionHeading";

interface AchievementsProps {
  onOpenLightbox: (slides: LightboxSlide[], startIndex?: number) => void;
}

const ACHIEVEMENT_SLIDES: LightboxSlide[] = ACHIEVEMENTS.map((award) => ({
  image: award.image,
  alt: award.alt,
  title: `${award.rank} — ${award.year}`,
  category: award.competition,
  description: award.subtitle,
}));

export function Achievements({ onOpenLightbox }: AchievementsProps) {
  return (
    <section
      id="achievements"
      className="section achievements-section"
      aria-labelledby="achievements-title"
    >
      <div className="shell">
        <SectionHeading
          index="06"
          eyebrow="ACHIEVEMENTS"
          id="achievements-title"
          title={
            <>
              لحظه‌های <span className="accent">افتخار</span>
            </>
          }
          description="مسیر رشد تیم، از پژوهش و رقابت تا دستاوردهای مستند در برند Xerox UAV."
        />

        <div className="achievements-layout">
          {ACHIEVEMENTS.map((award, idx) => (
            <article key={award.year} className="award" data-reveal>
              <LaurelIcon />
              <span className="award-index mono" dir="ltr">
                0{idx + 1}
              </span>
              <span className="award-year" dir="rtl">
                {award.year}
              </span>
              <h3>{award.rank}</h3>
              <p className="en award-competition" dir="ltr">
                {award.competition}
              </p>
              <p className="award-subtitle">{award.subtitle}</p>
              <button
                type="button"
                className="award-photo photo-trigger"
                onClick={() => onOpenLightbox(ACHIEVEMENT_SLIDES, idx)}
                aria-label={`مشاهده تصویر بزرگ ${award.rank} سال ${award.year}`}
              >
                <ResponsiveImage
                  src={award.image}
                  alt={award.alt}
                  width={award.imageWidth}
                  height={award.imageHeight}
                  sizes="(max-width: 600px) calc(100vw - 42px), 46vw"
                />
                <span className="photo-zoom-badge" aria-hidden="true">
                  <ExpandIcon />
                </span>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
