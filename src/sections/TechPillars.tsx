import { ImageComponent } from "../components/ImageComponent";
import { TextComponent } from "../components/TextComponent";
import { PLACEHOLDERS } from "../content";
import { ASSETS } from "../lib/links";

/**
 * 5-7) Three equal columns separated by vertical rules: electronics / hardware,
 *      flight control & tuning, mechanical design.
 */
export function TechPillars() {
  return (
    <div id="container01" className="container-component instance-1 style-3 columns">
      <div className="wrapper">
        <div className="inner">
          <div>
            <ImageComponent
              id="image05"
              className="instance-5 style-3"
              src={ASSETS.image05}
              deferred
              placeholder={PLACEHOLDERS["image05.jpg"]}
            />
            <TextComponent id="text04" animate />
            <TextComponent id="text09" />
          </div>
          <div>
            <ImageComponent id="image06" className="instance-6 style-3" src={ASSETS.image06} />
            <TextComponent id="text12" animate />
            <TextComponent id="text66" />
          </div>
          <div>
            <ImageComponent id="image07" className="instance-7 style-3" src={ASSETS.image07} />
            <TextComponent id="text13" animate />
            <TextComponent id="text10" />
          </div>
        </div>
      </div>
    </div>
  );
}
