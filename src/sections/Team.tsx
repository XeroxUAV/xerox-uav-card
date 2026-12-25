import { ASSETS } from "@/data/content";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SectionHeading } from "@/components/SectionHeading";

export function Team() {
  return (
    <section id="team" className="section team-section" aria-labelledby="team-title">
      <div className="shell">
        <SectionHeading
          index="07"
          eyebrow="TEAM & UNIVERSITY"
          id="team-title"
          title={
            <>
              تیم، دانشگاه و <span className="accent">اجرا</span>
            </>
          }
          description="دانشگاه نقطه‌ی شروع است؛ مهندسی نقطه‌ی تمایز."
        />

        <div className="team-layout">
          <figure className="team-photo" data-reveal>
            <ResponsiveImage
              src={ASSETS.team}
              alt="اعضای تیم Xerox UAV در دانشکده مهندسی برق"
              width={1277}
              height={853}
              sizes="(max-width: 900px) calc(100vw - 40px), 55vw"
            />
            <figcaption>
              <span className="mono" dir="ltr">
                XEROX UAV / TEAM
              </span>
              <span>دانشگاه شهید بهشتی</span>
            </figcaption>
          </figure>

          <div className="team-copy" data-reveal>
            <p className="team-lead">
              ما در دانشکده مهندسی برق دانشگاه شهید بهشتی، پژوهش و ساخت ربات‌های پرنده خودران را
              به‌عنوان یک مسیر مهندسی یکپارچه دنبال می‌کنیم.
            </p>
            <p>
              همکاری با اساتید و فعالان باتجربه و حضور در رویدادهایی مانند VoltEdge، دانش تئوری را به
              نمونه‌های عملی تبدیل می‌کند؛ از طراحی برد و فریم تا کنترل و نمایش عملی سامانه.
            </p>
            <div className="team-values">
              <span>RESEARCH</span>
              <span>ENGINEERING</span>
              <span>COLLABORATION</span>
            </div>
            <img
              className="faculty-logo"
              src={ASSETS.facultyLogo}
              alt="دانشکده مهندسی برق، دانشگاه شهید بهشتی"
              width={1200}
              height={240}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
