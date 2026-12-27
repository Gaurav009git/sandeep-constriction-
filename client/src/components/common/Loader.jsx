export default function Loader({
  size = "md",          // sm | md | lg
  fullScreen = false,   // overlay entire viewport
  text = "",
}) {
  const classes = [
    "sc-loader",
    `sc-loader--${size}`,
    fullScreen && "sc-loader--fullscreen",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} role="status" aria-live="polite">
      <div className="sc-loader__spinner" />
      {text && <p className="sc-loader__text">{text}</p>}
    </div>
  );
}