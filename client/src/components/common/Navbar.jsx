import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaBars, FaTimes, FaHardHat } from "react-icons/fa";
import Button from "./Button";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sc-navbar">
      <div className="sc-container sc-navbar__inner">
        <Link to="/" className="sc-navbar__logo" onClick={close}>
          <FaHardHat />
          <span className="sc-navbar__logo-brand">Sandeep</span>
          <span className="sc-navbar__logo-suffix">Construction</span>
        </Link>

        <button
          type="button"
          className="sc-navbar__toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>

        <nav className={`sc-navbar__nav ${open ? "is-open" : ""}`}>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              onClick={close}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {l.label}
            </NavLink>
          ))}

          <Button
            to="/contact"
            variant="primary"
            size="sm"
            className="sc-navbar__cta"
            onClick={close}
          >
            Get a Quote
          </Button>
        </nav>
      </div>
    </header>
  );
}