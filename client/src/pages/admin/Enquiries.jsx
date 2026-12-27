import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaEnvelope,
  FaEnvelopeOpen,
  FaCheckCircle,
  FaClock,
  FaEye,
  FaTrash,
  FaTimes,
  FaPaperPlane,
  FaPhoneAlt,
  FaUser,
  FaTag,
  FaCalendarAlt,
  FaExclamationTriangle,
  FaSpinner,
  FaReply,
  FaSave,
  FaInbox,
} from "react-icons/fa";

import DataTable from "../../components/admin/DataTable.jsx";
import StatsCard from "../../components/admin/StatsCard.jsx";

/* ---------- Dummy data ---------- */
const initialEnquiries = [
  {
    id: 1,
    name: "Rajesh Sharma",
    email: "rajesh@example.com",
    phone: "+91 98765 43210",
    service: "Residential Construction",
    message:
      "Looking to build a 3BHK villa in Mumbai. Please share a quote and timeline. We own a 3000 sq ft plot in Andheri.",
    status: "new",
    date: "2024-12-26T10:30:00",
    replied: false,
  },
  {
    id: 2,
    name: "Priya Desai",
    email: "priya@example.com",
    phone: "+91 87654 32109",
    service: "Interior Design",
    message:
      "Need interior design for a 2BHK apartment in Pune. Would like to discuss budget and timelines.",
    status: "new",
    date: "2024-12-26T08:15:00",
    replied: false,
  },
  {
    id: 3,
    name: "Amit Patel",
    email: "amit@example.com",
    phone: "+91 76543 21098",
    service: "Commercial Construction",
    message:
      "Planning an office complex in Pune. Need consultation and a detailed proposal. Looking to start within 3 months.",
    status: "contacted",
    date: "2024-12-25T14:20:00",
    replied: true,
  },
  {
    id: 4,
    name: "Sunita Reddy",
    email: "sunita@example.com",
    phone: "+91 65432 10987",
    service: "Renovation & Remodeling",
    message:
      "Want to renovate an old family home in Jaipur. It's a heritage property — need careful restoration work.",
    status: "contacted",
    date: "2024-12-24T16:45:00",
    replied: true,
  },
  {
    id: 5,
    name: "Vikram Singh",
    email: "vikram@example.com",
    phone: "+91 54321 09876",
    service: "Architecture & Design",
    message:
      "Need architectural plans for a commercial building. Have the plot, need design.",
    status: "resolved",
    date: "2024-12-23T11:30:00",
    replied: true,
  },
  {
    id: 6,
    name: "Meera Nair",
    email: "meera@example.com",
    phone: "+91 43210 98765",
    service: "Residential Construction",
    message:
      "Planning a 2BHK home in Bangalore. Budget is flexible. Please advise on the process.",
    status: "new",
    date: "2024-12-26T15:00:00",
    replied: false,
  },
  {
    id: 7,
    name: "Karan Mehta",
    email: "karan@example.com",
    phone: "+91 32109 87654",
    service: "Interior Design",
    message:
      "Need interior design for a boutique hotel in Goa. 20 rooms.",
    status: "contacted",
    date: "2024-12-22T09:00:00",
    replied: true,
  },
];

/* ---------- Helpers ---------- */
const STATUS_META = {
  new: { label: "New", icon: <FaEnvelope /> },
  contacted: { label: "Contacted", icon: <FaPhoneAlt /> },
  resolved: { label: "Resolved", icon: <FaCheckCircle /> },
};

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatDateTime(iso) {
  const d = new Date(iso);
  return d.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function relativeTime(iso) {
  const now = new Date();
  const past = new Date(iso);
  const diffMs = now - past;
  const diffH = Math.floor(diffMs / 3600000);
  const diffD = Math.floor(diffH / 24);

  if (diffH < 1) return "Just now";
  if (diffH < 24) return `${diffH}h ago`;
  if (diffD < 7) return `${diffD}d ago`;
  return formatDate(iso);
}

/* ============================================================
   EMBEDDED STYLES
   ============================================================ */
function EnquiriesStyles() {
  return (
    <style>{`
      .admin-enq {
        padding: 1.75rem 0 3rem;
        background: var(--sc-light);
        min-height: 100vh;
      }

      /* ---------- STATS ---------- */
      .admin-enq__stats {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 1.25rem;
        margin-bottom: 1.5rem;
      }

      /* ---------- FILTER TABS ---------- */
      .admin-enq__tabs {
        display: flex;
        gap: 0.5rem;
        flex-wrap: wrap;
        margin-bottom: 1.5rem;
      }
      .admin-enq__tab {
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        padding: 0.5rem 1rem;
        background: var(--sc-white);
        border: 1.5px solid var(--sc-border);
        border-radius: var(--sc-radius-pill);
        font-family: var(--sc-font-body);
        font-size: 0.875rem;
        font-weight: 600;
        color: var(--sc-ink);
        cursor: pointer;
        transition: all var(--sc-transition);
        white-space: nowrap;
      }
      .admin-enq__tab:hover {
        border-color: var(--sc-accent);
        color: var(--sc-accent);
      }
      .admin-enq__tab.is-active {
        background: var(--sc-accent);
        border-color: var(--sc-accent);
        color: var(--sc-primary);
      }
      .admin-enq__tab-count {
        font-size: 0.75rem;
        opacity: 0.75;
        font-weight: 500;
      }

      /* ---------- TABLE CELLS ---------- */
      .admin-enq-cell {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        min-width: 0;
      }
      .admin-enq-cell__avatar {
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
      .admin-enq-cell__content {
        min-width: 0;
      }
      .admin-enq-cell__name {
        font-size: 0.9375rem;
        font-weight: 600;
        color: var(--sc-primary);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .admin-enq-cell__email {
        font-size: 0.75rem;
        color: var(--sc-gray);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .admin-enq-cell__message {
        font-size: 0.8125rem;
        color: var(--sc-gray);
        line-height: 1.4;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        max-width: 300px;
      }

      .admin-enq-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        padding: 0.1875rem 0.5rem;
        border-radius: var(--sc-radius-pill);
        font-size: 0.6875rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        white-space: nowrap;
      }
      .admin-enq-badge--new {
        background: rgba(196, 154, 85, 0.18);
        color: var(--sc-accent-dark);
      }
      .admin-enq-badge--contacted {
        background: rgba(25, 118, 210, 0.15);
        color: var(--sc-info);
      }
      .admin-enq-badge--resolved {
        background: #EAF6EC;
        color: var(--sc-success);
      }

      .admin-enq-replied {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        font-size: 0.6875rem;
        font-weight: 600;
        color: var(--sc-success);
      }

      /* ---------- MODAL ---------- */
      .admin-modal {
        position: fixed;
        inset: 0;
        z-index: 2000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1.5rem;
        background: rgba(15, 26, 33, 0.65);
        backdrop-filter: blur(6px);
      }
      .admin-modal__content {
        background: var(--sc-white);
        border-radius: var(--sc-radius-lg);
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.35);
        width: 100%;
        max-width: 640px;
        max-height: 90vh;
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      .admin-modal__content--sm { max-width: 440px; }
      .admin-modal__header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        padding: 1.25rem 1.5rem;
        border-bottom: 1px solid var(--sc-border);
        flex-shrink: 0;
      }
      .admin-modal__title {
        display: inline-flex;
        align-items: center;
        gap: 0.625rem;
        font-family: var(--sc-font-heading);
        font-size: 1.125rem;
        font-weight: 700;
        color: var(--sc-primary);
        margin: 0;
      }
      .admin-modal__title svg { color: var(--sc-accent); }
      .admin-modal__close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        background: var(--sc-light);
        border: none;
        border-radius: 50%;
        color: var(--sc-primary);
        font-size: 0.875rem;
        cursor: pointer;
        transition: background var(--sc-transition), color var(--sc-transition), transform var(--sc-transition);
      }
      .admin-modal__close:hover {
        background: var(--sc-danger);
        color: var(--sc-white);
        transform: rotate(90deg);
      }
      .admin-modal__body {
        padding: 1.5rem;
        overflow-y: auto;
        flex: 1;
      }
      .admin-modal__footer {
        display: flex;
        justify-content: flex-end;
        gap: 0.75rem;
        padding: 1rem 1.5rem;
        border-top: 1px solid var(--sc-border);
        background: var(--sc-light);
        flex-shrink: 0;
        flex-wrap: wrap;
      }

      /* ---------- VIEW MODAL CONTENT ---------- */
      .enq-view__sender {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding-bottom: 1.25rem;
        margin-bottom: 1.25rem;
        border-bottom: 1px solid var(--sc-border);
      }
      .enq-view__avatar {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--sc-primary), var(--sc-primary-light));
        color: var(--sc-accent);
        font-family: var(--sc-font-heading);
        font-weight: 700;
        font-size: 1.25rem;
        flex-shrink: 0;
      }
      .enq-view__sender-info { flex: 1; min-width: 0; }
      .enq-view__sender-name {
        font-size: 1.0625rem;
        font-weight: 700;
        color: var(--sc-primary);
        margin-bottom: 0.25rem;
      }
      .enq-view__sender-meta {
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem;
        font-size: 0.8125rem;
        color: var(--sc-gray);
      }
      .enq-view__sender-meta a {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        color: var(--sc-gray);
        text-decoration: none;
        transition: color var(--sc-transition);
      }
      .enq-view__sender-meta a:hover { color: var(--sc-accent); }
      .enq-view__sender-meta svg {
        color: var(--sc-accent);
        font-size: 0.75rem;
      }

      .enq-view__meta-row {
        display: flex;
        flex-wrap: wrap;
        gap: 1rem;
        margin-bottom: 1.25rem;
      }
      .enq-view__meta-item {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 0.875rem;
        background: var(--sc-light);
        border-radius: var(--sc-radius-sm);
        font-size: 0.8125rem;
        font-weight: 500;
        color: var(--sc-primary);
      }
      .enq-view__meta-item svg {
        color: var(--sc-accent);
        font-size: 0.75rem;
      }

      .enq-view__message-label {
        font-size: 0.75rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: var(--sc-gray);
        margin-bottom: 0.5rem;
      }
      .enq-view__message {
        padding: 1rem 1.25rem;
        background: var(--sc-light);
        border-left: 3px solid var(--sc-accent);
        border-radius: var(--sc-radius-sm);
        font-size: 0.9375rem;
        line-height: 1.65;
        color: var(--sc-ink);
        margin-bottom: 1.5rem;
      }

      .enq-view__reply-label {
        font-size: 0.875rem;
        font-weight: 600;
        color: var(--sc-primary);
        margin-bottom: 0.5rem;
        display: block;
      }
      .enq-view__reply {
        width: 100%;
        padding: 0.875rem 1rem;
        border: 1.5px solid var(--sc-border);
        border-radius: var(--sc-radius);
        background: var(--sc-white);
        color: var(--sc-ink);
        font-family: var(--sc-font-body);
        font-size: 0.9375rem;
        line-height: 1.5;
        resize: vertical;
        min-height: 110px;
        transition: border-color var(--sc-transition), box-shadow var(--sc-transition);
      }
      .enq-view__reply:focus {
        outline: none;
        border-color: var(--sc-accent);
        box-shadow: 0 0 0 3px rgba(196, 154, 85, 0.15);
      }

      /* ---------- BUTTONS ---------- */
      .admin-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        padding: 0.625rem 1.25rem;
        border: 1.5px solid transparent;
        border-radius: var(--sc-radius);
        font-family: var(--sc-font-body);
        font-size: 0.875rem;
        font-weight: 600;
        cursor: pointer;
        transition: all var(--sc-transition);
        white-space: nowrap;
      }
      .admin-btn--primary {
        background: var(--sc-accent);
        color: var(--sc-primary);
      }
      .admin-btn--primary:hover {
        background: var(--sc-accent-dark);
        transform: translateY(-1px);
        box-shadow: var(--sc-shadow);
      }
      .admin-btn--primary:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        transform: none;
      }
      .admin-btn--outline {
        background: var(--sc-white);
        border-color: var(--sc-border);
        color: var(--sc-primary);
      }
      .admin-btn--outline:hover {
        border-color: var(--sc-accent);
        color: var(--sc-accent);
      }
      .admin-btn--danger {
        background: var(--sc-danger);
        color: var(--sc-white);
      }
      .admin-btn--danger:hover {
        background: #a01f1f;
        transform: translateY(-1px);
        box-shadow: var(--sc-shadow);
      }
      .admin-btn--success {
        background: var(--sc-success);
        color: var(--sc-white);
      }
      .admin-btn--success:hover {
        background: #1b5e20;
        transform: translateY(-1px);
        box-shadow: var(--sc-shadow);
      }

      /* ---------- DELETE BODY ---------- */
      .admin-delete-body {
        text-align: center;
        padding: 0.5rem 0.25rem;
      }
      .admin-delete-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 72px;
        height: 72px;
        margin-bottom: 1rem;
        border-radius: 50%;
        background: #FDECEA;
        color: var(--sc-danger);
        font-size: 2rem;
      }
      .admin-delete-body h3 {
        font-size: 1.125rem;
        color: var(--sc-primary);
        margin-bottom: 0.5rem;
      }
      .admin-delete-body p {
        font-size: 0.9375rem;
        color: var(--sc-gray);
        line-height: 1.6;
        margin: 0;
      }
      .admin-delete-body strong { color: var(--sc-primary); }

      .fa-spin { animation: fa-spin 1s linear infinite; }
      @keyframes fa-spin { to { transform: rotate(360deg); } }

      /* ---------- RESPONSIVE ---------- */
      @media (max-width: 1200px) {
        .admin-enq__stats { grid-template-columns: repeat(2, 1fr); }
      }
      @media (max-width: 640px) {
        .admin-enq__stats { grid-template-columns: 1fr; }
        .admin-enq__tabs { gap: 0.375rem; }
        .admin-enq__tab { padding: 0.375rem 0.75rem; font-size: 0.8125rem; }
        .admin-modal__body { padding: 1.25rem; }
        .admin-modal__header,
        .admin-modal__footer { padding: 1rem 1.25rem; }
        .admin-modal__footer { flex-direction: column-reverse; }
        .admin-modal__footer .admin-btn { width: 100%; }
        .enq-view__avatar { width: 48px; height: 48px; font-size: 1rem; }
        .enq-view__sender-name { font-size: 0.9375rem; }
      }
    `}</style>
  );
}

/* ============================================================
   ENQUIRIES MANAGEMENT PAGE
   ============================================================ */
export default function Enquiries() {
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [statusFilter, setStatusFilter] = useState("all");

  const [viewTarget, setViewTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [sending, setSending] = useState(false);
  const [replySent, setReplySent] = useState(false);

  /* ---------- Derived ---------- */
  const filtered = useMemo(() => {
    let rows = enquiries;
    if (statusFilter !== "all") {
      rows = rows.filter((e) => e.status === statusFilter);
    }
    /* Sort newest first */
    return [...rows].sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [enquiries, statusFilter]);

  const stats = useMemo(
    () => ({
      total: enquiries.length,
      new: enquiries.filter((e) => e.status === "new").length,
      contacted: enquiries.filter((e) => e.status === "contacted").length,
      resolved: enquiries.filter((e) => e.status === "resolved").length,
    }),
    [enquiries]
  );

  const countFor = (status) =>
    status === "all"
      ? enquiries.length
      : enquiries.filter((e) => e.status === status).length;

  /* ---------- Open view modal ---------- */
  const openView = (enquiry) => {
    setViewTarget(enquiry);
    setReplyText("");
    setReplySent(false);

    /* Auto-mark as contacted if it was "new" */
    if (enquiry.status === "new") {
      setEnquiries((prev) =>
        prev.map((e) =>
          e.id === enquiry.id ? { ...e, status: "contacted" } : e
        )
      );
    }
  };

  const closeView = () => {
    if (sending) return;
    setViewTarget(null);
    setReplyText("");
    setReplySent(false);
  };

  /* ---------- Send reply (simulated) ---------- */
  const handleSendReply = () => {
    if (!replyText.trim() || !viewTarget) return;
    setSending(true);

    setTimeout(() => {
      setEnquiries((prev) =>
        prev.map((e) =>
          e.id === viewTarget.id
            ? { ...e, replied: true, status: "resolved" }
            : e
        )
      );
      setViewTarget((prev) =>
        prev ? { ...prev, replied: true, status: "resolved" } : prev
      );
      setSending(false);
      setReplySent(true);
      setReplyText("");

      /* Auto-close after showing success */
      setTimeout(() => {
        setReplySent(false);
        closeView();
      }, 1500);
    }, 700);
  };

  /* ---------- Status change ---------- */
  const changeStatus = (enquiry, newStatus) => {
    setEnquiries((prev) =>
      prev.map((e) =>
        e.id === enquiry.id ? { ...e, status: newStatus } : e
      )
    );
    if (viewTarget && viewTarget.id === enquiry.id) {
      setViewTarget({ ...viewTarget, status: newStatus });
    }
  };

  /* ---------- Delete ---------- */
  const confirmDelete = () => {
    if (!deleteTarget) return;
    setEnquiries((prev) => prev.filter((e) => e.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  /* ---------- Table columns ---------- */
  const columns = [
    {
      key: "name",
      label: "Client",
      sortable: true,
      render: (row) => (
        <div className="admin-enq-cell">
          <div className="admin-enq-cell__avatar">
            {row.name.charAt(0).toUpperCase()}
          </div>
          <div className="admin-enq-cell__content">
            <div className="admin-enq-cell__name">{row.name}</div>
            <div className="admin-enq-cell__email">{row.email}</div>
          </div>
        </div>
      ),
    },
    {
      key: "service",
      label: "Service",
      sortable: true,
    },
    {
      key: "message",
      label: "Message",
      render: (row) => (
        <div className="admin-enq-cell__message">{row.message}</div>
      ),
    },
    {
      key: "date",
      label: "Received",
      sortable: true,
      render: (row) => (
        <span style={{ fontSize: "0.8125rem", color: "var(--sc-gray)" }}>
          {relativeTime(row.date)}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      sortable: true,
      render: (row) => {
        const meta = STATUS_META[row.status];
        return (
          <span className={`admin-enq-badge admin-enq-badge--${row.status}`}>
            {meta.icon} {meta.label}
          </span>
        );
      },
    },
  ];

  /* ---------- Row actions ---------- */
  const actions = [
    {
      icon: <FaEye />,
      label: "View",
      variant: "view",
      onClick: openView,
    },
    {
      icon: <FaTrash />,
      label: "Delete",
      variant: "delete",
      onClick: (row) => setDeleteTarget(row),
    },
  ];

  /* ---------- Render ---------- */
  return (
    <>
      <EnquiriesStyles />

      <main className="admin-enq">
        <div className="sc-container">
          {/* ============ STATS ============ */}
          <div className="admin-enq__stats">
            <StatsCard
              label="Total Enquiries"
              value={stats.total}
              icon={<FaInbox />}
              color="gold"
              onClick={() => setStatusFilter("all")}
            />
            <StatsCard
              label="New"
              value={stats.new}
              icon={<FaEnvelope />}
              color="gold"
              onClick={() => setStatusFilter("new")}
            />
            <StatsCard
              label="Contacted"
              value={stats.contacted}
              icon={<FaPhoneAlt />}
              color="navy"
              onClick={() => setStatusFilter("contacted")}
            />
            <StatsCard
              label="Resolved"
              value={stats.resolved}
              icon={<FaCheckCircle />}
              color="success"
              onClick={() => setStatusFilter("resolved")}
            />
          </div>

          {/* ============ FILTER TABS ============ */}
          <div className="admin-enq__tabs" role="tablist">
            {[
              { key: "all", label: "All" },
              { key: "new", label: "New" },
              { key: "contacted", label: "Contacted" },
              { key: "resolved", label: "Resolved" },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={statusFilter === tab.key}
                className={`admin-enq__tab ${
                  statusFilter === tab.key ? "is-active" : ""
                }`}
                onClick={() => setStatusFilter(tab.key)}
              >
                {tab.label}
                <span className="admin-enq__tab-count">
                  ({countFor(tab.key)})
                </span>
              </button>
            ))}
          </div>

          {/* ============ TABLE ============ */}
          <DataTable
            columns={columns}
            data={filtered}
            actions={actions}
            itemsPerPage={6}
            searchable
            searchKeys={["name", "email", "phone", "service", "message"]}
            emptyTitle="No enquiries yet"
            emptyText="When visitors submit the contact form, their messages will appear here."
          />
        </div>
      </main>

      {/* ============ VIEW MODAL ============ */}
      <AnimatePresence>
        {viewTarget && (
          <motion.div
            className="admin-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeView}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              className="admin-modal__content"
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="admin-modal__header">
                <h2 className="admin-modal__title">
                  <FaEnvelopeOpen /> Enquiry Details
                </h2>
                <button
                  type="button"
                  className="admin-modal__close"
                  onClick={closeView}
                  disabled={sending}
                  aria-label="Close modal"
                >
                  <FaTimes />
                </button>
              </div>

              <div className="admin-modal__body">
                {/* Sender */}
                <div className="enq-view__sender">
                  <div className="enq-view__avatar">
                    {viewTarget.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="enq-view__sender-info">
                    <div className="enq-view__sender-name">
                      {viewTarget.name}
                    </div>
                    <div className="enq-view__sender-meta">
                      <a href={`mailto:${viewTarget.email}`}>
                        <FaEnvelope /> {viewTarget.email}
                      </a>
                      <a href={`tel:${viewTarget.phone}`}>
                        <FaPhoneAlt /> {viewTarget.phone}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Meta row */}
                <div className="enq-view__meta-row">
                  <div className="enq-view__meta-item">
                    <FaTag /> {viewTarget.service}
                  </div>
                  <div className="enq-view__meta-item">
                    <FaCalendarAlt /> {formatDateTime(viewTarget.date)}
                  </div>
                  <div
                    className={`admin-enq-badge admin-enq-badge--${viewTarget.status}`}
                    style={{ padding: "0.5rem 0.875rem", fontSize: "0.75rem" }}
                  >
                    {STATUS_META[viewTarget.status].icon}{" "}
                    {STATUS_META[viewTarget.status].label}
                  </div>
                </div>

                {/* Message */}
                <div className="enq-view__message-label">Message</div>
                <div className="enq-view__message">{viewTarget.message}</div>

                {/* Reply */}
                {replySent ? (
                  <div
                    className="admin-form-error"
                    style={{
                      background: "#EAF6EC",
                      border: "1px solid #A5D6A7",
                      color: "#1B5E20",
                      padding: "0.875rem 1rem",
                      borderRadius: "var(--sc-radius)",
                      fontSize: "0.875rem",
                      justifyContent: "center",
                      marginTop: "0.5rem",
                    }}
                  >
                    <FaCheckCircle /> Reply sent successfully! Status set to
                    Resolved.
                  </div>
                ) : (
                  <>
                    <label className="enq-view__reply-label" htmlFor="reply">
                      <FaReply style={{ marginRight: 6 }} /> Reply to{" "}
                      {viewTarget.name.split(" ")[0]}
                    </label>
                    <textarea
                      id="reply"
                      className="enq-view__reply"
                      placeholder={`Hi ${viewTarget.name.split(" ")[0]}, thank you for reaching out…`}
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      disabled={sending}
                    />
                  </>
                )}
              </div>

              <div className="admin-modal__footer">
                {viewTarget.status !== "resolved" && (
                  <button
                    type="button"
                    className="admin-btn admin-btn--success"
                    onClick={() => changeStatus(viewTarget, "resolved")}
                    disabled={sending || replySent}
                  >
                    <FaCheckCircle /> Mark as Resolved
                  </button>
                )}

                <button
                  type="button"
                  className="admin-btn admin-btn--outline"
                  onClick={closeView}
                  disabled={sending}
                >
                  Close
                </button>

                {!replySent && (
                  <button
                    type="button"
                    className="admin-btn admin-btn--primary"
                    onClick={handleSendReply}
                    disabled={sending || !replyText.trim()}
                  >
                    {sending ? (
                      <>
                        <FaSpinner className="fa-spin" /> Sending…
                      </>
                    ) : (
                      <>
                        <FaPaperPlane /> Send Reply
                      </>
                    )}
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============ DELETE CONFIRM ============ */}
      <AnimatePresence>
        {deleteTarget && (
          <motion.div
            className="admin-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setDeleteTarget(null)}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              className="admin-modal__content admin-modal__content--sm"
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="admin-modal__body">
                <div className="admin-delete-body">
                  <div className="admin-delete-icon">
                    <FaExclamationTriangle />
                  </div>
                  <h3>Delete this enquiry?</h3>
                  <p>
                    You're about to delete the enquiry from{" "}
                    <strong>{deleteTarget.name}</strong>. This action cannot be
                    undone.
                  </p>
                </div>
              </div>

              <div className="admin-modal__footer">
                <button
                  type="button"
                  className="admin-btn admin-btn--outline"
                  onClick={() => setDeleteTarget(null)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="admin-btn admin-btn--danger"
                  onClick={confirmDelete}
                >
                  <FaTrash /> Delete Enquiry
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}