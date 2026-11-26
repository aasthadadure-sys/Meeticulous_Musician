import { classes } from "../data";
import ClassCard from "../components/ClassCard";
import SectionHeading from "../components/SectionHeading";
export default function Classes() {
 return <section className="page-top section-space"><div className="container"><SectionHeading eyebrow="FIND YOUR SOUND" title="Our Music Classes" description="Choose the instrument you love. Our classes are designed for beginners through advanced learners."/><div className="row g-4">{classes.map(item=><div className="col-sm-6 col-lg-3" key={item.title}><ClassCard item={item}/></div>)}</div></div></section>;
}