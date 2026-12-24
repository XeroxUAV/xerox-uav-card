import { useEffect } from "react";

/**
 * On the reference page, mobile browsers get `--viewport-height` / `--background-height`
 * driven by dvh/svh units (or a JS fallback on older browsers) instead of `100vh`.
 * Desktop browsers keep the plain `100vh` value declared in `:root`.
 */
export function useMobileViewport() {
  useEffect(() => {
    const ua = navigator.userAgent;
    const mobile = /Android/i.test(ua) || /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && "ontouchstart" in window);
    if (!mobile) return;

    const root = document.documentElement;
    if (CSS.supports("width", "100dvw")) {
      root.style.setProperty("--viewport-height", "100svh");
      root.style.setProperty("--background-height", "100lvh");
      return;
    }

    const f = () => {
      root.style.setProperty("--viewport-height", `${window.innerHeight}px`);
      root.style.setProperty("--background-height", `${window.innerHeight + 250}px`);
    };
    window.addEventListener("load", f);
    window.addEventListener("orientationchange", () => window.setTimeout(f, 100));
    f();
  }, []);
}
