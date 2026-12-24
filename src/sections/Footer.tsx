import { IconList, type IconItem } from "../components/IconList";
import { TextComponent } from "../components/TextComponent";
import { CARRD_CREDITS_URL, EMAIL_URL, GITHUB_URL, LINKEDIN_URL } from "../lib/links";

const SOCIAL_ICONS: IconItem[] = [
  {
    className: "n01",
    href: LINKEDIN_URL,
    title: "LinkedIn",
    symbol: "icon-bf393d6ea48a4e69e1ed58a3563b94a5",
  },
  {
    className: "n02",
    href: GITHUB_URL,
    title: "GitHub",
    symbol: "icon-8c4b37645de3c276d895d87df51ba614",
  },
  {
    className: "n03",
    href: EMAIL_URL,
    title: "Email",
    symbol: "icon-c3c8e1063e3b7f84f6b54712741de139",
  },
];

/**
 * 10-11) Social / contact icons, copyright line and the "Made with Carrd" credit.
 */
export function Footer() {
  return (
    <>
      <IconList id="icons01" className="instance-1 style-1" items={SOCIAL_ICONS} />
      <TextComponent id="text05" />
      <div id="credits">
        <span>
          <a href={CARRD_CREDITS_URL}>Made with Carrd</a>
        </span>
      </div>
    </>
  );
}
