export default function SectionHeading({ eyebrow, title, description }) {
  return <div className="section-heading text-center"><p className="eyebrow">{eyebrow}</p><h1 className="section-title">{title}</h1>{description && <p className="section-copy">{description}</p>}</div>;
}