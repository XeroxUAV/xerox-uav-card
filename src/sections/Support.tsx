import { ButtonList } from "../components/ButtonList";
import { TextComponent } from "../components/TextComponent";
import { useOnVisible } from "../hooks/useOnVisible";

/**
 * 9) Sponsorship pitch. The button keeps the reference page's placeholder
 *    destination (`href="#"`).
 */
export function Support() {
  const ref = useOnVisible<HTMLDivElement>("zoom-in");

  return (
    <div id="container05" className="container-component instance-5 style-1 default" ref={ref}>
      <div className="wrapper">
        <div className="inner">
          <TextComponent id="text22" animate />
          <TextComponent id="text23" />
          <ButtonList
            id="buttons02"
            className="instance-2 style-1"
            items={[{ href: "#", className: "n01", label: "Get started" }]}
          />
        </div>
      </div>
    </div>
  );
}
