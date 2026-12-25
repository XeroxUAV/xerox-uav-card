import { ASSETS } from "@/data/content";
import { SectionHeading } from "@/components/SectionHeading";

export function About() {
  return (
    <section id="about" className="section about-section" aria-labelledby="about-title">
      <div className="shell">
        <SectionHeading
          index="02"
          eyebrow="ABOUT XEROX UAV"
          id="about-title"
          title={
            <>
              از دانشکده تا <span className="accent">آسمان</span>
            </>
          }
          description="پژوهش دانشگاهی، وقتی به مهندسی یکپارچه تبدیل می‌شود که از ایده تا نمونه عملی ادامه داشته باشد."
        />

        <div className="about-layout">
          <div className="about-timeline" data-reveal>
            <span className="about-year" dir="rtl">
              ۱۴۰۲
            </span>
            <span className="about-month">اردیبهشت</span>
            <span className="timeline-line" aria-hidden="true" />
            <p>تأسیس تیم رباتیک Xerox UAV</p>
          </div>

          <div className="about-copy" data-reveal>
            <p className="about-lead">
              تیم رباتیک Xerox UAV در اردیبهشت ۱۴۰۲ در دانشکده مهندسی برق دانشگاه شهید بهشتی شکل
              گرفت؛ با تمرکز بر تحقیق، توسعه و ساخت ربات‌های پرنده خودران.
            </p>
            <p>
              ما دانش آکادمیک را با اجرای عملی، طراحی سخت‌افزار و کنترل پرواز ترکیب می‌کنیم و در کنار
              اساتید و فعالان باتجربه دانشگاهی، مسیر پژوهش تا نمونه عملی را پیش می‌بریم.
            </p>
            <img
              className="about-logo"
              src={ASSETS.logo}
              alt="نشان Xerox UAV"
              width={585}
              height={585}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="about-points" data-reveal>
          <div className="about-point">
            <span className="mono" dir="ltr">
              01
            </span>
            <h3>پژوهش کاربردی</h3>
            <p>مسئله واقعی، نقطه شروع تحقیق.</p>
          </div>
          <div className="about-point">
            <span className="mono" dir="ltr">
              02
            </span>
            <h3>مهندسی یکپارچه</h3>
            <p>مکانیک، الکترونیک، نرم‌افزار و کنترل در یک مسیر.</p>
          </div>
          <div className="about-point">
            <span className="mono" dir="ltr">
              03
            </span>
            <h3>همکاری دانشگاهی</h3>
            <p>دانش تئوری در کنار تجربه‌ی عملی.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
