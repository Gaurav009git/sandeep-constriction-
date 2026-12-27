import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBars,
  FaBell,
  FaUserCircle,
  FaSignOutAlt,
  FaExternalLinkAlt,
  FaCog,
  FaChevronDown,
  FaCheckCircle,
  FaEnvelope,
  FaHardHat,
} from "react-icons/fa";

/* ---------- Page title + breadcrumb map ---------- */
const pageMeta = {
  "/admin": { title: "Dashboard", crumb: "Dashboard" },
  "/admin/projects": { title: "Projects Management", crumb: "Projects" },
  "/admin/gallery": { title: "Gallery Management", crumb: "Gallery" },
  "/admin/services": { title: "Services Management", crumb: "Services" },
  "/admin/enquiries": { title: "Enquiries Management", crumb: "Enquiries" },
  "/admin/settings": { title: "Settings", crumb: "Settings" },
};

/* ---------- Dummy notifications ---------- */
const notifications = [
  {
    id: 1,
    icon: <FaEnvelope />,
    title: "New enquiry received",
    text: "Rajesh Sharma asked about Residential Construction",
    time: "2 min ago",
    unread: true,
  },
  {
    id: 2,
    icon: <FaCheckCircle />,
    title: "Project published",
    text: "Modern Villa is now live on the website",
    time: "1 hour ago",
    unread: true,
  },
  {
    id: 3,
    icon: <FaEnvelope />,
    title: "New enquiry received",
    text: "Priya Desai asked about Interior Design",
    time: "5 hours ago",
    unread: true,
  },
];

/* ============================================================
   EMBEDDED STYLES
   ============================================================ */
function HeaderStyles() {
  return (
    <style>{`
      .admin-header {
        position: sticky;
        top: 0;
        z-index: 100;
        display: flex;
        align-items: center;
        gap: 1rem;
        height: 64px;
        padding: 0 1.5rem;
        background: var(--sc-white);
        border-bottom: 1px solid var(--sc-border);
        box-shadow: var(--sc-shadow-sm);
      }

      /* ---------- LEFT ---------- */
      .admin-header__left {
        display: flex;
        align-items: center;
        gap: 1rem;
        min-width: 0;
        flex: 1;
      }
      .admin-header__hamburger {
        display: none;
        align-items: center;
        justify-content: center;
        width: 38px;
        height: 38px;
        background: transparent;
        border: none;
        border-radius: var(--sc-radius);
        color: var(--sc-primary);
        font-size: 1.125rem;
        cursor: pointer;
        transition: background var(--sc-transition);
        flex-shrink: 0;
      }
      .admin-header__hamburger:hover { background: var(--sc-light); }

      .admin-header__title-wrap {
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 0.0625rem;
      }
      .admin-header__title {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        font-family: var(--sc-font-heading);
        font-size: 1.0625rem;
        font-weight: 700;
        color: var(--sc-primary);
        margin: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .admin-header__title svg { color: var(--sc-accent); flex-shrink: 0; }

      .admin-header__crumb {
        display: flex;
        align-items: center;
        gap: 0.375rem;
        font-size: 0.75rem;
        color: var(--sc-gray);
        font-weight: 500;
      }
      .admin-header__crumb a {
        color: var(--sc-gray);
        text-decoration: none;
        transition: color var(--sc-transition);
      }
      .admin-header__crumb a:hover { color: var(--sc-accent); }
      .admin-header__crumb-sep { color: var(--sc-gray-light); }
      .admin-header__crumb-current {
        color: var(--sc-accent);
        font-weight: 600;
      }

      /* ---------- RIGHT ---------- */
      .admin-header__right {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        flex-shrink: 0;
      }

      .admin-header__icon-btn {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        background: transparent;
        border: none;
        border-radius: 50%;
        color: var(--sc-primary);
        font-size: 1rem;
        cursor: pointer;
        transition: background var(--sc-transition), color var(--sc-transition);
      }
      .admin-header__icon-btn:hover {
        background: var(--sc-light);
        color: var(--sc-accent);
      }
      .admin-header__icon-btn.is-active {
        background: var(--sc-light);
        color: var(--sc-accent);
      }

      .admin-header__badge {
        position: absolute;
        top: 6px;
        right: 6px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 16px;
        height: 16px;
        padding: 0 0.25rem;
        background: var(--sc-danger);
        color: var(--sc-white);
        border-radius: var(--sc-radius-pill);
        font-size: 0.5625rem;
        font-weight: 700;
        line-height: 1;
        border: 2px solid var(--sc-white);
      }

      /* ---------- USER MENU ---------- */
      .admin-header__user {
        position: relative;
      }
      .admin-header__user-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.375rem 0.625rem 0.375rem 0.375rem;
        background: transparent;
        border: 1px solid transparent;
        border-radius: var(--sc-radius-pill);
        cursor: pointer;
        transition: background var(--sc-transition), border-color var(--sc-transition);
        color: var(--sc-primary);
      }
      .admin-header__user-btn:hover,
      .admin-header__user-btn.is-open {
        background: var(--sc-light);
        border-color: var(--sc-border);
      }

      .admin-header__avatar {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 34px;
        height: 34px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--sc-accent), var(--sc-accent-dark));
        color: var(--sc-primary);
        font-family: var(--sc-font-heading);
        font-weight: 700;
        font-size: 0.875rem;
        flex-shrink: 0;
      }
      .admin-header__user-name {
        font-size: 0.875rem;
        font-weight: 600;
        color: var(--sc-primary);
        max-width: 120px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .admin-header__chevron {
        font-size: 0.6875rem;
        color: var(--sc-gray);
        transition: transform var(--sc-transition);
      }
      .admin-header__user-btn.is-open .admin-header__chevron {
        transform: rotate(180deg);
      }

      /* ---------- DROPDOWN ---------- */
      .admin-header__dropdown {
        position: absolute;
        top: calc(100% + 0.5rem);
        right: 0;
        min-width: 240px;
        background: var(--sc-white);
        border: 1px solid var(--sc-border);
        border-radius: var(--sc-radius);
        box-shadow: var(--sc-shadow-lg);
        overflow: hidden;
        z-index: 200;
      }

      /* Notifications dropdown variant */
      .admin-header__dropdown--wide {
        min-width: 320px;
      }

      .admin-header__dropdown-head {
        padding: 0.875rem 1rem;
        border-bottom: 1px solid var(--sc-border);
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .admin-header__dropdown-title {
        font-size: 0.875rem;
        font-weight: 700;
        color: var(--sc-primary);
        margin: 0;
      }
      .admin-header__dropdown-count {
        font-size: 0.75rem;
        color: var(--sc-accent);
        font-weight: 600;
      }

      .admin-header__dropdown-user {
        padding: 1rem;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        border-bottom: 1px solid var(--sc-border);
      }
      .admin-header__dropdown-user .admin-header__avatar {
        width: 44px;
        height: 44px;
        font-size: 1rem;
      }
      .admin-header__dropdown-user-info {
        min-width: 0;
        flex: 1;
      }
      .admin-header__dropdown-user-info strong {
        display: block;
        font-size: 0.9375rem;
        color: var(--sc-primary);
        line-height: 1.2;
        margin-bottom: 0.125rem;
      }
      .admin-header__dropdown-user-info span {
        display: block;
        font-size: 0.75rem;
        color: var(--sc-gray);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .admin-header__dropdown-list {
        padding: 0.375rem;
      }
      .admin-header__dropdown-item {
        display: flex;
        align-items: center;
        gap: 0.625rem;
        width: 100%;
        padding: 0.625rem 0.75rem;
        background: transparent;
        border: none;
        border-radius: var(--sc-radius-sm);
        color: var(--sc-ink);
        font-family: var(--sc-font-body);
        font-size: 0.875rem;
        font-weight: 500;
        text-align: left;
        text-decoration: none;
        cursor: pointer;
        transition: background var(--sc-transition), color var(--sc-transition);
      }
      .admin-header__dropdown-item:hover {
        background: var(--sc-light);
        color: var(--sc-primary);
      }
      .admin-header__dropdown-item svg {
        font-size: 0.8125rem;
        color: var(--sc-gray);
        flex-shrink: 0;
        width: 14px;
      }
      .admin-header__dropdown-item:hover svg { color: var(--sc-accent); }

      .admin-header__dropdown-divider {
        height: 1px;
        background: var(--sc-border);
        margin: 0.375rem 0.5rem;
      }

      .admin-header__dropdown-item--danger { color: var(--sc-danger); }
      .admin-header__dropdown-item--danger svg { color: var(--sc-danger); }
      .admin-header__dropdown-item--danger:hover {
        background: #FDECEA;
        color: var(--sc-danger);
      }
      .admin-header__dropdown-item--danger:hover svg { color: var(--sc-danger); }

      /* Notification items */
      .admin-header__notif-list {
        max-height: 320px;
        overflow-y: auto;
        padding: 0.375rem;
      }
      .admin-header__notif {
        display: flex;
        gap: 0.75rem;
        padding: 0.75rem;
        border-radius: var(--sc-radius-sm);
        cursor: pointer;
        transition: background var(--sc-transition);
      }
      .admin-header__notif:hover { background: var(--sc-light); }
      .admin-header__notif-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        border-radius: 50%;
        background: rgba(196, 154, 85, 0.15);
        color: var(--sc-accent);
        font-size: 0.875rem;
        flex-shrink: 0;
      }
      .admin-header__notif-content { flex: 1; min-width: 0; }
      .admin-header__notif-title {
        font-size: 0.8125rem;
        font-weight: 600;
        color: var(--sc-primary);
        margin-bottom: 0.125rem;
      }
      .admin-header__notif-text {
        font-size: 0.75rem;
        color: var(--sc-gray);
        line-height: 1.4;
        margin-bottom: 0.25rem;
      }
      .admin-header__notif-time {
        font-size: 0.6875rem;
        color: var(--sc-gray-light);
        font-weight: 500;
      }
      .admin-header__notif-unread-dot {
        width: 8px;
        height: 8px;
        background: var(--sc-accent);
        border-radius: 50%;
        flex-shrink: 0;
        align-self: flex-start;
        margin-top: 0.5rem;
      }

      .admin-header__dropdown-footer {
        padding: 0.75rem 1rem;
        border-top: 1px solid var(--sc-border);
        text-align: center;
      }
      .admin-header__dropdown-footer a {
        font-size: 0.8125rem;
        font-weight: 600;
        color: var(--sc-accent);
        text-decoration: none;
      }
      .admin-header__dropdown-footer a:hover {
        color: var(--sc-accent-dark);
        text-decoration: underline;
      }

      /* ---------- RESPONSIVE ---------- */
      @media (max-width: 992px) {
        .admin-header__hamburger { display: inline-flex; }
        .admin-header { padding: 0 1rem; }
      }

      @media (max-width: 575px) {
        .admin-header__title { font-size: 0.9375rem; }
        .admin-header__crumb { display: none; }
        .admin-header__user-name { display: none; }
        .admin-header__user-btn { padding: 0.25rem; }
        .admin-header__dropdown { min-width: 280px; }
        .admin-header__dropdown--wide { min-width: 280px; }
      }
    `}</style>
  );
}

/* ============================================================
   ADMIN HEADER
   ============================================================ */
export default function AdminHeader({ onMenuClick = () => {} }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [userOpen, setUserOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userEmail, setUserEmail] = useState("admin@sandeepconstruction.com");

  const userRef = useRef(null);
  const notifRef = useRef(null);

  /* Read logged-in email */
  useEffect(() => {
    const email = localStorage.getItem("sc_admin_email");
    if (email) setUserEmail(email);
  }, []);

  /* Close dropdowns on outside click */
  useEffect(() => {
    const handleClick = (e) => {
      if (userRef.current && !userRef.current.contains(e.target)) {
        setUserOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  /* Close dropdowns on Escape */
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") {
        setUserOpen(false);
        setNotifOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  /* Close dropdowns on route change */
  useEffect(() => {
    setUserOpen(false);
    setNotifOpen(false);
  }, [location.pathname]);

  /* Logout */
  const handleLogout = () => {
    localStorage.removeItem("sc_admin_token");
    localStorage.removeItem("sc_admin_email");
    localStorage.removeItem("sc_admin_remember");
    navigate("/admin/login", { replace: true });
  };

  /* Current page meta */
  const meta = pageMeta[location.pathname] || {
    title: "Admin",
    crumb: "Admin",
  };

  const unreadCount = notifications.filter((n) => n.unread).length;
  const initials = userEmail.charAt(0).toUpperCase();

  return (
    <>
      <HeaderStyles />

      <header className="admin-header">
        {/* ---------- LEFT ---------- */}
        <div className="admin-header__left">
          <button
            type="button"
            className="admin-header__hamburger"
            onClick={onMenuClick}
            aria-label="Open sidebar"
          >
            <FaBars />
          </button>

          <div className="admin-header__title-wrap">
            <h1 className="admin-header__title">
              <FaHardHat /> {meta.title}
            </h1>
            <div className="admin-header__crumb">
              <Link to="/admin">Admin</Link>
              <span className="admin-header__crumb-sep">/</span>
              <span className="admin-header__crumb-current">{meta.crumb}</span>
            </div>
          </div>
        </div>

        {/* ---------- RIGHT ---------- */}
        <div className="admin-header__right">
          {/* Notifications */}
          <div ref={notifRef} style={{ position: "relative" }}>
            <button
              type="button"
              className={`admin-header__icon-btn ${
                notifOpen ? "is-active" : ""
              }`}
              onClick={() => {
                setNotifOpen((v) => !v);
                setUserOpen(false);
              }}
              aria-label={`Notifications (${unreadCount} unread)`}
            >
              <FaBell />
              {unreadCount > 0 && (
                <span className="admin-header__badge">{unreadCount}</span>
              )}
            </button>

            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  className="admin-header__dropdown admin-header__dropdown--wide"
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                >
                  <div className="admin-header__dropdown-head">
                    <h4 className="admin-header__dropdown-title">Notifications</h4>
                    <span className="admin-header__dropdown-count">
                      {unreadCount} unread
                    </span>
                  </div>

                  <div className="admin-header__notif-list">
                    {notifications.map((n) => (
                      <div key={n.id} className="admin-header__notif">
                        <span className="admin-header__notif-icon">
                          {n.icon}
                        </span>
                        <div className="admin-header__notif-content">
                          <div className="admin-header__notif-title">
                            {n.title}
                          </div>
                          <div className="admin-header__notif-text">
                            {n.text}
                          </div>
                          <div className="admin-header__notif-time">
                            {n.time}
                          </div>
                        </div>
                        {n.unread && (
                          <span className="admin-header__notif-unread-dot" />
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="admin-header__dropdown-footer">
                    <Link to="/admin/enquiries" onClick={() => setNotifOpen(false)}>
                      View all enquiries →
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User menu */}
          <div ref={userRef} className="admin-header__user">
            <button
              type="button"
              className={`admin-header__user-btn ${
                userOpen ? "is-open" : ""
              }`}
              onClick={() => {
                setUserOpen((v) => !v);
                setNotifOpen(false);
              }}
              aria-label="User menu"
              aria-haspopup="true"
              aria-expanded={userOpen}
            >
              <span className="admin-header__avatar">{initials}</span>
              <span className="admin-header__user-name">Admin</span>
              <FaChevronDown className="admin-header__chevron" />
            </button>

            <AnimatePresence>
              {userOpen && (
                <motion.div
                  className="admin-header__dropdown"
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                >
                  <div className="admin-header__dropdown-user">
                    <span className="admin-header__avatar">{initials}</span>
                    <div className="admin-header__dropdown-user-info">
                      <strong>Admin</strong>
                      <span title={userEmail}>{userEmail}</span>
                    </div>
                  </div>

                  <div className="admin-header__dropdown-list">
                    <Link
                      to="/admin/settings"
                      className="admin-header__dropdown-item"
                      onClick={() => setUserOpen(false)}
                    >
                      <FaUserCircle /> My Profile
                    </Link>

                    <Link
                      to="/admin/settings"
                      className="admin-header__dropdown-item"
                      onClick={() => setUserOpen(false)}
                    >
                      <FaCog /> Settings
                    </Link>

                    <Link
                      to="/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="admin-header__dropdown-item"
                      onClick={() => setUserOpen(false)}
                    >
                      <FaExternalLinkAlt /> View Website
                    </Link>

                    <div className="admin-header__dropdown-divider" />

                    <button
                      type="button"
                      className="admin-header__dropdown-item admin-header__dropdown-item--danger"
                      onClick={handleLogout}
                    >
                      <FaSignOutAlt /> Logout
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>
    </>
  );
}