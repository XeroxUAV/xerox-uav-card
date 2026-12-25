import type { ReactNode } from "react";

export interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  id: string;
}

export function SectionHeading({ index, eyebrow, title, description, id }: SectionHeadingProps) {
  return (
    <div className="section-heading" data-reveal>
      <span className="section-index mono" dir="ltr">
        {index}
      </span>
      <div className="section-heading-copy">
        <p className="eyebrow en">{eyebrow}</p>
        <h2 id={id}>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
    </div>
  );
}
