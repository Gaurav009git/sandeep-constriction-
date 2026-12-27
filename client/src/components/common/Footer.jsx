import { Link } from "react-router-dom";
import {
  FaHardHat,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";

const quickLinks = [
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

const services = [
  "Residential Construction",
  "Commercial Projects",
  "Interior Design",
  "Renovation & Remodeling",
];

export default function Footer() {
  return (
    <footer className="sc-footer">
      <div className="sc-container">
        <div className="sc-footer__grid">
          {/* About column */}
          <div className="sc-footer__col sc-footer__about">
            <Link to="/" className="sc-footer__logo">
              <FaHardHat />
              <span className="sc-footer__logo-brand">Sandeep</span>
              <span className="sc-footer__logo-suffix">Construction</span>
            </Link>
            <p>
              Building dreams with quality, trust, and craftsmanship. We
              deliver residential and commercial projects on time and on
              budget.
            </p>
            <div className="sc-footer__social">
              <a href="#" aria-label="Facebook"><FaFacebookF /></a>
              <a href="#" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
              <a href="#" aria-label="Twitter"><FaTwitter /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="sc-footer__col">
            <h4 className="sc-footer__heading">Quick Links</h4>
            <ul className="sc-footer__links">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="sc-footer__col">
            <h4 className="sc-footer__heading">Services</h4>
            <ul className="sc-footer__links">
              {services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="sc-footer__col">
            <h4 className="sc-footer__heading">Contact</h4>
            <ul className="sc-footer__contact">
              <li>
                <FaMapMarkerAlt />
                <span>123 Main Street, City, State – 000000</span>
              </li>
              <li>
                <FaPhoneAlt />
                <a href="tel:+910000000000">+91 00000 00000</a>
              </li>
              <li>
                <FaEnvelope />
                <a href="mailto:info@sandeepconstruction.com">
                  info@sandeepconstruction.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="sc-footer__bottom">
          <p>
            © {new Date().getFullYear()} Sandeep Construction. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}