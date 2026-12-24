import { SVG_SPRITE } from "../content";

/** Inline SVG symbol sprite (arrow, LinkedIn, GitHub, E-mail) used by the buttons and icon list. */
export function SvgSprite() {
  return <div className="svg-sprite" aria-hidden="true" dangerouslySetInnerHTML={{ __html: SVG_SPRITE }} />;
}
