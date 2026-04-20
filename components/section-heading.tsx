type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  lead: string;
};

export function SectionHeading({ eyebrow, title, lead }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title mt-4">{title}</h2>
      <p className="section-lead mt-5">{lead}</p>
    </div>
  );
}

