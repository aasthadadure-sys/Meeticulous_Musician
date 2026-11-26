export default function InstructorCard({ person }) {
  return <article className="instructor-card h-100">
    <img src={person.image} alt={person.name}
      onError={e => { e.currentTarget.src = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=700&q=80"; }} />
    <div className="instructor-details">
      <h3>{person.name}</h3>
      <p className="instructor-role">{person.role}</p>
      <p><i className="bi bi-award"/> {person.experience}</p>
      <p><i className="bi bi-music-note-list"/> {person.expertise}</p>
      <p className="instructor-bio">{person.bio}</p>
    </div>
  </article>;
}