import { useCallback, useEffect, useState } from "react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Lightbox, type LightboxSlide } from "./components/Lightbox";
import { LiveBackground } from "./components/LiveBackground";
import { About } from "./sections/About";
import { Achievements } from "./sections/Achievements";
import { Applications } from "./sections/Applications";
import { Capabilities } from "./sections/Capabilities";
import { Collaboration } from "./sections/Collaboration";
import { Hero } from "./sections/Hero";
import { Showcase } from "./sections/Showcase";
import { Team } from "./sections/Team";

export default function App() {
  const [lightboxSlides, setLightboxSlides] = useState<LightboxSlide[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = useCallback((slides: LightboxSlide[], startIndex = 0) => {
    setLightboxSlides(slides);
    setLightboxIndex(startIndex);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (prefersReduced || !targets.length) return;

    // Immediately mark elements already visible in viewport before hiding below-fold ones
    const viewportHeight = window.innerHeight || 900;
    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportHeight * 0.96) {
        el.classList.add("is-visible");
      }
    });

    document.documentElement.classList.add("motion-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" },
    );

    targets.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  return (
    <>
      <LiveBackground />
      <a className="skip-link" href="#main-content">
        پرش به محتوای اصلی
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Capabilities onOpenLightbox={openLightbox} />
        <Applications onOpenLightbox={openLightbox} />
        <Showcase onOpenLightbox={openLightbox} />
        <Achievements onOpenLightbox={openLightbox} />
        <Team />
        <Collaboration />
      </main>
      <Footer />
      {lightboxIndex !== null && lightboxSlides.length > 0 && (
        <Lightbox
          slides={lightboxSlides}
          activeIndex={lightboxIndex}
          onChangeIndex={setLightboxIndex}
          onClose={closeLightbox}
        />
      )}
    </>
  );
}
