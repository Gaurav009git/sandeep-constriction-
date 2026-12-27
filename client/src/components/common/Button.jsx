import { Link } from "react-router-dom";

export default function Button({
  children,
  variant = "primary",   // primary | secondary | outline | ghost
  size = "md",           // sm | md | lg
  to,                    // react-router path
  href,                  // external URL
  onClick,
  type = "button",
  icon,                  // icon on the left
  iconRight,             // icon on the right
  fullWidth = false,
  disabled = false,
  className = "",
  ...rest
}) {
  const classes = [
    "sc-btn",
    `sc-btn--${variant}`,
    `sc-btn--${size}`,
    fullWidth && "sc-btn--full",
    disabled && "sc-btn--disabled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {icon && <span className="sc-btn__icon">{icon}</span>}
      <span className="sc-btn__label">{children}</span>
      {iconRight && <span className="sc-btn__icon">{iconRight}</span>}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled} {...rest}>
      {content}
    </button>
  );
}