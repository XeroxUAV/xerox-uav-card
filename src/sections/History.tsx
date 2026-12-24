import { ImageComponent } from "../components/ImageComponent";
import { TextComponent } from "../components/TextComponent";
import { ASSETS } from "../lib/links";

/**
 * 2) History of the team (35% / 65% card, scroll point `#more`).
 */
export function History() {
  return (
    <div
      id="container02"
      data-scroll-id="more"
      data-scroll-behavior="center"
      data-scroll-offset="0"
      data-scroll-speed="3"
      data-scroll-invisible="1"
      className="container-component instance-2 style-2 columns"
    >
      <div className="wrapper">
        <div className="inner">
          <div>
            <ImageComponent id="image03" className="instance-3 style-2" src={ASSETS.image03} dataPosition="center" />
          </div>
          <div>
            <TextComponent id="text03" animate />
            <TextComponent id="text06" />
          </div>
        </div>
      </div>
    </div>
  );
}
