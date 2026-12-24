import { SvgSprite } from "./components/SvgSprite";
import { useMobileViewport } from "./hooks/useMobileViewport";
import { useScrollPoints } from "./hooks/useScrollPoints";
import { Footer } from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { History } from "./sections/History";
import { Honors } from "./sections/Honors";
import { Support } from "./sections/Support";
import { TeamOverview } from "./sections/TeamOverview";
import { TechPillars } from "./sections/TechPillars";
import { VoltEdge } from "./sections/VoltEdge";

/**
 * Xerox UAV landing page — a pixel-faithful rebuild of https://xerox.carrd.co/.
 *
 * The DOM tree, class names, ids and data-attributes below mirror the reference
 * page one-to-one, so the original stylesheet (src/styles/*) can be reused
 * unchanged and every breakpoint behaves exactly like the live site.
 */
export default function App() {
  useScrollPoints();
  useMobileViewport();

  return (
    <>
      <SvgSprite />
      <div className="site-wrapper">
        <div className="site-main" role="main">
          <div className="inner">
            <Hero />
            <History />
            <VoltEdge />
            <TeamOverview />
            <TechPillars />
            <Honors />
            <Support />
            <Footer />
          </div>
        </div>
      </div>
    </>
  );
}
