import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

export default function ServiceCard({
  icon,
  title,
  description,
  link,
  linkText = "Learn more",
}) {
  return (
    <article className="sc-card sc-service-card">
      {icon && <div className="sc-service-card__icon">{icon}</div>}

      <div className="sc-card__body">
        <h3 className="sc-card__title">{title}</h3>
        <p className="sc-card__text">{description}</p>

        {link && (
          <Link to={link} className="sc-service-card__link">
            {linkText} <FaArrowRight />
          </Link>
        )}
      </div>
    </article>
  );
}