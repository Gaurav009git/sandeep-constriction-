import { useState, useEffect } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaHardHat,
  FaChartPie,
  FaProjectDiagram,
  FaImages,
  FaTools,
  FaEnvelope,
  FaCog,
  FaSignOutAlt,
  FaTimes,
  FaExternalLinkAlt,
  FaUserCircle,
} from "react-icons/fa";

/* ---------- Navigation items ---------- */
const navItems = [
  { to: "/admin",           label: "Dashboard", icon: <FaChartPie />,       end: true },
  { to: "/admin/projects",  label: "Projects",  icon: <FaProjectDiagram /> },
  { to: "/admin/gallery",   label: "Gallery",   icon: <FaImages /> },
  { to: "/admin/services",  label: "Services",  icon: <FaTools /> },
  { to: "/admin/enquiries", label: "Enquiries", icon: <FaEnvelope />,      badge: 3 },
  { to: "/admin/settings",  label: "Settings",  icon: <FaCog /> },
];

/* ============================================================
   EMBEDDED STYLES
   ============================================================ */
function SidebarStyles() {
  return (
    <style>{`
      /* ---------- SIDEBAR SHELL ---------- */
      .admin-sidebar {
        position: fixed;
        top: 0;
        left: 0;
        bottom: 0;
        width: 260px;
        background: var(--sc-primary);
        color: var(--sc-white);
        display: flex;
        flex-direction: column;
        z-index: 1100;
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        box-shadow: 4px 0 24px rgba(15, 26, 33, 0.15);
      }

      /* ---------- OVERLAY (mobile) ---------- */
      .admin-sidebar__overlay {
        position: fixed;
        inset: 0;
        background: rgba(15, 26, 33, 0.6);
        backdrop-filter: blur(4px);
        z-index: 1099;
      }

      /* ---------- BRAND ---------- */
      .admin-sidebar__brand {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 1.25rem 1.25rem 1.25rem 1.5rem;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        flex-shrink: 0;
      }

      .admin-sidebar__logo {
        display: inline-flex;
        align-items: center;
        gap: 0.75rem;
        text-decoration: none;
        color: var(--sc-white);
        min-width: 0;
      }
      .admin-sidebar__logo:hover { color: var(--sc-white); }

      .admin-sidebar__logo svg {
        color: var(--sc-accent);
        width: 1.75rem;
        height: 1.75rem;
        flex-shrink: 0;
      }

      .admin-sidebar__logo-text {
        display: flex;
        flex-direction: column;
        line-height: 1.15;
        min-width: 0;
      }
      .admin-sidebar__logo-brand {
        font-family: var(--sc-font-heading);
        font-size: 0.9375rem;
        font-weight: 700;
        color: var(--sc-white);
      }
      .admin-sidebar__logo-suffix {
        font-family: var(--sc-font-body);
        font-size: 0.75rem;
        font-weight: 500;
        color: var(--sc-accent);
        letter-spacing: 0.02em;
      }

      .admin-sidebar__close {
        display: none;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        background: rgba(255, 255, 255, 0.08);
        border: none;
        border-radius: 50%;
        color: var(--sc-white);
        font-size: 0.9375rem;
        cursor: pointer;
        transition: background var(--sc-transition), transform var(--sc-transition);
        flex-shrink: 0;
      }
      .admin-sidebar__close:hover {
        background: var(--sc-accent);
        color: var(--sc-primary);
        transform: rotate(90deg);
      }

      /* ---------- NAVIGATION ---------- */
      .admin-sidebar__nav {
        flex: 1;
        overflow-y: auto;
        padding: 1.25rem 0.75rem;
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
      }

      .admin-sidebar__section-label {
        padding: 0.5rem 0.75rem;
        margin-bottom: 0.5rem;
        font-size: 0.6875rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: rgba(255, 255, 255, 0.45);
      }

      .admin-sidebar__link {
        position: relative;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.75rem 0.875rem;
        border-radius: var(--sc-radius);
        color: rgba(255, 255, 255, 0.78);
        font-family: var(--sc-font-body);
        font-size: 0.9375rem;
        font-weight: 500;
        text-decoration: none;
        transition: background var(--sc-transition),
          color var(--sc-transition),
          transform var(--sc-transition);
      }
      .admin-sidebar__link:hover {
        background: rgba(255, 255, 255, 0.06);
        color: var(--sc-white);
      }

      .admin-sidebar__link.is-active {
        background: rgba(196, 154, 85, 0.15);
        color: var(--sc-white);
        font-weight: 600;
      }
      .admin-sidebar__link.is-active::before {
        content: "";
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
        width: 3px;
        height: 60%;
        background: var(--sc-accent);
        border-radius: 0 3px 3px 0;
      }

      .admin-sidebar__link-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 20px;
        font-size: 0.9375rem;
        flex-shrink: 0;
      }

      .admin-sidebar__link.is-active .admin-sidebar__link-icon {
        color: var(--sc-accent);
      }

      .admin-sidebar__link-label {
        flex: 1;
        min-width: 0;
      }

      .admin-sidebar__badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 20px;
        height: 20px;
        padding: 0 0.375rem;
        background: var(--sc-accent);
        color: var(--sc-primary);
        border-radius: var(--sc-radius-pill);
        font-size: 0.6875rem;
        font-weight: 700;
        line-height: 1;
      }

      /* ---------- FOOTER ---------- */
      .admin-sidebar__footer {
        flex-shrink: 0;
        padding: 1rem 0.75rem 1.25rem;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
      }

      .admin-sidebar__user {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.75rem;
        margin-bottom: 0.5rem;
        border-radius: var(--sc-radius);
        background: rgba(255, 255, 255, 0.06);
        min-width: 0;
      }

      .admin-sidebar__avatar {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 38px;
        height: 38px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--sc-accent), var(--sc-accent-dark));
        color: var(--sc-primary);
        font-size: 1.25rem;
        flex-shrink: 0;
      }

      .admin-sidebar__user-info {
        display: flex;
        flex-direction: column;
        min-width: 0;
        gap: 0.125rem;
      }
      .admin-sidebar__user-info strong {
        font-size: 0.875rem;
        font-weight: 600;
        color: var(--sc-white);
        line-height: 1.2;
      }
      .admin-sidebar__user-info span {
        font-size: 0.75rem;
        color: rgba(255, 255, 255, 0.55);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.2;
      }

      .admin-sidebar__action,
      .admin-sidebar__logout {
        display: flex;
        align-items: center;
        gap: 0.625rem;
        width: 100%;
        padding: 0.625rem 0.875rem;
        border: none;
        border-radius: var(--sc-radius);
        background: transparent;
        color: rgba(255, 255, 255, 0.78);
        font-family: var(--sc-font-body);
        font-size: 0.875rem;
        font-weight: 500;
        text-decoration: none;
        text-align: left;
        cursor: pointer;
        transition: background var(--sc-transition), color var(--sc-transition);
      }
      .admin-sidebar__action:hover {
        background: rgba(255, 255, 255, 0.06);
        color: var(--sc-white);
      }
      .admin-sidebar__logout:hover {
        background: rgba(198, 40, 40, 0.2);
        color: #FF8A80;
      }
      .admin-sidebar__action svg,
      .admin-sidebar__logout svg {
        font-size: 0.875rem;
        flex-shrink: 0;
      }

      /* ---------- MOBILE ---------- */
      @media (max-width: 992px) {
        .admin-sidebar {
          transform: translateX(-100%);
        }
        .admin-sidebar.is-open {
          transform: translateX(0);
          box-shadow: 8px 0 48px rgba(15, 26, 33, 0.35);
        }
        .admin-sidebar__close {
          display: inline-flex;
        }
      }

      /* ---------- DESKTOP ---------- */
      @media (min-width: 993px) {
        .admin-sidebar__overlay { display: none; }
      }
    `}</style>
  );
}

/* ============================================================
   ADMIN SIDEBAR
   ============================================================ */
export default function AdminSidebar({ isOpen = false, onClose = () => {} }) {
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState("admin@sandeepconstruction.com");

  /* Read logged-in email from localStorage */
  useEffect(() => {
    const email = localStorage.getItem("sc_admin_email");
    if (email) setUserEmail(email);
  }, []);

  /* Close on Escape key (mobile) */
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  /* Logout */
  const handleLogout = () => {
    localStorage.removeItem("sc_admin_token");
    localStorage.removeItem("sc_admin_email");
    localStorage.removeItem("sc_admin_remember");
    navigate("/admin/login", { replace: true });
  };

  return (
    <>
      <SidebarStyles />

      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="admin-sidebar__overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`admin-sidebar ${isOpen ? "is-open" : ""}`}
        aria-label="Admin sidebar"
      >
        {/* Brand */}
        <div className="admin-sidebar__brand">
          <Link to="/admin" className="admin-sidebar__logo" onClick={onClose}>
            <FaHardHat />
            <span className="admin-sidebar__logo-text">
              <span className="admin-sidebar__logo-brand">Sandeep</span>
              <span className="admin-sidebar__logo-suffix">Construction</span>
            </span>
          </Link>

          <button
            type="button"
            className="admin-sidebar__close"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <FaTimes />
          </button>
        </div>

        {/* Navigation */}
        <nav className="admin-sidebar__nav" aria-label="Admin navigation">
          <div className="admin-sidebar__section-label">Main Menu</div>

          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                `admin-sidebar__link ${isActive ? "is-active" : ""}`
              }
            >
              <span className="admin-sidebar__link-icon">{item.icon}</span>
              <span className="admin-sidebar__link-label">{item.label}</span>
              {item.badge != null && (
                <span className="admin-sidebar__badge">{item.badge}</span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="admin-sidebar__footer">
          {/* User info */}
          <div className="admin-sidebar__user">
            <div className="admin-sidebar__avatar">
              <FaUserCircle />
            </div>
            <div className="admin-sidebar__user-info">
              <strong>Admin</strong>
              <span title={userEmail}>{userEmail}</span>
            </div>
          </div>

          {/* View website */}
          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className="admin-sidebar__action"
          >
            <FaExternalLinkAlt />
            <span>View Website</span>
          </Link>

          {/* Logout */}
          <button
            type="button"
            className="admin-sidebar__logout"
            onClick={handleLogout}
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}