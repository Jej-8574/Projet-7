import { Link } from "react-router-dom";
import "./Apartment.css";

export default function Apartment({ title, cover, id }) {
  return (
    <Link to={`/apartment/${id}`} className="apartment-card">
      <img src={cover} alt={title} className="apartment-image" />
      <p className="apartment-title">{title}</p>
    </Link>
  );
}
