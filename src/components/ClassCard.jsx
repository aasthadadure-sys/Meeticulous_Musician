
import { Link } from "react-router-dom";

function ClassCard({ item }) {
  return (
    <div className="class-card h-100">

      <img
        src={item.image}
        alt={item.name}
        className="class-image"
        onError={(e) => {
          e.currentTarget.src =
            "https://placehold.co/600x400/211e30/ffffff?text=Music+Class";
        }}
      />

      <div className="p-4">

        <h4>{item.title}</h4>

        <p>{item.description}</p>

        <Link
          to="/join"
          className="class-link"
        >
          Join Class
          <i className="bi bi-arrow-right ms-2"></i>
        </Link>

      </div>
    </div>
  );
}

export default ClassCard;
