import { useEffect, useRef } from "react";
import { addScrollItem, removeScrollItem } from "../lib/scrollEvents";

type ImageComponentProps = {
  id: string;
  /** e.g. "instance-3 style-2" — keeps the reference page's cascade. */
  className: string;
  /** Local file in public/assets. */
  src: string;
  alt?: string;
  dataPosition?: "center" | "top" | "bottom";
  /**
   * `.deferred` images on the reference page show an SVG placeholder (and a
   * spinner) until they scroll into view; see `DeferredImage` below.
   */
  deferred?: boolean;
  placeholder?: string;
};

export function ImageComponent({ deferred, ...rest }: ImageComponentProps) {
  if (deferred) return <DeferredImage {...rest} />;
  const { id, className, src, alt = "", dataPosition } = rest;
  return (
    <div id={id} className={`image-component ${className}`} data-position={dataPosition}>
      <span className="frame">
        <img src={src} alt={alt} />
      </span>
    </div>
  );
}

/**
 * Pixel-accurate replica of carrd's lazy image loader: the placeholder SVG is
 * painted by the frame (plus the CSS spinner while loading), the real file is
 * fetched once the image enters the viewport, then it fades in (375ms, or
 * 175ms when it was already cached).
 */
function DeferredImage({ id, className, src, alt = "", dataPosition, placeholder = "" }: Omit<ImageComponentProps, "deferred">) {
  const frameRef = useRef<HTMLSpanElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const img = imgRef.current;
    if (!frame || !img) return;

    frame.style.backgroundImage = `url(${img.src})`;
    frame.style.backgroundSize = "100% 100%";
    frame.style.backgroundPosition = "top left";
    frame.style.backgroundRepeat = "no-repeat";
    img.style.opacity = "0";
    img.style.transitionProperty = "opacity";
    img.style.transitionTimingFunction = "ease-in-out";

    let startLoad = 0;

    const loadHandler = () => {
      if (img.dataset.src !== "done") return;
      let duration = 375;
      if (Date.now() - startLoad < duration) duration = 175;
      img.style.transitionDuration = `${duration / 1000}s`;
      frame.classList.remove("loading");
      img.style.opacity = "1";
      window.setTimeout(() => {
        frame.style.backgroundImage = "none";
        img.style.transitionProperty = "";
        img.style.transitionTimingFunction = "";
        img.style.transitionDuration = "";
      }, duration);
    };

    const enterHandler = () => {
      const realSrc = img.dataset.src;
      // React StrictMode (dev only) runs this effect twice; the first run may
      // already have swapped in the real source and marked it "done", so a
      // second trigger must not overwrite img.src with the literal "done".
      if (!realSrc || realSrc === "done") return;
      img.dataset.src = "done";
      frame.classList.add("loading");
      startLoad = Date.now();
      img.src = realSrc;
    };

    img.addEventListener("load", loadHandler);
    const item = addScrollItem({ element: img, enter: enterHandler, offset: 250 });

    return () => {
      img.removeEventListener("load", loadHandler);
      removeScrollItem(item);
    };
  }, [src]);

  return (
    <div id={id} className={`image-component ${className}`} data-position={dataPosition}>
      <span className="frame deferred" ref={frameRef}>
        <img ref={imgRef} src={placeholder} data-src={src} alt={alt} />
      </span>
    </div>
  );
}
