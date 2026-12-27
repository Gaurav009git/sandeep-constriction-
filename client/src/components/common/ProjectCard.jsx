import { Link } from "react-router-dom";
import { FaMapMarkerAlt } from "react-icons/fa";

export default function ProjectCard({
  image,
  category,
  title,
  location,
  slug,
}) {
  const inner = (
    <>
      <div className="sc-card__image">
        <img src={image} alt={title} loading="lazy" />
        {category && (
          <span className="sc-project-card__category">{category}</span>
        )}
      </div>

      <div className="sc-card__body">
        <h3 className="sc-card__title">{title}</h3>
        {location && (
          <p className="sc-project-card__location">
            <FaMapMarkerAlt /> {location}
          </p>
        )}
      </div>
    </>
  );

  if (slug) {
    return (
      <Link to={`/projects/${slug}`} className="sc-card sc-project-card">
        {inner}
      </Link>
    );
  }

  return <article className="sc-card sc-project-card">{inner}</article>;
}