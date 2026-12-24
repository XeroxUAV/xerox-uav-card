import { ImageComponent } from "../components/ImageComponent";
import { TextComponent } from "../components/TextComponent";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { ASSETS } from "../lib/links";

/**
 * 3) Mentorship / VoltEdge card. The reference markup carries `data-reorder="1,0"`
 *    on the row: below 736px the image column is moved in front of the text
 *    column (carrd swaps the DOM nodes, reproduced here by reordering the children).
 */
export function VoltEdge() {
  const isSmall = useMediaQuery("(max-width: 736px)");

  const textColumn = (
    <div key="text">
      <TextComponent id="text21" />
    </div>
  );
  const imageColumn = (
    <div key="image">
      <ImageComponent id="image11" className="instance-11 style-2" src={ASSETS.image11} dataPosition="center" />
    </div>
  );

  return (
    <div id="container04" className="container-component instance-4 style-2 columns">
      <div className="wrapper">
        <div className="inner" data-reorder="1,0">
          {isSmall ? [imageColumn, textColumn] : [textColumn, imageColumn]}
        </div>
      </div>
    </div>
  );
}
