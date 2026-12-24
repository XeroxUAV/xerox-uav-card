import { ImageComponent } from "../components/ImageComponent";
import { TextComponent } from "../components/TextComponent";
import { ASSETS } from "../lib/links";

/**
 * 4) Team introduction: full-width statement paragraph followed by the team photo.
 *    Both are direct children of `.site-main > .inner` (not wrapped in a card),
 *    exactly like on the reference page.
 */
export function TeamOverview() {
  return (
    <>
      <TextComponent id="text11" />
      <ImageComponent id="image04" className="instance-4 style-3" src={ASSETS.image04} />
    </>
  );
}
