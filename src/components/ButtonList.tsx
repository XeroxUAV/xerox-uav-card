export type ButtonItem = {
  href: string;
  /** `n01` on the reference page (drives the #00A3FF border/fill override). */
  className?: string;
  label: string;
};

type ButtonListProps = {
  id: string;
  /** e.g. "instance-3 style-1". */
  className: string;
  items: ButtonItem[];
};

const ARROW_ICON = "#icon-67ad41ecc66a1b1cd00d0d3b20c00017";

export function ButtonList({ id, className, items }: ButtonListProps) {
  return (
    <ul id={id} className={`buttons-component ${className}`}>
      {items.map((item, index) => {
        const titleId = `${id}-icon-${index + 1}-title`;
        return (
          <li key={item.href || index}>
            <a href={item.href} className={item.className} role="button">
              <svg aria-labelledby={titleId}>
                <title id={titleId}>Arrow Right (Light)</title>
                <use xlinkHref={ARROW_ICON} />
              </svg>
              <span className="label">{item.label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
