import { ASSETS, COLLABORATION_FORM_URL } from "@/data/content";
import { ArrowIcon, TechnicalGrid } from "@/components/Icons";
import { buildResponsiveSrcSet } from "@/components/ResponsiveImage";

export function Hero() {
  const heroSrcSet = buildResponsiveSrcSet(ASSETS.heroDrone, 600);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="shell hero-grid">
        <div className="hero-copy" data-reveal>
          <p className="eyebrow en hero-eyebrow">
            <span className="status-dot" />
            AUTONOMOUS AERIAL ROBOTICS
          </p>
          <h1 id="hero-title">
            مهندسی پروازهای هوشمند؛
            <br />
            <span>از طراحی تا مأموریت</span>
          </h1>
          <p className="hero-description">
            تیم تحقیق و توسعه ربات‌های پرنده خودران دانشگاه شهید بهشتی؛ جایی که رباتیک، الکترونیک،
            سیستم‌های نهفته و کنترل برای توسعه سامانه‌های هوایی کاربردی به هم می‌رسند.
          </p>
          <div className="hero-actions">
            <a
              className="button button-primary"
              href={COLLABORATION_FORM_URL}
              target="_blank"
              rel="noreferrer"
            >
              شروع همکاری
              <ArrowIcon className="arrow-rtl" />
            </a>
            <a className="button button-secondary" href="#capabilities">
              کشف توانمندی‌ها
              <ArrowIcon className="arrow-rtl" />
            </a>
          </div>
          <div className="hero-meta mono" dir="ltr">
            <span>SBU / TEHRAN</span>
            <span>RESEARCH · ROBOTICS · CONTROL</span>
          </div>
        </div>

        <div className="hero-visual" data-reveal>
          <TechnicalGrid />
          <svg className="flight-path" viewBox="0 0 700 650" aria-hidden="true">
            <path d="M-30 530C120 480 120 170 310 170s210 280 410 210" />
            <path d="M30 580C180 520 210 250 340 250s180 190 330 150" />
          </svg>
          <div className="drone-frame">
            <picture>
              <source
                srcSet={heroSrcSet}
                type="image/webp"
                sizes="(max-width: 600px) 100vw, (max-width: 900px) 620px, 45vw"
              />
              <img
                src={ASSETS.heroDroneFallback}
                alt="پلتفرم کوادکوپتر Xerox UAV با نمای فنی وایرفریم"
                width={600}
                height={580}
                fetchPriority="high"
              />
            </picture>
          </div>
          <span className="visual-tag visual-tag-one mono" dir="ltr">
            FC / 04
          </span>
          <span className="visual-tag visual-tag-two mono" dir="ltr">
            AUTONOMOUS FLIGHT
          </span>
          <span className="visual-cross visual-cross-one" aria-hidden="true" />
          <span className="visual-cross visual-cross-two" aria-hidden="true" />
        </div>
      </div>

      <div className="shell hero-bottom">
        <span className="mono" dir="ltr">
          SCROLL TO EXPLORE
        </span>
        <a href="#about" className="scroll-cue" aria-label="رفتن به بخش درباره‌ی ما">
          <span />
          <ArrowIcon />
        </a>
        <span className="hero-bottom-note">رباتیک · الکترونیک · سیستم‌های نهفته · کنترل</span>
      </div>
    </section>
  );
}
