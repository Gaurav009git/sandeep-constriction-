import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaEye,
  FaEyeSlash,
  FaTimes,
  FaSave,
  FaTools,
  FaCheckCircle,
  FaClock,
  FaStar,
  FaExclamationTriangle,
  FaSpinner,
  FaCheck,
  FaListUl,
  FaMinus,
  // ---------- Icon picker icons (all free FA icons) ----------
  FaHome,
  FaBuilding,
  FaPaintRoller,
  FaDraftingCompass,
  FaClipboardList,
  FaHardHat,
  FaHammer,
  FaWrench,
  FaBolt,
  FaLeaf,
  FaKey,
  FaShieldAlt,
  FaAward,
  FaUsers,
  FaChartLine,
  FaLightbulb,
} from "react-icons/fa";

import DataTable from "../../components/admin/DataTable.jsx";
import StatsCard from "../../components/admin/StatsCard.jsx";

/* ---------- Icon lookup map (name → component) ---------- */
const ICON_MAP = {
  FaHome,
  FaBuilding,
  FaPaintRoller,
  FaTools,
  FaDraftingCompass,
  FaClipboardList,
  FaHardHat,
  FaHammer,
  FaWrench,
  FaBolt,
  FaLeaf,
  FaKey,
  FaShieldAlt,
  FaAward,
  FaUsers,
  FaChartLine,
  FaLightbulb,
};

const ICON_OPTIONS = Object.keys(ICON_MAP);

/* ---------- Dummy data ---------- */
const initialServices = [
  {
    id: 1,
    title: "Residential Construction",
    description:
      "Custom homes built to last, from foundation to finishing touches with premium materials and expert craftsmanship.",
    icon: "FaHome",
    features: [
      "Custom home design and build",
      "Structural engineering",
      "Premium materials",
      "Energy-efficient construction",
    ],
    status: "active",
    order: 1,
  },
  {
    id: 2,
    title: "Commercial Construction",
    description:
      "Offices, retail spaces, and industrial facilities engineered for growth, efficiency, and long-term value.",
    icon: "FaBuilding",
    features: [
      "Office buildings",
      "Retail and showroom construction",
      "Industrial facilities",
      "Compliance with building codes",
    ],
    status: "active",
    order: 2,
  },
  {
    id: 3,
    title: "Interior Design",
    description:
      "Beautiful, functional interiors that reflect your vision and elevate the way you live and work.",
    icon: "FaPaintRoller",
    features: [
      "Space planning",
      "Custom furniture",
      "Lighting design",
      "Material selection",
    ],
    status: "active",
    order: 3,
  },
  {
    id: 4,
    title: "Renovation & Remodeling",
    description:
      "Transform your existing space with modern upgrades, structural improvements, and refreshed aesthetics.",
    icon: "FaTools",
    features: [
      "Full property remodeling",
      "Kitchen and bathroom renovations",
      "Structural upgrades",
      "Modernization of old systems",
    ],
    status: "active",
    order: 4,
  },
  {
    id: 5,
    title: "Architecture & Design",
    description:
      "Innovative design solutions that balance form, function, and budget — tailored to your needs.",
    icon: "FaDraftingCompass",
    features: [
      "Architectural drawings",
      "3D visualization",
      "Structural design",
      "Permit assistance",
    ],
    status: "active",
    order: 5,
  },
  {
    id: 6,
    title: "Project Management",
    description:
      "End-to-end project oversight to ensure timely delivery, cost control, and quality assurance.",
    icon: "FaClipboardList",
    features: [
      "Budget planning",
      "Timeline management",
      "Quality assurance",
      "Vendor coordination",
    ],
    status: "inactive",
    order: 6,
  },
];

/* ============================================================
   EMBEDDED STYLES
   ============================================================ */
function ServicesStyles() {
  return (
    <style>{`
      .admin-svc {
        padding: 1.75rem 0 3rem;
        background: var(--sc-light);
        min-height: 100vh;
      }

      /* ---------- STATS ---------- */
      .admin-svc__stats {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 1.25rem;
        margin-bottom: 1.5rem;
      }

      /* ---------- TOOLBAR ---------- */
      .admin-svc__toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        margin-bottom: 1.25rem;
        flex-wrap: wrap;
      }
      .admin-svc__filter {
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        padding: 0.5rem 0.875rem;
        background: var(--sc-white);
        border: 1.5px solid var(--sc-border);
        border-radius: var(--sc-radius);
        font-size: 0.875rem;
        font-weight: 600;
        color: var(--sc-primary);
        cursor: pointer;
        font-family: var(--sc-font-body);
        transition: border-color var(--sc-transition), box-shadow var(--sc-transition);
      }
      .admin-svc__filter:focus {
        outline: none;
        border-color: var(--sc-accent);
        box-shadow: 0 0 0 3px rgba(196, 154, 85, 0.15);
      }
      .admin-svc__add-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.75rem 1.5rem;
        background: var(--sc-accent);
        color: var(--sc-primary);
        border: none;
        border-radius: var(--sc-radius);
        font-family: var(--sc-font-body);
        font-size: 0.9375rem;
        font-weight: 700;
        cursor: pointer;
        transition: background var(--sc-transition), transform var(--sc-transition), box-shadow var(--sc-transition);
        white-space: nowrap;
      }
      .admin-svc__add-btn:hover {
        background: var(--sc-accent-dark);
        transform: translateY(-2px);
        box-shadow: var(--sc-shadow);
      }

      /* ---------- TABLE CELLS ---------- */
      .admin-svc-cell {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        min-width: 0;
      }
      .admin-svc-cell__icon {
        width: 44px;
        height: 44px;
        border-radius: var(--sc-radius);
        background: rgba(196, 154, 85, 0.15);
        color: var(--sc-accent);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 1rem;
        flex-shrink: 0;
      }
      .admin-svc-cell__title {
        font-size: 0.9375rem;
        font-weight: 600;
        color: var(--sc-primary);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 220px;
      }
      .admin-svc-cell__desc {
        font-size: 0.8125rem;
        color: var(--sc-gray);
        line-height: 1.4;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        max-width: 280px;
      }
      .admin-svc-cell__features-count {
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        font-size: 0.8125rem;
        color: var(--sc-gray);
        font-weight: 500;
      }
      .admin-svc-cell__features-count svg {
        color: var(--sc-accent);
      }

      .admin-svc-badge {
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
      .admin-svc-badge--active {
        background: #EAF6EC;
        color: var(--sc-success);
      }
      .admin-svc-badge--inactive {
        background: var(--sc-light);
        color: var(--sc-gray);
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
        max-width: 680px;
        max-height: 90vh;
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      .admin-modal__content--sm {
        max-width: 440px;
      }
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
      }

      /* ---------- FORM ---------- */
      .admin-form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
      }
      .admin-form-field { margin-bottom: 1.25rem; }
      .admin-form-label {
        display: block;
        margin-bottom: 0.5rem;
        font-size: 0.875rem;
        font-weight: 600;
        color: var(--sc-primary);
      }
      .admin-form-label span {
        color: var(--sc-danger);
        margin-left: 0.125rem;
      }
      .admin-form-input,
      .admin-form-select,
      .admin-form-textarea {
        width: 100%;
        padding: 0.75rem 1rem;
        border: 1.5px solid var(--sc-border);
        border-radius: var(--sc-radius);
        background: var(--sc-white);
        color: var(--sc-ink);
        font-family: var(--sc-font-body);
        font-size: 0.9375rem;
        line-height: 1.5;
        transition: border-color var(--sc-transition), box-shadow var(--sc-transition);
      }
      .admin-form-input:focus,
      .admin-form-select:focus,
      .admin-form-textarea:focus {
        outline: none;
        border-color: var(--sc-accent);
        box-shadow: 0 0 0 3px rgba(196, 154, 85, 0.15);
      }
      .admin-form-input.is-error,
      .admin-form-select.is-error,
      .admin-form-textarea.is-error { border-color: var(--sc-danger); }
      .admin-form-textarea {
        resize: vertical;
        min-height: 80px;
        font-family: var(--sc-font-body);
      }
      .admin-form-select {
        appearance: none;
        background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'><path fill='%2317232C' d='M8 11L3 6h10z'/></svg>");
        background-repeat: no-repeat;
        background-position: right 1rem center;
        background-size: 12px;
        padding-right: 2.5rem;
        cursor: pointer;
      }
      .admin-form-error {
        display: flex;
        align-items: center;
        gap: 0.375rem;
        margin-top: 0.5rem;
        font-size: 0.8125rem;
        color: var(--sc-danger);
        font-weight: 500;
      }

      /* ---------- ICON PICKER ---------- */
      .icon-picker {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(50px, 1fr));
        gap: 0.5rem;
        padding: 0.75rem;
        background: var(--sc-light);
        border: 1.5px solid var(--sc-border);
        border-radius: var(--sc-radius);
      }
      .icon-picker__item {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        aspect-ratio: 1;
        background: var(--sc-white);
        border: 1.5px solid transparent;
        border-radius: var(--sc-radius-sm);
        color: var(--sc-gray);
        font-size: 1rem;
        cursor: pointer;
        transition: all var(--sc-transition);
      }
      .icon-picker__item:hover {
        border-color: var(--sc-accent);
        color: var(--sc-accent);
        transform: scale(1.05);
      }
      .icon-picker__item.is-selected {
        background: var(--sc-accent);
        border-color: var(--sc-accent);
        color: var(--sc-primary);
      }

      /* ---------- FEATURES LIST ---------- */
      .features-list {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }
      .features-list__item {
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }
      .features-list__input {
        flex: 1;
        padding: 0.5625rem 0.875rem;
        border: 1.5px solid var(--sc-border);
        border-radius: var(--sc-radius-sm);
        background: var(--sc-white);
        color: var(--sc-ink);
        font-family: var(--sc-font-body);
        font-size: 0.875rem;
        transition: border-color var(--sc-transition), box-shadow var(--sc-transition);
      }
      .features-list__input:focus {
        outline: none;
        border-color: var(--sc-accent);
        box-shadow: 0 0 0 3px rgba(196, 154, 85, 0.15);
      }
      .features-list__remove {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        background: var(--sc-light);
        border: none;
        border-radius: var(--sc-radius-sm);
        color: var(--sc-gray);
        font-size: 0.75rem;
        cursor: pointer;
        transition: background var(--sc-transition), color var(--sc-transition);
        flex-shrink: 0;
      }
      .features-list__remove:hover {
        background: var(--sc-danger);
        color: var(--sc-white);
      }
      .features-list__add {
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        padding: 0.5rem 0.875rem;
        background: var(--sc-white);
        border: 1.5px dashed var(--sc-accent);
        border-radius: var(--sc-radius-sm);
        color: var(--sc-accent);
        font-family: var(--sc-font-body);
        font-size: 0.8125rem;
        font-weight: 600;
        cursor: pointer;
        transition: background var(--sc-transition), color var(--sc-transition);
        align-self: flex-start;
      }
      .features-list__add:hover {
        background: var(--sc-accent);
        color: var(--sc-primary);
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
        .admin-svc__stats { grid-template-columns: repeat(2, 1fr); }
      }
      @media (max-width: 640px) {
        .admin-svc__stats { grid-template-columns: 1fr; }
        .admin-form-row { grid-template-columns: 1fr; }
        .admin-modal__body { padding: 1.25rem; }
        .admin-modal__header,
        .admin-modal__footer { padding: 1rem 1.25rem; }
        .admin-svc-cell__title { max-width: 140px; }
      }
    `}</style>
  );
}

/* ============================================================
   SERVICES MANAGEMENT PAGE
   ============================================================ */
export default function Services() {
  const [services, setServices] = useState(initialServices);
  const [statusFilter, setStatusFilter] = useState("all");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    icon: "FaHome",
    features: [""],
    status: "active",
    order: 1,
  });
  const [errors, setErrors] = useState({});

  /* ---------- Derived ---------- */
  const filtered = useMemo(() => {
    if (statusFilter === "all") return services;
    return services.filter((s) => s.status === statusFilter);
  }, [services, statusFilter]);

  const stats = useMemo(
    () => ({
      total: services.length,
      active: services.filter((s) => s.status === "active").length,
      inactive: services.filter((s) => s.status === "inactive").length,
      totalFeatures: services.reduce(
        (sum, s) => sum + (s.features?.length || 0),
        0
      ),
    }),
    [services]
  );

  /* ---------- Modal ---------- */
  const openAddModal = () => {
    setEditingService(null);
    setForm({
      title: "",
      description: "",
      icon: "FaHome",
      features: [""],
      status: "active",
      order: services.length + 1,
    });
    setErrors({});
    setModalOpen(true);
  };

  const openEditModal = (service) => {
    setEditingService(service);
    setForm({
      title: service.title,
      description: service.description,
      icon: service.icon,
      features: service.features?.length ? [...service.features] : [""],
      status: service.status,
      order: service.order || 1,
    });
    setErrors({});
    setModalOpen(true);
  };

  const closeModal = () => {
    if (saving) return;
    setModalOpen(false);
    setEditingService(null);
    setErrors({});
  };

  /* ---------- Form handlers ---------- */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: undefined }));
  };

  const handleIconSelect = (iconName) => {
    setForm((f) => ({ ...f, icon: iconName }));
  };

  const handleFeatureChange = (index, value) => {
    setForm((f) => {
      const features = [...f.features];
      features[index] = value;
      return { ...f, features };
    });
  };

  const addFeature = () => {
    setForm((f) => ({ ...f, features: [...f.features, ""] }));
  };

  const removeFeature = (index) => {
    setForm((f) => {
      const features = f.features.filter((_, i) => i !== index);
      return { ...f, features: features.length ? features : [""] };
    });
  };

  /* ---------- Validate ---------- */
  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = "Title is required.";
    if (!form.description.trim()) errs.description = "Description is required.";
    return errs;
  };

  /* ---------- Save ---------- */
  const handleSave = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setSaving(true);
    const cleanedFeatures = form.features
      .map((f) => f.trim())
      .filter(Boolean);

    setTimeout(() => {
      if (editingService) {
        setServices((prev) =>
          prev.map((s) =>
            s.id === editingService.id
              ? {
                  ...s,
                  title: form.title.trim(),
                  description: form.description.trim(),
                  icon: form.icon,
                  features: cleanedFeatures,
                  status: form.status,
                  order: parseInt(form.order) || 1,
                }
              : s
          )
        );
      } else {
        const newId =
          services.length > 0 ? Math.max(...services.map((s) => s.id)) + 1 : 1;
        setServices((prev) => [
          ...prev,
          {
            id: newId,
            title: form.title.trim(),
            description: form.description.trim(),
            icon: form.icon,
            features: cleanedFeatures,
            status: form.status,
            order: parseInt(form.order) || 1,
          },
        ]);
      }
      setSaving(false);
      closeModal();
    }, 400);
  };

  /* ---------- Delete ---------- */
  const confirmDelete = () => {
    if (!deleteTarget) return;
    setServices((prev) => prev.filter((s) => s.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  /* ---------- Toggle status ---------- */
  const toggleStatus = (service) => {
    setServices((prev) =>
      prev.map((s) =>
        s.id === service.id
          ? { ...s, status: s.status === "active" ? "inactive" : "active" }
          : s
      )
    );
  };

  /* ---------- Table columns ---------- */
  const columns = [
    {
      key: "title",
      label: "Service",
      sortable: true,
      render: (row) => {
        const IconComp = ICON_MAP[row.icon] || FaTools;
        return (
          <div className="admin-svc-cell">
            <div className="admin-svc-cell__icon">
              <IconComp />
            </div>
            <div className="admin-svc-cell__title">{row.title}</div>
          </div>
        );
      },
    },
    {
      key: "description",
      label: "Description",
      render: (row) => (
        <div className="admin-svc-cell__desc">{row.description}</div>
      ),
    },
    {
      key: "features",
      label: "Features",
      render: (row) => (
        <span className="admin-svc-cell__features-count">
          <FaListUl /> {row.features?.length || 0}
        </span>
      ),
    },
    {
      key: "order",
      label: "Order",
      sortable: true,
    },
    {
      key: "status",
      label: "Status",
      sortable: true,
      render: (row) => (
        <span className={`admin-svc-badge admin-svc-badge--${row.status}`}>
          {row.status === "active" ? (
            <>
              <FaCheckCircle /> Active
            </>
          ) : (
            <>
              <FaClock /> Inactive
            </>
          )}
        </span>
      ),
    },
  ];

  /* ---------- Row actions ---------- */
  const actions = [
    {
      icon: <FaEye />,
      label: "Toggle status",
      variant: "view",
      onClick: toggleStatus,
    },
    {
      icon: <FaEdit />,
      label: "Edit",
      variant: "edit",
      onClick: openEditModal,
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
      <ServicesStyles />

      <main className="admin-svc">
        <div className="sc-container">
          {/* ============ STATS ============ */}
          <div className="admin-svc__stats">
            <StatsCard
              label="Total Services"
              value={stats.total}
              icon={<FaTools />}
              color="gold"
              onClick={() => setStatusFilter("all")}
            />
            <StatsCard
              label="Active"
              value={stats.active}
              icon={<FaCheckCircle />}
              color="success"
              onClick={() => setStatusFilter("active")}
            />
            <StatsCard
              label="Inactive"
              value={stats.inactive}
              icon={<FaClock />}
              color="navy"
              onClick={() => setStatusFilter("inactive")}
            />
            <StatsCard
              label="Total Features"
              value={stats.totalFeatures}
              icon={<FaStar />}
              color="gold"
            />
          </div>

          {/* ============ TOOLBAR ============ */}
          <div className="admin-svc__toolbar">
            <select
              className="admin-svc__filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
            >
              <option value="all">All Services</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>

            <button
              type="button"
              className="admin-svc__add-btn"
              onClick={openAddModal}
            >
              <FaPlus /> Add Service
            </button>
          </div>

          {/* ============ TABLE ============ */}
          <DataTable
            columns={columns}
            data={filtered}
            actions={actions}
            itemsPerPage={6}
            searchable
            searchKeys={["title", "description"]}
            emptyTitle="No services yet"
            emptyText="Click 'Add Service' above to create your first service offering."
          />
        </div>
      </main>

      {/* ============ ADD / EDIT MODAL ============ */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="admin-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeModal}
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
                  <FaTools />
                  {editingService ? "Edit Service" : "Add New Service"}
                </h2>
                <button
                  type="button"
                  className="admin-modal__close"
                  onClick={closeModal}
                  disabled={saving}
                  aria-label="Close modal"
                >
                  <FaTimes />
                </button>
              </div>

              <div className="admin-modal__body">
                {/* Title */}
                <div className="admin-form-field">
                  <label className="admin-form-label">
                    Service Title <span>*</span>
                  </label>
                  <input
                    type="text"
                    name="title"
                    className={`admin-form-input ${
                      errors.title ? "is-error" : ""
                    }`}
                    value={form.title}
                    onChange={handleChange}
                    placeholder="e.g. Residential Construction"
                  />
                  {errors.title && (
                    <div className="admin-form-error">
                      <FaExclamationTriangle /> {errors.title}
                    </div>
                  )}
                </div>

                {/* Description */}
                <div className="admin-form-field">
                  <label className="admin-form-label">
                    Description <span>*</span>
                  </label>
                  <textarea
                    name="description"
                    className={`admin-form-textarea ${
                      errors.description ? "is-error" : ""
                    }`}
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Describe this service…"
                    rows={3}
                  />
                  {errors.description && (
                    <div className="admin-form-error">
                      <FaExclamationTriangle /> {errors.description}
                    </div>
                  )}
                </div>

                {/* Icon picker */}
                <div className="admin-form-field">
                  <label className="admin-form-label">Icon</label>
                  <div className="icon-picker">
                    {ICON_OPTIONS.map((name) => {
                      const IconComp = ICON_MAP[name];
                      return (
                        <button
                          key={name}
                          type="button"
                          className={`icon-picker__item ${
                            form.icon === name ? "is-selected" : ""
                          }`}
                          onClick={() => handleIconSelect(name)}
                          title={name.replace("Fa", "")}
                          aria-label={name}
                          aria-pressed={form.icon === name}
                        >
                          <IconComp />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Features list */}
                <div className="admin-form-field">
                  <label className="admin-form-label">Features</label>
                  <div className="features-list">
                    {form.features.map((feat, i) => (
                      <div key={i} className="features-list__item">
                        <input
                          type="text"
                          className="features-list__input"
                          value={feat}
                          onChange={(e) =>
                            handleFeatureChange(i, e.target.value)
                          }
                          placeholder={`Feature ${i + 1}`}
                        />
                        <button
                          type="button"
                          className="features-list__remove"
                          onClick={() => removeFeature(i)}
                          aria-label={`Remove feature ${i + 1}`}
                          title="Remove"
                        >
                          <FaMinus />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      className="features-list__add"
                      onClick={addFeature}
                    >
                      <FaPlus /> Add Feature
                    </button>
                  </div>
                </div>

                {/* Status + Order */}
                <div className="admin-form-row">
                  <div className="admin-form-field">
                    <label className="admin-form-label">Status</label>
                    <select
                      name="status"
                      className="admin-form-select"
                      value={form.status}
                      onChange={handleChange}
                    >
                      <option value="active">Active (visible on website)</option>
                      <option value="inactive">Inactive (hidden)</option>
                    </select>
                  </div>

                  <div className="admin-form-field">
                    <label className="admin-form-label">Display Order</label>
                    <input
                      type="number"
                      name="order"
                      className="admin-form-input"
                      value={form.order}
                      onChange={handleChange}
                      min={1}
                      max={99}
                    />
                  </div>
                </div>
              </div>

              <div className="admin-modal__footer">
                <button
                  type="button"
                  className="admin-btn admin-btn--outline"
                  onClick={closeModal}
                  disabled={saving}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="admin-btn admin-btn--primary"
                  onClick={handleSave}
                  disabled={saving}
                >
                  {saving ? (
                    <>
                      <FaSpinner className="fa-spin" /> Saving…
                    </>
                  ) : (
                    <>
                      <FaSave /> {editingService ? "Update" : "Create"} Service
                    </>
                  )}
                </button>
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
                  <h3>Delete this service?</h3>
                  <p>
                    You're about to delete <strong>{deleteTarget.title}</strong>.
                    This action cannot be undone.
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
                  <FaTrash /> Delete Service
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}