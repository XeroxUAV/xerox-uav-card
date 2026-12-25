import { useEffect } from "react";
import { ArrowIcon, CloseIcon } from "./Icons";

export interface LightboxSlide {
  image: string;
  alt: string;
  title: string;
  category?: string;
  description?: string;
}

interface LightboxProps {
  slides: LightboxSlide[];
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export function Lightbox({ slides, activeIndex, onChangeIndex, onClose }: LightboxProps) {
  const slide = slides[activeIndex];
  const hasMultiple = slides.length > 1;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (hasMultiple && event.key === "ArrowLeft") {
        onChangeIndex((activeIndex + 1) % slides.length);
      } else if (hasMultiple && event.key === "ArrowRight") {
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, hasMultiple, onChangeIndex, onClose, slides.length]);

  if (!slide) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={slide.title}
      onClick={onClose}
    >
      <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-toolbar">
          <span className="mono lightbox-counter" dir="ltr">
            {String(activeIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            className="lightbox-close"
            onClick={onClose}
            aria-label="بستن نمایش بزرگ تصویر"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="lightbox-stage">
          {hasMultiple && (
            <button
              type="button"
              className="lightbox-nav lightbox-prev"
              onClick={() => onChangeIndex((activeIndex - 1 + slides.length) % slides.length)}
              aria-label="تصویر قبلی"
            >
              <ArrowIcon />
            </button>
          )}
          <img className="lightbox-image" src={slide.image} alt={slide.alt} />
          {hasMultiple && (
            <button
              type="button"
              className="lightbox-nav lightbox-next"
              onClick={() => onChangeIndex((activeIndex + 1) % slides.length)}
              aria-label="تصویر بعدی"
            >
              <ArrowIcon className="arrow-rtl" />
            </button>
          )}
        </div>

        <div className="lightbox-caption">
          {slide.category && (
            <p className="eyebrow en" dir="ltr">
              {slide.category}
            </p>
          )}
          <h3>{slide.title}</h3>
          {slide.description && <p>{slide.description}</p>}
        </div>
      </div>
    </div>
  );
}
