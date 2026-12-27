export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "center",   // left | center
  light = false,      // for dark backgrounds
  className = "",
}) {
  const classes = [
    "sc-section-title",
    `sc-section-title--${align}`,
    light && "sc-section-title--light",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      {eyebrow && <span className="sc-eyebrow">{eyebrow}</span>}
      {title && <h2>{title}</h2>}
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}