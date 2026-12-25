import {
  CONTACT_EMAIL,
  CONTACT_EMAIL_HREF,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  GITHUB_URL,
  LINKEDIN_URL,
} from "@/data/content";
import { ArrowIcon, BrandWordmark } from "./Icons";

export function Footer() {
  return (
    <footer id="contact" className="site-footer" aria-label="تماس و اطلاعات Xerox UAV">
      <div className="shell">
        <div className="footer-top">
          <div>
            <a className="brand-link" href="#home" aria-label="بازگشت به ابتدای صفحه">
              <BrandWordmark />
            </a>
            <p className="footer-signature">رباتیک، مهندسی و پروازهای هوشمند.</p>
          </div>

          <div className="footer-contact">
            <a href={CONTACT_EMAIL_HREF}>
              <span className="mono" dir="ltr">
                EMAIL
              </span>
              <span dir="ltr">{CONTACT_EMAIL}</span>
            </a>
            <a href={CONTACT_PHONE_HREF}>
              <span className="mono" dir="ltr">
                PHONE
              </span>
              <span dir="ltr">{CONTACT_PHONE}</span>
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
              <span className="mono" dir="ltr">
                LINKEDIN
              </span>
              <span dir="ltr">/company/xeroxuav</span>
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer">
              <span className="mono" dir="ltr">
                GITHUB
              </span>
              <span dir="ltr">/XeroxUAV</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© ۱۴۰۵ Xerox UAV</span>
          <span className="en" dir="ltr">
            ROBOTICS · ELECTRONICS · EMBEDDED SYSTEMS · CONTROL
          </span>
          <a href="#home">
            بازگشت به بالا
            <ArrowIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
