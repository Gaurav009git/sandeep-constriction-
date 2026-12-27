import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaProjectDiagram,
  FaImages,
  FaTools,
  FaEnvelope,
  FaArrowUp,
  FaArrowDown,
  FaArrowRight,
  FaPlus,
  FaEye,
  FaCheckCircle,
  FaClock,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaExternalLinkAlt,
  FaChartLine,
  FaUsers,
  FaStar,
  FaEyeSlash,
  FaSpinner,
} from "react-icons/fa";

/* ---------- Animation variants ---------- */
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

/* ============================================================
   DUMMY DATA (replace with API later)
   ============================================================ */
const statsData = [
  {
    label: "Total Projects",
    value: "24",
    change: "+3",
    changeLabel: "this month",
    trend: "up",
    icon: <FaProjectDiagram />,
    color: "gold",
    to: "/admin/projects",
  },
  {
    label: "Gallery Images",
    value: "156",
    change: "+12",
    changeLabel: "this week",
    trend: "up",
    icon: <FaImages />,
    color: "navy",
    to: "/admin/gallery",
  },
  {
    label: "Active Services",
    value: "6",
    change: "0",
    changeLabel: "no change",
    trend: "flat",
    icon: <FaTools />,
    color: "gold",
    to: "/admin/services",
  },
  {
    label: "New Enquiries",
    value: "12",
    change: "+5",
    changeLabel: "this week",
    trend: "up",
    icon: <FaEnvelope />,
    color: "navy",
    to: "/admin/enquiries",
  },
];

const recentEnquiries = [
  {
    id: 1,
    name: "Rajesh Sharma",
    email: "rajesh@example.com",
    phone: "+91 98765 43210",
    service: "Residential Construction",
    message: "Looking to build a 3BHK villa in Mumbai. Please share a quote.",
    status: "new",
    date: "2 hours ago",
  },
  {
    id: 2,
    name: "Priya Desai",
    email: "priya@example.com",
    phone: "+91 87654 32109",
    service: "Interior Design",
    message: "Need interior design for a 2BHK apartment.",
    status: "new",
    date: "5 hours ago",
  },
  {
    id: 3,
    name: "Amit Patel",
    email: "amit@example.com",
    phone: "+91 76543 21098",
    service: "Commercial Construction",
    message: "Planning an office complex in Pune. Need consultation.",
    status: "contacted",
    date: "1 day ago",
  },
  {
    id: 4,
    name: "Sunita Reddy",
    email: "sunita@example.com",
    phone: "+91 65432 10987",
    service: "Renovation & Remodeling",
    message: "Want to renovate an old family home in Jaipur.",
    status: "contacted",
    date: "2 days ago",
  },
  {
    id: 5,
    name: "Vikram Singh",
    email: "vikram@example.com",
    phone: "+91 54321 09876",
    service: "Architecture & Design",
    message: "Need architectural plans for a commercial building.",
    status: "resolved",
    date: "3 days ago",
  },
];

const recentProjects = [
  {
    id: 1,
    title: "Modern Villa",
    category: "Residential",
    location: "Mumbai, Maharashtra",
    image: "https://picsum.photos/seed/sc-dash-p1/120/120",
    status: "published",
    date: "Added 3 days ago",
    views: 234,
  },
  {
    id: 2,
    title: "Corporate Office Complex",
    category: "Commercial",
    location: "Pune, Maharashtra",
    image: "https://picsum.photos/seed/sc-dash-p2/120/120",
    status: "published",
    date: "Added 1 week ago",
    views: 189,
  },
  {
    id: 3,
    title: "Luxury Apartment",
    category: "Interior",
    location: "Bangalore, Karnataka",
    image: "https://picsum.photos/seed/sc-dash-p3/120/120",
    status: "draft",
    date: "Added 2 weeks ago",
    views: 0,
  },
  {
    id: 4,
    title: "Heritage Home Renovation",
    category: "Renovation",
    location: "Jaipur, Rajasthan",
    image: "https://picsum.photos/seed/sc-dash-p4/120/120",
    status: "published",
    date: "Added 3 weeks ago",
    views: 156,
  },
];

/* Monthly enquiries (for chart) */
const monthlyData = [
  { month: "Jan", value: 8 },
  { month: "Feb", value: 12 },
  { month: "Mar", value: 15 },
  { month: "Apr", value: 10 },
  { month: "May", value: 18 },
  { month: "Jun", value: 22 },
  { month: "Jul", value: 16 },
  { month: "Aug", value: 24 },
  { month: "Sep", value: 28 },
  { month: "Oct", value: 20 },
  { month: "Nov", value: 26 },
  { month: "Dec", value: 30 },
];

const quickActions = [
  {
    label: "Add New Project",
    description: "Create a new portfolio project",
    icon: <FaProjectDiagram />,
    to: "/admin/projects",
    color: "gold",
  },
  {
    label: "Upload Images",
    description: "Add photos to the gallery",
    icon: <FaImages />,
    to: "/admin/gallery",
    color: "navy",
  },
  {
    label: "Manage Services",
    description: "Edit service offerings",
    icon: <FaTools />,
    to: "/admin/services",
    color: "gold",
  },
  {
    label: "View Enquiries",
    description: "Check new client messages",
    icon: <FaEnvelope />,
    to: "/admin/enquiries",
    color: "navy",
  },
];

/* ============================================================
   EMBEDDED STYLES
   ============================================================ */
function DashboardStyles() {
  return (
    <style>{`
      /* ---------- PAGE ---------- */
      .dash {
        padding: 1.75rem 0 3rem;
        background: var(--sc-light);
        min-height: 100vh;
      }

      /* ---------- WELCOME ---------- */
      .dash-welcome {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1.5rem;
        flex-wrap: wrap;
        margin-bottom: 2rem;
      }
      .dash-welcome__text h1 {
        font-size: clamp(1.5rem, 3vw, 2rem);
        color: var(--sc-primary);
        margin-bottom: 0.375rem;
      }
      .dash-welcome__text p {
        color: var(--sc-gray);
        font-size: 0.9375rem;
        margin: 0;
      }
      .dash-welcome__actions {
        display: flex;
        gap: 0.75rem;
        flex-wrap: wrap;
      }
      .dash-welcome__btn {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.625rem 1.25rem;
        border-radius: var(--sc-radius);
        font-family: var(--sc-font-body);
        font-size: 0.875rem;
        font-weight: 600;
        text-decoration: none;
        cursor: pointer;
        border: 1.5px solid transparent;
        transition: all var(--sc-transition);
      }
      .dash-welcome__btn--primary {
        background: var(--sc-accent);
        color: var(--sc-primary);
      }
      .dash-welcome__btn--primary:hover {
        background: var(--sc-accent-dark);
        transform: translateY(-2px);
        box-shadow: var(--sc-shadow);
        color: var(--sc-primary);
      }
      .dash-welcome__btn--outline {
        background: var(--sc-white);
        border-color: var(--sc-border);
        color: var(--sc-primary);
      }
      .dash-welcome__btn--outline:hover {
        border-color: var(--sc-accent);
        color: var(--sc-accent);
        transform: translateY(-2px);
      }

      /* ---------- STATS GRID ---------- */
      .dash-stats {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 1.25rem;
        margin-bottom: 1.75rem;
      }
      .dash-stat {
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
      }
      .dash-stat:hover {
        transform: translateY(-4px);
        box-shadow: var(--sc-shadow-lg);
        border-color: var(--sc-accent);
        color: inherit;
      }
      .dash-stat::before {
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
      .dash-stat:hover::before { opacity: 1; }

      .dash-stat__top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 1rem;
      }
      .dash-stat__icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 48px;
        height: 48px;
        border-radius: var(--sc-radius);
        font-size: 1.25rem;
      }
      .dash-stat__icon--gold {
        background: rgba(196, 154, 85, 0.15);
        color: var(--sc-accent);
      }
      .dash-stat__icon--navy {
        background: rgba(23, 35, 44, 0.08);
        color: var(--sc-primary);
      }
      .dash-stat__trend {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        padding: 0.25rem 0.5rem;
        border-radius: var(--sc-radius-pill);
        font-size: 0.75rem;
        font-weight: 700;
      }
      .dash-stat__trend--up {
        background: #EAF6EC;
        color: #1B5E20;
      }
      .dash-stat__trend--down {
        background: #FDECEA;
        color: #B71C1C;
      }
      .dash-stat__trend--flat {
        background: var(--sc-light);
        color: var(--sc-gray);
      }
      .dash-stat__value {
        font-family: var(--sc-font-heading);
        font-size: 2rem;
        font-weight: 800;
        color: var(--sc-primary);
        line-height: 1;
        margin-bottom: 0.375rem;
      }
      .dash-stat__label {
        font-size: 0.875rem;
        color: var(--sc-gray);
        font-weight: 500;
        margin-bottom: 0.375rem;
      }
      .dash-stat__change {
        font-size: 0.75rem;
        color: var(--sc-gray);
      }

      /* ---------- MAIN GRID ---------- */
      .dash-grid {
        display: grid;
        grid-template-columns: 1.4fr 1fr;
        gap: 1.5rem;
        margin-bottom: 1.75rem;
      }
      .dash-grid--2 {
        grid-template-columns: 1fr 1fr;
      }

      /* ---------- CARD ---------- */
      .dash-card {
        background: var(--sc-white);
        border: 1px solid var(--sc-border);
        border-radius: var(--sc-radius-lg);
        overflow: hidden;
      }
      .dash-card__header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        padding: 1.25rem 1.5rem;
        border-bottom: 1px solid var(--sc-border);
      }
      .dash-card__title {
        display: flex;
        align-items: center;
        gap: 0.625rem;
        font-family: var(--sc-font-heading);
        font-size: 1.0625rem;
        font-weight: 700;
        color: var(--sc-primary);
        margin: 0;
      }
      .dash-card__title svg {
        color: var(--sc-accent);
        font-size: 1rem;
      }
      .dash-card__view-all {
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        font-size: 0.8125rem;
        font-weight: 600;
        color: var(--sc-accent);
        text-decoration: none;
        transition: color var(--sc-transition), gap var(--sc-transition);
      }
      .dash-card__view-all:hover {
        color: var(--sc-accent-dark);
        gap: 0.5rem;
      }
      .dash-card__body {
        padding: 1.25rem 1.5rem;
      }

      /* ---------- ENQUIRIES TABLE ---------- */
      .dash-enq-list {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
      }
      .dash-enq {
        display: flex;
        align-items: flex-start;
        gap: 0.875rem;
        padding: 0.875rem;
        border-radius: var(--sc-radius);
        background: var(--sc-light);
        border: 1px solid transparent;
        transition: border-color var(--sc-transition),
          background var(--sc-transition);
      }
      .dash-enq:hover {
        border-color: var(--sc-accent);
        background: var(--sc-white);
      }
      .dash-enq__avatar {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--sc-primary), var(--sc-primary-light));
        color: var(--sc-accent);
        font-family: var(--sc-font-heading);
        font-weight: 700;
        font-size: 0.9375rem;
        flex-shrink: 0;
      }
      .dash-enq__content {
        flex: 1;
        min-width: 0;
      }
      .dash-enq__top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        margin-bottom: 0.25rem;
        flex-wrap: wrap;
      }
      .dash-enq__name {
        font-size: 0.9375rem;
        font-weight: 600;
        color: var(--sc-primary);
      }
      .dash-enq__date {
        font-size: 0.75rem;
        color: var(--sc-gray);
        white-space: nowrap;
      }
      .dash-enq__subject {
        font-size: 0.8125rem;
        font-weight: 600;
        color: var(--sc-accent);
        margin-bottom: 0.25rem;
      }
      .dash-enq__message {
        font-size: 0.875rem;
        color: var(--sc-gray);
        line-height: 1.5;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        margin: 0;
      }
      .dash-enq__meta {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        margin-top: 0.5rem;
        font-size: 0.75rem;
        color: var(--sc-gray);
      }
      .dash-enq__meta-item {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
      }
      .dash-enq__meta-item svg {
        color: var(--sc-accent);
        font-size: 0.6875rem;
      }
      .dash-enq__status {
        display: inline-flex;
        align-items: center;
        padding: 0.1875rem 0.5rem;
        border-radius: var(--sc-radius-pill);
        font-size: 0.6875rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        flex-shrink: 0;
      }
      .dash-enq__status--new {
        background: rgba(196, 154, 85, 0.18);
        color: var(--sc-accent-dark);
      }
      .dash-enq__status--contacted {
        background: rgba(25, 118, 210, 0.15);
        color: var(--sc-info);
      }
      .dash-enq__status--resolved {
        background: #EAF6EC;
        color: var(--sc-success);
      }

      /* ---------- PROJECTS LIST ---------- */
      .dash-proj-list {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
      }
      .dash-proj {
        display: flex;
        align-items: center;
        gap: 0.875rem;
        padding: 0.75rem;
        border-radius: var(--sc-radius);
        background: var(--sc-light);
        text-decoration: none;
        color: inherit;
        transition: background var(--sc-transition), border-color var(--sc-transition);
        border: 1px solid transparent;
      }
      .dash-proj:hover {
        background: var(--sc-white);
        border-color: var(--sc-accent);
        color: inherit;
      }
      .dash-proj__img {
        width: 56px;
        height: 56px;
        border-radius: var(--sc-radius);
        overflow: hidden;
        flex-shrink: 0;
        background: var(--sc-border);
      }
      .dash-proj__img img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .dash-proj__content {
        flex: 1;
        min-width: 0;
      }
      .dash-proj__title {
        font-size: 0.9375rem;
        font-weight: 600;
        color: var(--sc-primary);
        margin-bottom: 0.125rem;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .dash-proj__location {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        font-size: 0.75rem;
        color: var(--sc-gray);
        margin-bottom: 0.25rem;
      }
      .dash-proj__location svg {
        color: var(--sc-accent);
        font-size: 0.6875rem;
      }
      .dash-proj__stats {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-size: 0.75rem;
        color: var(--sc-gray);
      }
      .dash-proj__stat {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
      }
      .dash-proj__stat svg {
        font-size: 0.6875rem;
      }
      .dash-proj__status {
        display: inline-flex;
        align-items: center;
        padding: 0.1875rem 0.5rem;
        border-radius: var(--sc-radius-pill);
        font-size: 0.6875rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        flex-shrink: 0;
      }
      .dash-proj__status--published {
        background: #EAF6EC;
        color: var(--sc-success);
      }
      .dash-proj__status--draft {
        background: var(--sc-light);
        color: var(--sc-gray);
      }

      /* ---------- CHART ---------- */
      .dash-chart {
        display: flex;
        align-items: flex-end;
        gap: 0.625rem;
        height: 200px;
        padding: 0.75rem 0;
      }
      .dash-chart__bar-wrap {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.5rem;
        height: 100%;
        justify-content: flex-end;
      }
      .dash-chart__bar {
        width: 100%;
        max-width: 32px;
        border-radius: var(--sc-radius-sm) var(--sc-radius-sm) 0 0;
        background: linear-gradient(180deg, var(--sc-accent) 0%, var(--sc-accent-dark) 100%);
        position: relative;
        transition: opacity var(--sc-transition);
        cursor: pointer;
        min-height: 6px;
      }
      .dash-chart__bar:hover {
        opacity: 0.85;
      }
      .dash-chart__bar-tooltip {
        position: absolute;
        bottom: calc(100% + 6px);
        left: 50%;
        transform: translateX(-50%);
        padding: 0.25rem 0.5rem;
        background: var(--sc-primary);
        color: var(--sc-white);
        font-size: 0.6875rem;
        font-weight: 600;
        border-radius: var(--sc-radius-sm);
        white-space: nowrap;
        opacity: 0;
        transition: opacity var(--sc-transition);
        pointer-events: none;
        z-index: 2;
      }
      .dash-chart__bar:hover .dash-chart__bar-tooltip {
        opacity: 1;
      }
      .dash-chart__label {
        font-size: 0.6875rem;
        color: var(--sc-gray);
        font-weight: 600;
      }
      .dash-chart__summary {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        padding-top: 1rem;
        margin-top: 1rem;
        border-top: 1px solid var(--sc-border);
        flex-wrap: wrap;
      }
      .dash-chart__summary-item {
        display: flex;
        flex-direction: column;
        gap: 0.125rem;
      }
      .dash-chart__summary-label {
        font-size: 0.75rem;
        color: var(--sc-gray);
        font-weight: 500;
      }
      .dash-chart__summary-value {
        font-family: var(--sc-font-heading);
        font-size: 1.125rem;
        font-weight: 700;
        color: var(--sc-primary);
      }
      .dash-chart__summary-value--gold {
        color: var(--sc-accent);
      }

      /* ---------- QUICK ACTIONS ---------- */
      .dash-actions {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 0.875rem;
      }
      .dash-action {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        padding: 1rem;
        border-radius: var(--sc-radius);
        background: var(--sc-light);
        border: 1px solid transparent;
        text-decoration: none;
        color: inherit;
        transition: all var(--sc-transition);
      }
      .dash-action:hover {
        background: var(--sc-white);
        border-color: var(--sc-accent);
        transform: translateY(-2px);
        color: inherit;
      }
      .dash-action__icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        border-radius: var(--sc-radius);
        font-size: 1rem;
        flex-shrink: 0;
      }
      .dash-action__icon--gold {
        background: rgba(196, 154, 85, 0.15);
        color: var(--sc-accent);
      }
      .dash-action__icon--navy {
        background: rgba(23, 35, 44, 0.08);
        color: var(--sc-primary);
      }
      .dash-action__content {
        min-width: 0;
        flex: 1;
      }
      .dash-action__label {
        font-size: 0.875rem;
        font-weight: 600;
        color: var(--sc-primary);
        margin-bottom: 0.125rem;
        line-height: 1.3;
      }
      .dash-action__description {
        font-size: 0.75rem;
        color: var(--sc-gray);
        line-height: 1.4;
        margin: 0;
      }

      /* ---------- RESPONSIVE ---------- */
      @media (max-width: 1200px) {
        .dash-stats {
          grid-template-columns: repeat(2, 1fr);
        }
      }
      @media (max-width: 992px) {
        .dash-grid,
        .dash-grid--2 {
          grid-template-columns: 1fr;
        }
      }
      @media (max-width: 640px) {
        .dash-stats {
          grid-template-columns: 1fr;
        }
        .dash-actions {
          grid-template-columns: 1fr;
        }
        .dash-chart {
          height: 160px;
          gap: 0.375rem;
        }
        .dash-chart__label {
          font-size: 0.5625rem;
        }
        .dash-card__header {
          padding: 1rem 1.25rem;
        }
        .dash-card__body {
          padding: 1rem 1.25rem;
        }
        .dash-welcome__btn {
          padding: 0.5rem 1rem;
          font-size: 0.8125rem;
        }
        .dash-enq {
          padding: 0.75rem;
        }
        .dash-proj__stats {
          flex-wrap: wrap;
          gap: 0.5rem;
        }
      }
    `}</style>
  );
}

/* ============================================================
   DASHBOARD PAGE
   ============================================================ */
export default function Dashboard() {
  const [hoveredBar, setHoveredBar] = useState(null);

  const maxValue = Math.max(...monthlyData.map((d) => d.value));
  const totalEnquiries = monthlyData.reduce((sum, d) => sum + d.value, 0);
  const newEnquiries = recentEnquiries.filter((e) => e.status === "new").length;

  return (
    <>
      <DashboardStyles />

      <main className="dash">
        <div className="sc-container">
          {/* ============ WELCOME ============ */}
          <motion.div
            className="dash-welcome"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="dash-welcome__text">
              <h1>Welcome back, Admin 👋</h1>
              <p>Here's what's happening with your website today.</p>
            </div>

            <div className="dash-welcome__actions">
              <Link to="/admin/projects" className="dash-welcome__btn dash-welcome__btn--primary">
                <FaPlus /> New Project
              </Link>
              <Link to="/admin/enquiries" className="dash-welcome__btn dash-welcome__btn--outline">
                <FaEnvelope /> View Enquiries
              </Link>
            </div>
          </motion.div>

          {/* ============ STATS CARDS ============ */}
          <motion.div
            className="dash-stats"
            variants={stagger}
            initial="hidden"
            animate="visible"
          >
            {statsData.map((stat) => (
              <motion.div key={stat.label} variants={fadeUp}>
                <Link to={stat.to} className="dash-stat">
                  <div className="dash-stat__top">
                    <div className={`dash-stat__icon dash-stat__icon--${stat.color}`}>
                      {stat.icon}
                    </div>
                    {stat.trend === "up" && (
                      <span className="dash-stat__trend dash-stat__trend--up">
                        <FaArrowUp /> {stat.change}
                      </span>
                    )}
                    {stat.trend === "down" && (
                      <span className="dash-stat__trend dash-stat__trend--down">
                        <FaArrowDown /> {stat.change}
                      </span>
                    )}
                    {stat.trend === "flat" && (
                      <span className="dash-stat__trend dash-stat__trend--flat">
                        {stat.change}
                      </span>
                    )}
                  </div>
                  <div className="dash-stat__value">{stat.value}</div>
                  <div className="dash-stat__label">{stat.label}</div>
                  <div className="dash-stat__change">{stat.changeLabel}</div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* ============ RECENT ENQUIRIES + PROJECTS ============ */}
          <div className="dash-grid">
            {/* Recent Enquiries */}
            <motion.div
              className="dash-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="dash-card__header">
                <h3 className="dash-card__title">
                  <FaEnvelope /> Recent Enquiries
                </h3>
                <Link to="/admin/enquiries" className="dash-card__view-all">
                  View All <FaArrowRight />
                </Link>
              </div>

              <div className="dash-card__body">
                <div className="dash-enq-list">
                  {recentEnquiries.map((enq) => (
                    <div key={enq.id} className="dash-enq">
                      <div className="dash-enq__avatar">
                        {enq.name.charAt(0)}
                      </div>

                      <div className="dash-enq__content">
                        <div className="dash-enq__top">
                          <span className="dash-enq__name">{enq.name}</span>
                          <span className="dash-enq__date">{enq.date}</span>
                        </div>

                        <div className="dash-enq__subject">{enq.service}</div>

                        <p className="dash-enq__message">{enq.message}</p>

                        <div className="dash-enq__meta">
                          <span className="dash-enq__meta-item">
                            <FaPhoneAlt /> {enq.phone}
                          </span>
                          <span
                            className={`dash-enq__status dash-enq__status--${enq.status}`}
                          >
                            {enq.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Recent Projects */}
            <motion.div
              className="dash-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <div className="dash-card__header">
                <h3 className="dash-card__title">
                  <FaProjectDiagram /> Recent Projects
                </h3>
                <Link to="/admin/projects" className="dash-card__view-all">
                  View All <FaArrowRight />
                </Link>
              </div>

              <div className="dash-card__body">
                <div className="dash-proj-list">
                  {recentProjects.map((proj) => (
                    <Link
                      key={proj.id}
                      to="/admin/projects"
                      className="dash-proj"
                    >
                      <div className="dash-proj__img">
                        <img src={proj.image} alt={proj.title} />
                      </div>

                      <div className="dash-proj__content">
                        <div className="dash-proj__title">{proj.title}</div>
                        <div className="dash-proj__location">
                          <FaMapMarkerAlt /> {proj.location}
                        </div>
                        <div className="dash-proj__stats">
                          <span className="dash-proj__stat">
                            {proj.status === "published" ? (
                              <>
                                <FaEye /> {proj.views} views
                              </>
                            ) : (
                              <>
                                <FaEyeSlash /> Not published
                              </>
                            )}
                          </span>
                          <span
                            className={`dash-proj__status dash-proj__status--${proj.status}`}
                          >
                            {proj.status}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* ============ ENQUIRY CHART + QUICK ACTIONS ============ */}
          <div className="dash-grid dash-grid--2">
            {/* Chart */}
            <motion.div
              className="dash-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="dash-card__header">
                <h3 className="dash-card__title">
                  <FaChartLine /> Enquiries by Month
                </h3>
                <span
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--sc-gray)",
                    fontWeight: 500,
                  }}
                >
                  Last 12 months
                </span>
              </div>

              <div className="dash-card__body">
                <div className="dash-chart">
                  {monthlyData.map((d) => (
                    <div
                      key={d.month}
                      className="dash-chart__bar-wrap"
                      onMouseEnter={() => setHoveredBar(d.month)}
                      onMouseLeave={() => setHoveredBar(null)}
                    >
                      <div
                        className="dash-chart__bar"
                        style={{
                          height: `${(d.value / maxValue) * 100}%`,
                        }}
                      >
                        <div className="dash-chart__bar-tooltip">
                          {d.value} enquiries
                        </div>
                      </div>
                      <span className="dash-chart__label">{d.month}</span>
                    </div>
                  ))}
                </div>

                <div className="dash-chart__summary">
                  <div className="dash-chart__summary-item">
                    <span className="dash-chart__summary-label">
                      Total Enquiries
                    </span>
                    <span className="dash-chart__summary-value">
                      {totalEnquiries}
                    </span>
                  </div>
                  <div className="dash-chart__summary-item">
                    <span className="dash-chart__summary-label">
                      This Month
                    </span>
                    <span className="dash-chart__summary-value dash-chart__summary-value--gold">
                      {monthlyData[monthlyData.length - 1].value}
                    </span>
                  </div>
                  <div className="dash-chart__summary-item">
                    <span className="dash-chart__summary-label">
                      New (unread)
                    </span>
                    <span className="dash-chart__summary-value">
                      {newEnquiries}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              className="dash-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              <div className="dash-card__header">
                <h3 className="dash-card__title">
                  <FaStar /> Quick Actions
                </h3>
              </div>

              <div className="dash-card__body">
                <div className="dash-actions">
                  {quickActions.map((action) => (
                    <Link
                      key={action.label}
                      to={action.to}
                      className="dash-action"
                    >
                      <div className={`dash-action__icon dash-action__icon--${action.color}`}>
                        {action.icon}
                      </div>
                      <div className="dash-action__content">
                        <div className="dash-action__label">{action.label}</div>
                        <p className="dash-action__description">
                          {action.description}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </>
  );
}