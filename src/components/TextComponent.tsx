import type { Ref } from "react";
import { TEXTS } from "../content";
import { useOnVisible } from "../hooks/useOnVisible";

type TextComponentProps = {
  id: string;
  /** When set, the heading fades up on scroll exactly like the reference page. */
  animate?: boolean;
};

/**
 * Renders one of the page's text blocks. The markup (and every tag/class/id)
 * comes from the reference page, the inner HTML is injected verbatim so that
 * Persian text, ZWNJ characters, `<br />` line breaks and the Arabic
 * presentation-form glyphs of `text03` are preserved byte for byte.
 */
export function TextComponent({ id, animate = false }: TextComponentProps) {
  const entry = TEXTS[id];
  if (!entry) throw new Error(`Unknown text component: ${id}`);

  const ref = useOnVisible<HTMLElement>("fade-up", { enabled: animate });
  const inner = { dangerouslySetInnerHTML: { __html: entry.inner } };

  switch (entry.tag) {
    case "h1":
      return <h1 id={id} className={entry.className} ref={ref as Ref<HTMLHeadingElement>} {...inner} />;
    case "h2":
      return <h2 id={id} className={entry.className} ref={ref as Ref<HTMLHeadingElement>} {...inner} />;
    default:
      return <p id={id} className={entry.className} ref={ref as Ref<HTMLParagraphElement>} {...inner} />;
  }
}
