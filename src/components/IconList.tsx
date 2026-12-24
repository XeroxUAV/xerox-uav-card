export type IconItem = {
  className: string;
  href: string;
  title: string;
  /** Symbol id inside the inline SVG sprite. */
  symbol: string;
};

type IconListProps = {
  id: string;
  className: string;
  items: IconItem[];
};

export function IconList({ id, className, items }: IconListProps) {
  return (
    <ul id={id} className={`icons-component ${className}`}>
      {items.map((item, index) => {
        const titleId = `${id}-icon-${index + 1}-title`;
        return (
          <li key={item.href}>
            <a className={item.className} href={item.href} role="button">
              <svg aria-labelledby={titleId}>
                <title id={titleId}>{item.title}</title>
                <use xlinkHref={`#${item.symbol}`} />
              </svg>
              <span className="label">{item.title}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
