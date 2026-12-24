import { ButtonList } from "../components/ButtonList";
import { ImageComponent } from "../components/ImageComponent";
import { TextComponent } from "../components/TextComponent";
import { PLACEHOLDERS } from "../content";
import { useOnVisible } from "../hooks/useOnVisible";
import { ASSETS, COLLABORATION_FORM_URL } from "../lib/links";

/**
 * 1) Brand intro: faculty logo, "Xerox UAV" headline, tagline and the
 *    collaboration-form button.
 */
export function Hero() {
  const ref = useOnVisible<HTMLDivElement>("zoom-in");

  return (
    <div id="container06" className="container-component instance-6 style-1 default" ref={ref}>
      <div className="wrapper">
        <div className="inner">
          <ImageComponent
            id="image02"
            className="instance-2 style-1"
            src={ASSETS.image02}
            deferred
            placeholder={PLACEHOLDERS["image02.png"]}
          />
          <TextComponent id="text01" animate />
          <TextComponent id="text02" />
          <ButtonList
            id="buttons03"
            className="instance-3 style-1"
            items={[
              {
                href: COLLABORATION_FORM_URL,
                className: "n01",
                label: "فرم همکاری | Collaboration Form",
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
