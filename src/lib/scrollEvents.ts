/**
 * Faithful port of the scroll-observation engine used by the reference page
 * (carrd's `scrollEvents` object). It decides, for every registered element,
 * whether it currently counts as "visible" in the viewport, so that the entry
 * animations and the lazy (.deferred) image loading fire at exactly the same
 * scroll positions as on https://xerox.carrd.co/.
 */

export type ScrollItem = {
  element: HTMLElement;
  triggerElement: HTMLElement;
  enter: (() => void) | null;
  leave: (() => void) | null;
  mode: number;
  threshold: number;
  offset: number;
  initialState: boolean | null;
  state: boolean;
};

export type ScrollItemOptions = {
  element: HTMLElement;
  triggerElement?: HTMLElement;
  enter?: (() => void) | null;
  leave?: (() => void) | null;
  mode?: number;
  threshold?: number;
  offset?: number;
  initialState?: boolean | null;
};

const items: ScrollItem[] = [];
let initialized = false;

/** carrd's `client.os == 'ios'` check (only used for the scroll padding tweak). */
function isIOS(): boolean {
  const ua = navigator.userAgent;
  if (/iPad|iPhone|iPod/.test(ua)) return true;
  if (/Macintosh/.test(ua) && "ontouchstart" in window) {
    const w = screen.width;
    const h = screen.height;
    return (
      (w === 1024 && h === 1366) ||
      (w === 834 && h === 1112) ||
      (w === 810 && h === 1080) ||
      (w === 768 && h === 1024)
    );
  }
  return false;
}

export function handler(): void {
  let height: number;
  let top: number;
  let bottom: number;
  let scrollPad: number;

  if (isIOS()) {
    height = document.documentElement.clientHeight;
    top = document.body.scrollTop + window.scrollY;
    bottom = top + height;
    scrollPad = 125;
  } else {
    height = document.documentElement.clientHeight;
    top = document.documentElement.scrollTop;
    bottom = top + height;
    scrollPad = 0;
  }

  items.forEach((item) => {
    if (!item.enter && !item.leave) return;
    if (!item.triggerElement) return;

    if (item.triggerElement.offsetParent === null) {
      if (item.state === true && item.leave) {
        item.state = false;
        item.leave();
        if (!item.enter) item.leave = null;
      }
      return;
    }

    const bcr = item.triggerElement.getBoundingClientRect();
    const elementTop = top + Math.floor(bcr.top);
    const elementBottom = elementTop + bcr.height;
    let state: boolean;

    if (item.initialState !== null) {
      state = item.initialState;
      item.initialState = null;
    } else {
      switch (item.mode) {
        case 1:
        default:
          state = bottom > elementTop - item.offset && top < elementBottom + item.offset;
          break;
        case 2: {
          const a = top + height * 0.5;
          state = a > elementTop - item.offset && a < elementBottom + item.offset;
          break;
        }
        case 3: {
          let a = top + height * item.threshold;
          if (a - height * 0.375 <= 0) a = 0;
          let b = top + height * (1 - item.threshold);
          if (b + height * 0.375 >= document.body.scrollHeight - scrollPad) {
            b = document.body.scrollHeight + scrollPad;
          }
          state = b > elementTop - item.offset && a < elementBottom + item.offset;
          break;
        }
        case 4: {
          const pad = height * item.threshold;
          let viewportTop = top + pad;
          let viewportBottom = bottom - pad;
          if (Math.floor(top) <= pad) viewportTop = top;
          if (Math.ceil(bottom) >= document.body.scrollHeight - pad) viewportBottom = bottom;
          if (viewportBottom - viewportTop >= elementBottom - elementTop) {
            state =
              (elementTop >= viewportTop && elementBottom <= viewportBottom) ||
              (elementTop >= viewportTop && elementTop <= viewportBottom) ||
              (elementBottom >= viewportTop && elementBottom <= viewportBottom);
          } else {
            state =
              (viewportTop >= elementTop && viewportBottom <= elementBottom) ||
              (elementTop >= viewportTop && elementTop <= viewportBottom) ||
              (elementBottom >= viewportTop && elementBottom <= viewportBottom);
          }
          break;
        }
      }
    }

    if (state !== item.state) {
      item.state = state;
      if (item.state) {
        if (item.enter) {
          item.enter();
          if (!item.leave) item.enter = null;
        }
      } else if (item.leave) {
        item.leave();
        if (!item.enter) item.leave = null;
      }
    }
  });
}

export function addScrollItem(options: ScrollItemOptions): ScrollItem {
  const item: ScrollItem = {
    element: options.element,
    triggerElement: options.triggerElement ?? options.element,
    enter: options.enter ?? null,
    leave: options.leave ?? null,
    mode: options.mode ?? 4,
    threshold: options.threshold ?? 0.25,
    offset: options.offset ?? 0,
    initialState: options.initialState ?? null,
    state: false,
  };
  items.push(item);
  // carrd runs its handler once the page (re)computes scroll state; doing it
  // right after registering keeps above-the-fold items animating in on load.
  handler();
  return item;
}

export function removeScrollItem(item: ScrollItem): void {
  const index = items.indexOf(item);
  if (index >= 0) items.splice(index, 1);
}

export function initScrollEvents(): void {
  if (initialized) return;
  initialized = true;
  window.addEventListener("load", handler);
  window.addEventListener("resize", handler);
  window.addEventListener("scroll", handler, { passive: true });
  handler();
}
