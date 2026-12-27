import { Link } from "react-router-dom";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";

/* ============================================================
   EMBEDDED STYLES
   ============================================================ */
function StatsCardStyles() {
  return (
    <style>{`
      .statsc {
        position: relative;
        display: flex;
        flex-direction: column;
        padding: 1.5rem 1.375rem;
        background: var(--sc-white);
        border: 1px solid var(--sc-border);
        border-radius: var(--sc-radius-lg);
        text-decoration: none;
        color: inherit;
        transition: transform var(--sc-transition),
          box-shadow var(--sc-transition),
          border-color var(--sc-transition);
        overflow: hidden;
        height: 100%;
      }
      a.statsc:hover,
      button.statsc:hover {
        transform: translateY(-4px);
        box-shadow: var(--sc-shadow-lg);
        border-color: var(--sc-accent);
        color: inherit;
      }
      a.statsc,
      button.statsc {
        cursor: pointer;
      }
      button.statsc {
        font-family: inherit;
        text-align: left;
        border: 1px solid var(--sc-border);
      }

      .statsc::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 3px;
        background: var(--sc-accent);
        opacity: 0;
        transition: opacity var(--sc-transition);
      }
      a.statsc:hover::before,
      button.statsc:hover::before { opacity: 1; }

      /* ---------- TOP ROW ---------- */
      .statsc__top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 1rem;
        gap: 0.5rem;
      }

      .statsc__icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 48px;
        height: 48px;
        border-radius: var(--sc-radius);
        font-size: 1.25rem;
        flex-shrink: 0;
      }
      .statsc__icon--gold {
        background: rgba(196, 154, 85, 0.15);
        color: var(--sc-accent);
      }
      .statsc__icon--navy {
        background: rgba(23, 35, 44, 0.08);
        color: var(--sc-primary);
      }
      .statsc__icon--success {
        background: #EAF6EC;
        color: var(--sc-success);
      }
      .statsc__icon--danger {
        background: #FDECEA;
        color: var(--sc-danger);
      }

      /* ---------- TREND ---------- */
      .statsc__trend {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        padding: 0.25rem 0.5rem;
        border-radius: var(--sc-radius-pill);
        font-size: 0.75rem;
        font-weight: 700;
        white-space: nowrap;
        flex-shrink: 0;
      }
      .statsc__trend--up {
        background: #EAF6EC;
        color: #1B5E20;
      }
      .statsc__trend--down {
        background: #FDECEA;
        color: #B71C1C;
      }
      .statsc__trend--flat {
        background: var(--sc-light);
        color: var(--sc-gray);
      }

      /* ---------- VALUE ---------- */
      .statsc__value {
        font-family: var(--sc-font-heading);
        font-size: 2rem;
        font-weight: 800;
        color: var(--sc-primary);
        line-height: 1;
        margin-bottom: 0.375rem;
      }

      .statsc__label {
        font-size: 0.875rem;
        color: var(--sc-gray);
        font-weight: 500;
        margin-bottom: 0.375rem;
      }

      .statsc__change {
        font-size: 0.75rem;
        color: var(--sc-gray);
      }

      /* ---------- SIZE VARIANTS ---------- */
      .statsc--sm {
        padding: 1.125rem 1rem;
      }
      .statsc--sm .statsc__icon {
        width: 40px;
        height: 40px;
        font-size: 1rem;
      }
      .statsc--sm .statsc__value {
        font-size: 1.5rem;
      }
      .statsc--sm .statsc__label {
        font-size: 0.8125rem;
      }

      /* ---------- RESPONSIVE ---------- */
      @media (max-width: 575px) {
        .statsc__value { font-size: 1.75rem; }
        .statsc__icon {
          width: 42px;
          height: 42px;
          font-size: 1.0625rem;
        }
      }
    `}</style>
  );
}

/* ============================================================
   STATS CARD
   ------------------------------------------------------------
   Props:
     label        : string — e.g. "Total Projects"
     value        : string | number — e.g. "24"
     icon         : JSX icon element
     trend        : "up" | "down" | "flat" (optional)
     change       : string — e.g. "+3" or "0"
     changeLabel  : string — e.g. "this month"
     color        : "gold" | "navy" | "success" | "danger"
     size         : "md" (default) | "sm"
     to           : react-router path → renders <Link>
     onClick      : function → renders <button>
     (if neither to nor onClick → renders <div>)
   ============================================================ */
export default function StatsCard({
  label,
  value,
  icon,
  trend,
  change,
  changeLabel,
  color = "gold",
  size = "md",
  to,
  onClick,
}) {
  const classes = `statsc ${size === "sm" ? "statsc--sm" : ""}`;

  const inner = (
    <>
      <div className="statsc__top">
        <div className={`statsc__icon statsc__icon--${color}`}>{icon}</div>

        {trend === "up" && (
          <span className="statsc__trend statsc__trend--up">
            <FaArrowUp /> {change}
          </span>
        )}
        {trend === "down" && (
          <span className="statsc__trend statsc__trend--down">
            <FaArrowDown /> {change}
          </span>
        )}
        {trend === "flat" && (
          <span className="statsc__trend statsc__trend--flat">{change}</span>
        )}
      </div>

      <div className="statsc__value">{value}</div>
      <div className="statsc__label">{label}</div>
      {changeLabel && <div className="statsc__change">{changeLabel}</div>}
    </>
  );

  /* Route link */
  if (to) {
    return (
      <>
        <StatsCardStyles />
        <Link to={to} className={classes}>
          {inner}
        </Link>
      </>
    );
  }

  /* Clickable button */
  if (onClick) {
    return (
      <>
        <StatsCardStyles />
        <button type="button" className={classes} onClick={onClick}>
          {inner}
        </button>
      </>
    );
  }

  /* Plain div */
  return (
    <>
      <StatsCardStyles />
      <div className={classes}>{inner}</div>
    </>
  );
}