import { instructors } from "../data";
import InstructorCard from "../components/InstructorCard";
import SectionHeading from "../components/SectionHeading";
export default function Instructors() {
 return <section className="page-top section-space section-alt"><div className="container"><SectionHeading eyebrow="MEET YOUR MENTORS" title="Meet Our Music Coaches" description="Get guidance from coaches across instruments and vocal styles. These are sample profiles—replace the details with your actual faculty information."/><div className="row g-4">{instructors.map(person=><div className="col-md-6 col-lg-4" key={person.name}><InstructorCard person={person}/></div>)}</div></div></section>;
}
