import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaEye,
  FaTimes,
  FaSave,
  FaProjectDiagram,
  FaCheckCircle,
  FaClock,
  FaFolderOpen,
  FaExclamationTriangle,
  FaImage,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaUser,
  FaSpinner,
} from "react-icons/fa";

import DataTable from "../../components/admin/DataTable.jsx";
import ImageUploader from "../../components/admin/ImageUploader.jsx";
import StatsCard from "../../components/admin/StatsCard.jsx";

/* ---------- Constants ---------- */
const CATEGORIES = ["Residential", "Commercial", "Interior", "Renovation"];
const YEARS = ["2024", "2023", "2022", "2021", "2020"];

/* ---------- Dummy data ---------- */
const initialProjects = [
  {
    id: 1,
    title: "Modern Villa",
    category: "Residential",
    location: "Mumbai, Maharashtra",
    year: "2024",
    client: "Private Homeowner",
    description:
      "A stunning 4-bedroom villa that blends contemporary architecture with warm, functional living spaces.",
    status: "published",
    image: "https://picsum.photos/seed/sc-villa/400/300",
    views: 234,
  },
  {
    id: 2,
    title: "Corporate Office Complex",
    category: "Commercial",
    location: "Pune, Maharashtra",
    year: "2023",
    client: "TechNova Solutions",
    description:
      "A 6-story corporate office complex designed for a fast-growing IT company.",
    status: "published",
    image: "https://picsum.photos/seed/sc-office/400/300",
    views: 189,
  },
  {
    id: 3,
    title: "Luxury Apartment",
    category: "Interior",
    location: "Bangalore, Karnataka",
    year: "2024",
    client: "Mr. & Mrs. Kapoor",
    description:
      "A complete interior transformation of a 3-bedroom luxury apartment.",
    status: "draft",
    image: "https://picsum.photos/seed/sc-apt/400/300",
    views: 0,
  },
  {
    id: 4,
    title: "Heritage Home Renovation",
    category: "Renovation",
    location: "Jaipur, Rajasthan",
    year: "2023",
    client: "Sharma Family",
    description:
      "A careful restoration of a 90-year-old heritage home, preserving its original character.",
    status: "published",
    image: "https://picsum.photos/seed/sc-renovation/400/300",
    views: 156,
  },
  {
    id: 5,
    title: "City Center Mall",
    category: "Commercial",
    location: "Hyderabad, Telangana",
    year: "2022",
    client: "Urban Retail Group",
    description:
      "A modern shopping mall with 80+ retail units, a food court, and a multiplex cinema.",
    status: "published",
    image: "https://picsum.photos/seed/sc-mall/400/300",
    views: 302,
  },
  {
    id: 6,
    title: "Family Duplex",
    category: "Residential",
    location: "New Delhi, Delhi",
    year: "2023",
    client: "Gupta Family",
    description:
      "A compact, efficient duplex that maximizes every square foot.",
    status: "draft",
    image: "https://picsum.photos/seed/sc-duplex/400/300",
    views: 0,
  },
];

/* ---------- Helper: convert File to data URL ---------- */
function fileToDataUrl(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.readAsDataURL(file);
  });
}

/* ============================================================
   EMBEDDED STYLES
   ============================================================ */
function ProjectsStyles() {
  return (
    <style>{`
      .admin-proj {
        padding: 1.75rem 0 3rem;
        background: var(--sc-light);
        min-height: 100vh;
      }

      /* ---------- STATS ---------- */
      .admin-proj__stats {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 1.25rem;
        margin-bottom: 1.5rem;
      }

      /* ---------- TOOLBAR ---------- */
      .admin-proj__toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        margin-bottom: 1.25rem;
        flex-wrap: wrap;
      }
      .admin-proj__toolbar-left {
        display: flex;
        gap: 0.75rem;
        flex-wrap: wrap;
        flex: 1;
        align-items: center;
      }
      .admin-proj__filter {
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
        transition: border-color var(--sc-transition),
          box-shadow var(--sc-transition);
        font-family: var(--sc-font-body);
      }
      .admin-proj__filter:focus {
        outline: none;
        border-color: var(--sc-accent);
        box-shadow: 0 0 0 3px rgba(196, 154, 85, 0.15);
      }
      .admin-proj__filter svg {
        color: var(--sc-accent);
        font-size: 0.75rem;
      }

      .admin-proj__add-btn {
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
        transition: background var(--sc-transition),
          transform var(--sc-transition),
          box-shadow var(--sc-transition);
        white-space: nowrap;
      }
      .admin-proj__add-btn:hover {
        background: var(--sc-accent-dark);
        transform: translateY(-2px);
        box-shadow: var(--sc-shadow);
      }

      /* ---------- TABLE CELLS ---------- */
      .admin-proj-cell {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        min-width: 0;
      }
      .admin-proj-cell__img {
        width: 48px;
        height: 48px;
        border-radius: var(--sc-radius);
        overflow: hidden;
        background: var(--sc-light);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--sc-gray-light);
        font-size: 1rem;
        flex-shrink: 0;
      }
      .admin-proj-cell__img img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .admin-proj-cell__title {
        font-size: 0.9375rem;
        font-weight: 600;
        color: var(--sc-primary);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 220px;
      }

      .admin-proj-badge {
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
      .admin-proj-badge--published {
        background: #EAF6EC;
        color: var(--sc-success);
      }
      .admin-proj-badge--draft {
        background: var(--sc-light);
        color: var(--sc-gray);
      }
      .admin-proj-badge--category {
        background: rgba(196, 154, 85, 0.15);
        color: var(--sc-accent-dark);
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
        max-width: 720px;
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
      .admin-modal__title svg {
        color: var(--sc-accent);
      }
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
        transition: background var(--sc-transition),
          color var(--sc-transition),
          transform var(--sc-transition);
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
      .admin-form-field {
        margin-bottom: 1.25rem;
      }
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
        transition: border-color var(--sc-transition),
          box-shadow var(--sc-transition);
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
      .admin-form-textarea.is-error {
        border-color: var(--sc-danger);
      }
      .admin-form-textarea {
        resize: vertical;
        min-height: 90px;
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

      /* ---------- DELETE CONFIRM ---------- */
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
      .admin-delete-body strong {
        color: var(--sc-primary);
      }

      /* ---------- RESPONSIVE ---------- */
      @media (max-width: 1200px) {
        .admin-proj__stats {
          grid-template-columns: repeat(2, 1fr);
        }
      }
      @media (max-width: 640px) {
        .admin-proj__stats {
          grid-template-columns: 1fr;
        }
        .admin-proj__toolbar-left {
          width: 100%;
        }
        .admin-proj__filter,
        .admin-proj__add-btn {
          flex: 1;
          justify-content: center;
        }
        .admin-form-row {
          grid-template-columns: 1fr;
        }
        .admin-modal__body {
          padding: 1.25rem;
        }
        .admin-modal__header,
        .admin-modal__footer {
          padding: 1rem 1.25rem;
        }
        .admin-proj-cell__title {
          max-width: 140px;
        }
      }
    `}</style>
  );
}

/* ============================================================
   PROJECTS MANAGEMENT PAGE
   ============================================================ */
export default function Projects() {
  const [projects, setProjects] = useState(initialProjects);
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: "",
    category: "Residential",
    location: "",
    year: "2024",
    client: "",
    description: "",
    status: "draft",
    images: [],
  });
  const [errors, setErrors] = useState({});

  /* ---------- Derived ---------- */
  const filtered = useMemo(() => {
    return projects.filter((p) => {
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (categoryFilter !== "all" && p.category !== categoryFilter)
        return false;
      return true;
    });
  }, [projects, statusFilter, categoryFilter]);

  const stats = useMemo(
    () => ({
      total: projects.length,
      published: projects.filter((p) => p.status === "published").length,
      drafts: projects.filter((p) => p.status === "draft").length,
      categories: new Set(projects.map((p) => p.category)).size,
    }),
    [projects]
  );

  /* ---------- Open modal ---------- */
  const openAddModal = () => {
    setEditingProject(null);
    setForm({
      title: "",
      category: "Residential",
      location: "",
      year: "2024",
      client: "",
      description: "",
      status: "draft",
      images: [],
    });
    setErrors({});
    setModalOpen(true);
  };

  const openEditModal = (project) => {
    setEditingProject(project);
    setForm({
      title: project.title,
      category: project.category,
      location: project.location,
      year: project.year,
      client: project.client || "",
      description: project.description || "",
      status: project.status,
      images: project.image
        ? [{ id: "existing", url: project.image, name: "current.jpg" }]
        : [],
    });
    setErrors({});
    setModalOpen(true);
  };

  const closeModal = () => {
    if (saving) return;
    setModalOpen(false);
    setEditingProject(null);
    setForm({
      title: "",
      category: "Residential",
      location: "",
      year: "2024",
      client: "",
      description: "",
      status: "draft",
      images: [],
    });
    setErrors({});
  };

  /* ---------- Form handlers ---------- */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: undefined }));
  };

  const handleImagesChange = (imgs) => {
    setForm((f) => ({ ...f, images: imgs }));
    if (errors.image) setErrors((p) => ({ ...p, image: undefined }));
  };

  /* ---------- Validate ---------- */
  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = "Title is required.";
    if (!form.location.trim()) errs.location = "Location is required.";
    if (!form.images.length) errs.image = "Project image is required.";
    return errs;
  };

  /* ---------- Save ---------- */
  const handleSave = async () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setSaving(true);

    /* Convert blob URL → data URL for persistence */
    let imageUrl = "";
    if (form.images.length > 0) {
      const img = form.images[0];
      if (img.url.startsWith("blob:") && img.file) {
        imageUrl = await fileToDataUrl(img.file);
      } else {
        imageUrl = img.url;
      }
    }

    if (editingProject) {
      /* Update */
      setProjects((prev) =>
        prev.map((p) =>
          p.id === editingProject.id
            ? {
                ...p,
                title: form.title.trim(),
                category: form.category,
                location: form.location.trim(),
                year: form.year,
                client: form.client.trim(),
                description: form.description.trim(),
                status: form.status,
                image: imageUrl,
              }
            : p
        )
      );
    } else {
      /* Add */
      const newId =
        projects.length > 0
          ? Math.max(...projects.map((p) => p.id)) + 1
          : 1;
      setProjects((prev) => [
        {
          id: newId,
          title: form.title.trim(),
          category: form.category,
          location: form.location.trim(),
          year: form.year,
          client: form.client.trim(),
          description: form.description.trim(),
          status: form.status,
          image: imageUrl,
          views: 0,
        },
        ...prev,
      ]);
    }

    setSaving(false);
    closeModal();
  };

  /* ---------- Delete ---------- */
  const confirmDelete = () => {
    if (!deleteTarget) return;
    setProjects((prev) => prev.filter((p) => p.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  /* ---------- Toggle status ---------- */
  const toggleStatus = (project) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === project.id
          ? { ...p, status: p.status === "published" ? "draft" : "published" }
          : p
      )
    );
  };

  /* ---------- Table columns ---------- */
  const columns = [
    {
      key: "title",
      label: "Project",
      sortable: true,
      render: (row) => (
        <div className="admin-proj-cell">
          <div className="admin-proj-cell__img">
            {row.image ? (
              <img src={row.image} alt={row.title} />
            ) : (
              <FaImage />
            )}
          </div>
          <div className="admin-proj-cell__title">{row.title}</div>
        </div>
      ),
    },
    {
      key: "category",
      label: "Category",
      sortable: true,
      render: (row) => (
        <span className="admin-proj-badge admin-proj-badge--category">
          {row.category}
        </span>
      ),
    },
    { key: "location", label: "Location", sortable: true },
    {
      key: "year",
      label: "Year",
      sortable: true,
    },
    {
      key: "status",
      label: "Status",
      sortable: true,
      render: (row) => (
        <span className={`admin-proj-badge admin-proj-badge--${row.status}`}>
          {row.status === "published" ? (
            <>
              <FaCheckCircle /> Published
            </>
          ) : (
            <>
              <FaClock /> Draft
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
      label: "Toggle publish",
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
      <ProjectsStyles />

      <main className="admin-proj">
        <div className="sc-container">
          {/* ============ STATS ============ */}
          <div className="admin-proj__stats">
            <StatsCard
              label="Total Projects"
              value={stats.total}
              icon={<FaProjectDiagram />}
              color="gold"
              onClick={() => {
                setStatusFilter("all");
                setCategoryFilter("all");
              }}
            />
            <StatsCard
              label="Published"
              value={stats.published}
              icon={<FaCheckCircle />}
              color="success"
              onClick={() => setStatusFilter("published")}
            />
            <StatsCard
              label="Drafts"
              value={stats.drafts}
              icon={<FaClock />}
              color="navy"
              onClick={() => setStatusFilter("draft")}
            />
            <StatsCard
              label="Categories"
              value={stats.categories}
              icon={<FaFolderOpen />}
              color="gold"
            />
          </div>

          {/* ============ TOOLBAR ============ */}
          <div className="admin-proj__toolbar">
            <div className="admin-proj__toolbar-left">
              <select
                className="admin-proj__filter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter by status"
              >
                <option value="all">All Status</option>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>

              <select
                className="admin-proj__filter"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                aria-label="Filter by category"
              >
                <option value="all">All Categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              className="admin-proj__add-btn"
              onClick={openAddModal}
            >
              <FaPlus /> Add Project
            </button>
          </div>

          {/* ============ TABLE ============ */}
          <DataTable
            columns={columns}
            data={filtered}
            actions={actions}
            itemsPerPage={6}
            searchable
            searchKeys={["title", "location", "category", "client"]}
            emptyTitle="No projects yet"
            emptyText="Click 'Add Project' above to create your first portfolio project."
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
              {/* Header */}
              <div className="admin-modal__header">
                <h2 className="admin-modal__title">
                  <FaProjectDiagram />
                  {editingProject ? "Edit Project" : "Add New Project"}
                </h2>
                <button
                  type="button"
                  className="admin-modal__close"
                  onClick={closeModal}
                  aria-label="Close modal"
                  disabled={saving}
                >
                  <FaTimes />
                </button>
              </div>

              {/* Body */}
              <div className="admin-modal__body">
                {/* Title */}
                <div className="admin-form-field">
                  <label className="admin-form-label">
                    Project Title <span>*</span>
                  </label>
                  <input
                    type="text"
                    name="title"
                    className={`admin-form-input ${
                      errors.title ? "is-error" : ""
                    }`}
                    value={form.title}
                    onChange={handleChange}
                    placeholder="e.g. Modern Villa"
                  />
                  {errors.title && (
                    <div className="admin-form-error">
                      <FaExclamationTriangle /> {errors.title}
                    </div>
                  )}
                </div>

                {/* Category + Year */}
                <div className="admin-form-row">
                  <div className="admin-form-field">
                    <label className="admin-form-label">Category</label>
                    <select
                      name="category"
                      className="admin-form-select"
                      value={form.category}
                      onChange={handleChange}
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="admin-form-field">
                    <label className="admin-form-label">Year</label>
                    <select
                      name="year"
                      className="admin-form-select"
                      value={form.year}
                      onChange={handleChange}
                    >
                      {YEARS.map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Location + Client */}
                <div className="admin-form-row">
                  <div className="admin-form-field">
                    <label className="admin-form-label">
                      Location <span>*</span>
                    </label>
                    <input
                      type="text"
                      name="location"
                      className={`admin-form-input ${
                        errors.location ? "is-error" : ""
                      }`}
                      value={form.location}
                      onChange={handleChange}
                      placeholder="e.g. Mumbai, Maharashtra"
                    />
                    {errors.location && (
                      <div className="admin-form-error">
                        <FaExclamationTriangle /> {errors.location}
                      </div>
                    )}
                  </div>

                  <div className="admin-form-field">
                    <label className="admin-form-label">Client</label>
                    <input
                      type="text"
                      name="client"
                      className="admin-form-input"
                      value={form.client}
                      onChange={handleChange}
                      placeholder="e.g. Private Homeowner"
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="admin-form-field">
                  <label className="admin-form-label">Description</label>
                  <textarea
                    name="description"
                    className="admin-form-textarea"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Brief project description…"
                    rows={3}
                  />
                </div>

                {/* Status */}
                <div className="admin-form-field">
                  <label className="admin-form-label">Status</label>
                  <select
                    name="status"
                    className="admin-form-select"
                    value={form.status}
                    onChange={handleChange}
                  >
                    <option value="draft">Draft (hidden on website)</option>
                    <option value="published">Published (live on website)</option>
                  </select>
                </div>

                {/* Image */}
                <div className="admin-form-field">
                  <ImageUploader
                    value={form.images}
                    onChange={handleImagesChange}
                    maxFiles={1}
                    multiple={false}
                    maxSizeMB={5}
                    label="Project Image"
                    hint="PNG, JPG or WEBP — up to 5MB"
                    required
                  />
                  {errors.image && (
                    <div className="admin-form-error" style={{ marginTop: 8 }}>
                      <FaExclamationTriangle /> {errors.image}
                    </div>
                  )}
                </div>
              </div>

              {/* Footer */}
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
                      <FaSave /> {editingProject ? "Update" : "Create"} Project
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============ DELETE CONFIRM MODAL ============ */}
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
                  <h3>Delete this project?</h3>
                  <p>
                    You're about to delete{" "}
                    <strong>{deleteTarget.title}</strong>. This action cannot be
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
                  <FaTrash /> Delete Project
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spin animation for saving spinner */}
      <style>{`
        .fa-spin { animation: fa-spin 1s linear infinite; }
        @keyframes fa-spin { to { transform: rotate(360deg); } }
      `}</style>
    </>
  );
}