import { useEffect } from "react";

/**
 * Port of the anchor / "scroll point" behaviour of the reference page
 * (carrd's scrollToElement + hashchange + click handling). The page itself only
 * declares one scroll point (`#more` on the history card), but the behaviour is
 * reproduced so `#more` links and deep links land exactly like on the live site.
 */

function smoothEase(t: number): number {
  return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
}

function scrollPointSpeed(el: HTMLElement): number {
  const x = parseInt(el.dataset.scrollSpeed ?? "", 10);
  switch (x) {
    case 5:
      return 250;
    case 4:
      return 500;
    case 3:
      return 750;
    case 2:
      return 1000;
    case 1:
      return 1250;
    default:
      return 750;
  }
}

export function scrollToElement(el: HTMLElement | null, style: "instant" | "linear" | "smooth" = "smooth", duration = 750) {
  let y = 0;
  if (el) {
    const offset = (el.dataset.scrollOffset ? parseInt(el.dataset.scrollOffset, 10) : 0) * parseFloat(getComputedStyle(document.documentElement).fontSize);
    switch (el.dataset.scrollBehavior ?? "default") {
      case "center":
        if (el.offsetHeight < window.innerHeight) y = el.offsetTop - (window.innerHeight - el.offsetHeight) / 2 + offset;
        else y = el.offsetTop - offset;
        break;
      case "previous":
        if (el.previousElementSibling) {
          const prev = el.previousElementSibling as HTMLElement;
          y = prev.offsetTop + prev.offsetHeight + offset;
        } else y = el.offsetTop + offset;
        break;
      default:
        y = el.offsetTop + offset;
        break;
    }
  }

  if (style === "instant") {
    window.scrollTo(0, y);
    return;
  }

  const start = Date.now();
  const currentY = window.scrollY;
  const dy = y - currentY;
  const easing = style === "linear" ? (t: number) => t : smoothEase;

  const step = () => {
    const t = Date.now() - start;
    if (t >= duration) window.scroll(0, y);
    else {
      window.scroll(0, currentY + dy * easing(t / duration));
      requestAnimationFrame(step);
    }
  };
  step();
}

function thisHash(): string | null {
  let h = location.hash ? location.hash.substring(1) : null;
  if (!h) return null;
  if (h.match(/\?/)) {
    const a = h.split("?");
    h = a[0];
    history.replaceState(null, "", `#${h}`);
  }
  if (h.length > 0 && !h.match(/^[a-zA-Z]/)) h = `x${h}`;
  return h.toLowerCase();
}

function scrollPointById(id: string | null): HTMLElement | null {
  if (!id) return null;
  return document.querySelector<HTMLElement>(`[data-scroll-id="${id}"]`);
}

export function useScrollPoints() {
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";

    const onLoad = () => {
      const h = thisHash();
      if (!h || !h.match(/^[a-zA-Z0-9-]+$/)) return;
      const el = scrollPointById(h);
      if (el) scrollToElement(el, "instant");
    };

    const onHashChange = () => {
      const h = thisHash();
      if (h && !h.match(/^[a-zA-Z0-9-]+$/)) return;
      const el = scrollPointById(h);
      if (el) scrollToElement(el, "smooth", scrollPointSpeed(el));
      else scrollToElement(null);
    };

    const onClick = (event: MouseEvent) => {
      let t = event.target as HTMLElement | null;
      if (!t) return;
      const tagName = t.tagName.toUpperCase();
      switch (tagName) {
        case "IMG":
        case "SVG":
        case "USE":
        case "U":
        case "STRONG":
        case "EM":
        case "CODE":
        case "S":
        case "MARK":
        case "SPAN":
          while ((t = t.parentElement)) if (t.tagName === "A") break;
          if (!t) return;
          break;
        default:
          break;
      }
      if (t.tagName === "A" && t.getAttribute("href") !== null && t.getAttribute("href")!.substring(0, 1) === "#") {
        const href = t.getAttribute("href")!;
        const hash = href.substring(1);
        const point = document.querySelector<HTMLElement>(`[data-scroll-id="${hash}"][data-scroll-invisible="1"]`);
        if (point) {
          event.preventDefault();
          scrollToElement(point, "smooth", scrollPointSpeed(point));
        } else if (href === window.location.hash) {
          event.preventDefault();
        }
      }
    };

    window.addEventListener("load", onLoad);
    window.addEventListener("hashchange", onHashChange);
    document.addEventListener("click", onClick);
    onLoad();

    return () => {
      window.removeEventListener("load", onLoad);
      window.removeEventListener("hashchange", onHashChange);
      document.removeEventListener("click", onClick);
    };
  }, []);
}
