import { useEffect, useState } from "react";
import { COLLABORATION_FORM_URL, NAV_ITEMS } from "@/data/content";
import { ArrowIcon, BrandWordmark } from "./Icons";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    if (!sections.length) return;

    let rafId = 0;
    const updateActive = () => {
      rafId = 0;
      const offset = 150;
      let current = "home";
      for (const section of sections) {
        const top = section.getBoundingClientRect().top;
        if (top <= offset) {
          current = section.id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="shell header-inner">
          <a
            className="brand-link"
            href="#home"
            aria-label="Xerox UAV — ابتدای صفحه"
            onClick={closeMenu}
          >
            <BrandWordmark />
          </a>

          <nav className="desktop-nav" aria-label="ناوبری اصلی">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                className="nav-link"
                href={`#${item.id}`}
                aria-current={activeId === item.id ? "location" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            className="header-cta"
            href={COLLABORATION_FORM_URL}
            target="_blank"
            rel="noreferrer"
          >
            همکاری
            <ArrowIcon className="arrow-rtl" />
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className={menuOpen ? "menu-lines is-open" : "menu-lines"} aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>

        <nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="ناوبری موبایل"
          hidden={!menuOpen}
        >
          <div className="shell mobile-nav-inner">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={closeMenu}
                aria-current={activeId === item.id ? "location" : undefined}
              >
                <span className="mono" dir="ltr">
                  {item.index}
                </span>
                {item.label}
              </a>
            ))}
            <a
              className="button button-primary mobile-nav-cta"
              href={COLLABORATION_FORM_URL}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              شروع همکاری
              <ArrowIcon className="arrow-rtl" />
            </a>
          </div>
        </nav>
      </header>
      {menuOpen && <div className="mobile-nav-backdrop" onClick={closeMenu} aria-hidden="true" />}
    </>
  );
}
