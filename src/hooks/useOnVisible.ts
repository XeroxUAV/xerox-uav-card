import { useEffect, useRef } from "react";
import { addScrollItem, removeScrollItem } from "../lib/scrollEvents";

/**
 * Entry animations configured on the reference page:
 *
 *   .text-component.style-1 -> fade-up  (speed 1000, intensity 1, threshold 3)
 *   .text-component.style-3 -> fade-up
 *   .text-component.style-2 -> fade-up
 *   .container-component.style-1 -> zoom-in
 *
 * They are one-shot (replay: false). The implementation mirrors carrd's
 * transition-based effects: rewind() writes the hidden state inline,
 * play() transitions to the visible state.
 */

export type OnVisibleStyle = "fade-up" | "zoom-in" | "fade-in";

type Effect = {
  transition: (speed: number, delay: number) => string;
  rewind: (el: HTMLElement, intensity: number, alt: boolean) => void;
  play: (el: HTMLElement) => void;
};

const EFFECTS: Record<OnVisibleStyle, Effect> = {
  "fade-up": {
    transition: (speed, delay) =>
      `opacity ${speed}s ease${delay ? ` ${delay}s` : ""}, transform ${speed}s ease${delay ? ` ${delay}s` : ""}`,
    rewind: (el, intensity) => {
      el.style.opacity = "0";
      el.style.transform = `translateY(${1.5 * intensity}rem)`;
    },
    play: (el) => {
      el.style.opacity = "1";
      el.style.transform = "none";
    },
  },
  "zoom-in": {
    transition: (speed, delay) =>
      `opacity ${speed}s ease${delay ? ` ${delay}s` : ""}, transform ${speed}s ease${delay ? ` ${delay}s` : ""}`,
    rewind: (el, intensity, alt) => {
      el.style.opacity = "0";
      el.style.transform = `scale(${1 - (alt ? 0.25 : 0.05) * intensity})`;
    },
    play: (el) => {
      el.style.opacity = "1";
      el.style.transform = "none";
    },
  },
  "fade-in": {
    transition: (speed, delay) => `opacity ${speed}s ease${delay ? ` ${delay}s` : ""}`,
    rewind: (el) => {
      el.style.opacity = "0";
    },
    play: (el) => {
      el.style.opacity = "1";
    },
  },
};

/** carrd maps the 1-5 "threshold" setting onto the scroll-event threshold. */
function scrollEventThreshold(threshold: number): number {
  switch (threshold) {
    case 1:
      return 0;
    case 2:
      return 0.125;
    case 4:
      return 0.375;
    case 5:
      return 0.475;
    default:
    case 3:
      return 0.25;
  }
}

export type OnVisibleOptions = {
  enabled?: boolean;
  speed?: number;
  intensity?: number;
  delay?: number;
  threshold?: number;
};

export function useOnVisible<T extends HTMLElement = HTMLElement>(
  style: OnVisibleStyle,
  { enabled = true, speed = 1000, intensity = 1, delay = 0, threshold = 3 }: OnVisibleOptions = {},
) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;

    const effect = EFFECTS[style];
    effect.rewind(el, intensity, false);

    let transitionOrig: string | null = null;
    const item = addScrollItem({
      element: el,
      threshold: scrollEventThreshold(threshold),
      enter: () => {
        transitionOrig = el.style.transition;
        el.style.setProperty("backface-visibility", "hidden");
        el.style.transition = effect.transition(speed / 1000, (delay + 0) / 1000);
        effect.play(el);
        window.setTimeout(() => {
          el.style.removeProperty("backface-visibility");
          if (transitionOrig !== null) el.style.transition = transitionOrig;
        }, (speed + delay) * 2);
      },
    });

    return () => {
      removeScrollItem(item);
    };
  }, [style, enabled, speed, intensity, delay, threshold]);

  return ref;
}
