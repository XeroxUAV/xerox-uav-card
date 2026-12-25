import { COLLABORATION_AREAS, COLLABORATION_FORM_URL } from "@/data/content";
import { ArrowIcon, TechnicalGrid } from "@/components/Icons";

export function Collaboration() {
  return (
    <section
      id="collaboration"
      className="section collaboration-section"
      aria-labelledby="collaboration-title"
    >
      <div className="shell">
        <div className="collaboration-panel" data-reveal>
          <TechnicalGrid />
          <div className="collaboration-grid">
            <div>
              <p className="eyebrow en">INDUSTRIAL COLLABORATION</p>
              <h2 id="collaboration-title">
                از چالش صنعتی تا <span className="accent">راهکار مهندسی</span>
              </h2>
              <p>
                برای تعریف یک پروژه‌ی مشترک، از همان ابتدا مسئله، محدودیت و نتیجه‌ی مورد انتظار را با
                هم مشخص می‌کنیم.
              </p>
              <a
                className="button button-primary"
                href={COLLABORATION_FORM_URL}
                target="_blank"
                rel="noreferrer"
              >
                بیایید درباره‌ی یک پروژه‌ی مهندسی گفت‌وگو کنیم
                <ArrowIcon className="arrow-rtl" />
              </a>
            </div>

            <div className="collaboration-areas">
              <p className="mono" dir="ltr">
                COLLABORATION / AREAS
              </p>
              <ul>
                {COLLABORATION_AREAS.map((area, idx) => (
                  <li key={area}>
                    <span className="mono" dir="ltr">
                      0{idx + 1}
                    </span>
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
