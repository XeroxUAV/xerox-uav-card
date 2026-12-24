import { ImageComponent } from "../components/ImageComponent";
import { TextComponent } from "../components/TextComponent";
import { PLACEHOLDERS } from "../content";
import { ASSETS } from "../lib/links";

/**
 * 8) Honours: RoboCup photo (lazy, like on the live site) + heading + paragraph.
 */
export function Honors() {
  return (
    <div id="container03" className="container-component instance-3 style-2 columns">
      <div className="wrapper">
        <div className="inner">
          <div>
            <ImageComponent
              id="image01"
              className="instance-1 style-2"
              src={ASSETS.image01}
              dataPosition="center"
              deferred
              placeholder={PLACEHOLDERS["image01.jpg"]}
            />
          </div>
          <div>
            <TextComponent id="text07" animate />
            <TextComponent id="text08" />
          </div>
        </div>
      </div>
    </div>
  );
}
