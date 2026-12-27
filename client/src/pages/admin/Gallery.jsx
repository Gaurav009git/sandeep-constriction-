import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaTimes,
  FaSave,
  FaImages,
  FaFolderOpen,
  FaCamera,
  FaExclamationTriangle,
  FaImage,
  FaSpinner,
  FaUpload,
} from "react-icons/fa";

import ImageUploader from "../../components/admin/ImageUploader.jsx";
import StatsCard from "../../components/admin/StatsCard.jsx";

/* ---------- Constants ---------- */
const CATEGORIES = [
  "Residential",
  "Commercial",
  "Interior",
  "Renovation",
  "Construction",
];

/* ---------- Dummy data ---------- */
const initialImages = [
  { id: 1, title: "Modern Villa – Exterior", category: "Residential", image: "https://picsum.photos/seed/sc-g1/500/400" },
  { id: 2, title: "Family Duplex – Facade", category: "Residential", image: "https://picsum.photos/seed/sc-g2/500/400" },
  { id: 3, title: "Garden Villa – Courtyard", category: "Residential", image: "https://picsum.photos/seed/sc-g3/500/400" },
  { id: 4, title: "Office Complex – Atrium", category: "Commercial", image: "https://picsum.photos/seed/sc-g4/500/400" },
  { id: 5, title: "Tech Park – Workspace", category: "Commercial", image: "https://picsum.photos/seed/sc-g5/500/400" },
  { id: 6, title: "Mall – Main Plaza", category: "Commercial", image: "https://picsum.photos/seed/sc-g6/500/400" },
  { id: 7, title: "Luxury Apartment – Living", category: "Interior", image: "https://picsum.photos/seed/sc-g8/500/400" },
  { id: 8, title: "Master Suite – Bedroom", category: "Interior", image: "https://picsum.photos/seed/sc-g9/500/400" },
  { id: 9, title: "Heritage Home – Before", category: "Renovation", image: "https://picsum.photos/seed/sc-g12/500/400" },
  { id: 10, title: "Heritage Home – After", category: "Renovation", image: "https://picsum.photos/seed/sc-g13/500/400" },
  { id: 11, title: "Foundation Work", category: "Construction", image: "https://picsum.photos/seed/sc-g15/500/400" },
  { id: 12, title: "Structural Steel", category: "Construction", image: "https://picsum.photos/seed/sc-g16/500/400" },
];

/* ---------- Helper ---------- */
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
function GalleryStyles() {
  return (
    <style>{`
      .admin-gal {
        padding: 1.75rem 0 3rem;
        background: var(--sc-light);
        min-height: 100vh;
      }

      /* ---------- STATS ---------- */
      .admin-gal__stats {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 1.25rem;
        margin-bottom: 1.5rem;
      }

      /* ---------- FILTER BAR ---------- */
      .admin-gal__filters {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        margin-bottom: 1.5rem;
        flex-wrap: wrap;
      }
      .admin-gal__tabs {
        display: flex;
        gap: 0.5rem;
        flex-wrap: wrap;
        flex: 1;
      }
      .admin-gal__tab {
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
      .admin-gal__tab:hover {
        border-color: var(--sc-accent);
        color: var(--sc-accent);
      }
      .admin-gal__tab.is-active {
        background: var(--sc-accent);
        border-color: var(--sc-accent);
        color: var(--sc-primary);
      }
      .admin-gal__tab-count {
        font-size: 0.75rem;
        opacity: 0.75;
        font-weight: 500;
      }

      .admin-gal__upload-btn {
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
        flex-shrink: 0;
      }
      .admin-gal__upload-btn:hover {
        background: var(--sc-accent-dark);
        transform: translateY(-2px);
        box-shadow: var(--sc-shadow);
      }

      /* ---------- GRID ---------- */
      .admin-gal__grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        gap: 1.25rem;
      }

      .admin-gal__card {
        position: relative;
        border-radius: var(--sc-radius-lg);
        overflow: hidden;
        background: var(--sc-white);
        border: 1px solid var(--sc-border);
        transition: transform var(--sc-transition),
          box-shadow var(--sc-transition),
          border-color var(--sc-transition);
      }
      .admin-gal__card:hover {
        transform: translateY(-4px);
        box-shadow: var(--sc-shadow-lg);
        border-color: var(--sc-accent);
      }

      .admin-gal__card-img {
        position: relative;
        aspect-ratio: 5 / 4;
        overflow: hidden;
        background: var(--sc-light);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--sc-gray-light);
        font-size: 2rem;
      }
      .admin-gal__card-img img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
      }
      .admin-gal__card:hover .admin-gal__card-img img {
        transform: scale(1.06);
      }

      .admin-gal__card-actions {
        position: absolute;
        top: 0.625rem;
        right: 0.625rem;
        display: flex;
        gap: 0.375rem;
        opacity: 0;
        transform: translateY(-6px);
        transition: opacity var(--sc-transition),
          transform var(--sc-transition);
        z-index: 1;
      }
      .admin-gal__card:hover .admin-gal__card-actions {
        opacity: 1;
        transform: translateY(0);
      }
      .admin-gal__card-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 34px;
        height: 34px;
        border: none;
        border-radius: 50%;
        font-size: 0.75rem;
        cursor: pointer;
        transition: transform var(--sc-transition), background var(--sc-transition);
        backdrop-filter: blur(4px);
      }
      .admin-gal__card-btn--edit {
        background: rgba(196, 154, 85, 0.95);
        color: var(--sc-primary);
      }
      .admin-gal__card-btn--edit:hover {
        background: var(--sc-accent);
        transform: scale(1.1);
      }
      .admin-gal__card-btn--delete {
        background: rgba(198, 40, 40, 0.95);
        color: var(--sc-white);
      }
      .admin-gal__card-btn--delete:hover {
        background: var(--sc-danger);
        transform: scale(1.1);
      }

      .admin-gal__card-body {
        padding: 0.875rem 1rem;
      }
      .admin-gal__card-title {
        font-size: 0.9375rem;
        font-weight: 600;
        color: var(--sc-primary);
        margin: 0 0 0.375rem;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .admin-gal__card-cat {
        display: inline-block;
        padding: 0.1875rem 0.5rem;
        background: rgba(196, 154, 85, 0.15);
        color: var(--sc-accent-dark);
        border-radius: var(--sc-radius-pill);
        font-size: 0.6875rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
      }

      /* ---------- EMPTY ---------- */
      .admin-gal__empty {
        text-align: center;
        padding: 4rem 1rem;
        background: var(--sc-white);
        border: 1px solid var(--sc-border);
        border-radius: var(--sc-radius-lg);
      }
      .admin-gal__empty-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 80px;
        height: 80px;
        margin-bottom: 1rem;
        border-radius: 50%;
        background: var(--sc-light);
        color: var(--sc-gray-light);
        font-size: 2rem;
      }
      .admin-gal__empty h3 {
        color: var(--sc-primary);
        margin-bottom: 0.5rem;
      }
      .admin-gal__empty p {
        color: var(--sc-gray);
        margin-bottom: 1.5rem;
        max-width: 360px;
        margin-left: auto;
        margin-right: auto;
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
        max-width: 560px;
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
      .admin-form-select {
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
      .admin-form-select:focus {
        outline: none;
        border-color: var(--sc-accent);
        box-shadow: 0 0 0 3px rgba(196, 154, 85, 0.15);
      }
      .admin-form-input.is-error,
      .admin-form-select.is-error {
        border-color: var(--sc-danger);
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
      .admin-delete-body strong {
        color: var(--sc-primary);
      }

      /* ---------- SPIN ANIMATION ---------- */
      .fa-spin {
        animation: fa-spin 1s linear infinite;
      }
      @keyframes fa-spin {
        to {
          transform: rotate(360deg);
        }
      }

      /* ---------- RESPONSIVE ---------- */
      @media (max-width: 1200px) {
        .admin-gal__stats {
          grid-template-columns: repeat(3, 1fr);
        }
      }
      @media (max-width: 992px) {
        .admin-gal__stats {
          grid-template-columns: 1fr;
        }
      }
      @media (max-width: 640px) {
        .admin-gal__filters {
          flex-direction: column;
          align-items: stretch;
        }
        .admin-gal__upload-btn {
          width: 100%;
          justify-content: center;
        }
        .admin-gal__grid {
          grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
          gap: 0.75rem;
        }
        .admin-modal__body {
          padding: 1.25rem;
        }
        .admin-modal__header,
        .admin-modal__footer {
          padding: 1rem 1.25rem;
        }
      }
    `}</style>
  );
}

/* ============================================================
   GALLERY MANAGEMENT PAGE
   ============================================================ */
export default function Gallery() {
  const [images, setImages] = useState(initialImages);
  const [activeCategory, setActiveCategory] = useState("All");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingImage, setEditingImage] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: "",
    category: "Residential",
    images: [],
  });
  const [errors, setErrors] = useState({});

  /* ---------- Derived ---------- */
  const filtered = useMemo(() => {
    if (activeCategory === "All") return images;
    return images.filter((img) => img.category === activeCategory);
  }, [images, activeCategory]);

  const stats = useMemo(
    () => ({
      total: images.length,
      categories: new Set(images.map((i) => i.category)).size,
      recent: images.slice(0, 6).length,
    }),
    [images]
  );

  const countFor = (cat) =>
    cat === "All"
      ? images.length
      : images.filter((i) => i.category === cat).length;

  /* ---------- Modal handlers ---------- */
  const openAddModal = () => {
    setEditingImage(null);
    setForm({ title: "", category: "Residential", images: [] });
    setErrors({});
    setModalOpen(true);
  };

  const openEditModal = (image) => {
    setEditingImage(image);
    setForm({
      title: image.title,
      category: image.category,
      images: [{ id: "existing", url: image.image, name: "current.jpg" }],
    });
    setErrors({});
    setModalOpen(true);
  };

  const closeModal = () => {
    if (saving) return;
    setModalOpen(false);
    setEditingImage(null);
    setForm({ title: "", category: "Residential", images: [] });
    setErrors({});
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: undefined }));
  };

  const handleImagesChange = (imgs) => {
    setForm((f) => ({ ...f, images: imgs }));
    if (errors.image) setErrors((p) => ({ ...p, image: undefined }));
  };

  /* ---------- Save ---------- */
  const handleSave = async () => {
    const errs = {};
    if (!form.title.trim()) errs.title = "Title is required.";
    if (!form.images.length) errs.image = "Image is required.";

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setSaving(true);

    /* Convert blob URL → data URL */
    let imageUrl = "";
    if (form.images.length > 0) {
      const img = form.images[0];
      if (img.url.startsWith("blob:") && img.file) {
        imageUrl = await fileToDataUrl(img.file);
      } else {
        imageUrl = img.url;
      }
    }

    if (editingImage) {
      setImages((prev) =>
        prev.map((im) =>
          im.id === editingImage.id
            ? {
                ...im,
                title: form.title.trim(),
                category: form.category,
                image: imageUrl,
              }
            : im
        )
      );
    } else {
      const newId =
        images.length > 0 ? Math.max(...images.map((i) => i.id)) + 1 : 1;
      setImages((prev) => [
        {
          id: newId,
          title: form.title.trim(),
          category: form.category,
          image: imageUrl,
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
    setImages((prev) => prev.filter((i) => i.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  /* ---------- Render ---------- */
  return (
    <>
      <GalleryStyles />

      <main className="admin-gal">
        <div className="sc-container">
          {/* ============ STATS ============ */}
          <div className="admin-gal__stats">
            <StatsCard
              label="Total Images"
              value={stats.total}
              icon={<FaImages />}
              color="gold"
              onClick={() => setActiveCategory("All")}
            />
            <StatsCard
              label="Categories"
              value={stats.categories}
              icon={<FaFolderOpen />}
              color="navy"
            />
            <StatsCard
              label="Recently Added"
              value={stats.recent}
              icon={<FaCamera />}
              color="success"
            />
          </div>

          {/* ============ FILTER BAR ============ */}
          <div className="admin-gal__filters">
            <div className="admin-gal__tabs" role="tablist">
              {["All", ...CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`admin-gal__tab ${
                    activeCategory === cat ? "is-active" : ""
                  }`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                  <span className="admin-gal__tab-count">
                    ({countFor(cat)})
                  </span>
                </button>
              ))}
            </div>

            <button
              type="button"
              className="admin-gal__upload-btn"
              onClick={openAddModal}
            >
              <FaPlus /> Upload Image
            </button>
          </div>

          {/* ============ GRID ============ */}
          {filtered.length === 0 ? (
            <div className="admin-gal__empty">
              <div className="admin-gal__empty-icon">
                <FaImage />
              </div>
              <h3>No images here yet</h3>
              <p>
                Upload your first image to{" "}
                {activeCategory === "All"
                  ? "the gallery"
                  : `the ${activeCategory} category`}
                .
              </p>
              <button
                type="button"
                className="admin-gal__upload-btn"
                onClick={openAddModal}
              >
                <FaUpload /> Upload First Image
              </button>
            </div>
          ) : (
            <motion.div
              className="admin-gal__grid"
              layout
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((img) => (
                  <motion.div
                    key={img.id}
                    className="admin-gal__card"
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="admin-gal__card-img">
                      {img.image ? (
                        <img src={img.image} alt={img.title} loading="lazy" />
                      ) : (
                        <FaImage />
                      )}

                      <div className="admin-gal__card-actions">
                        <button
                          type="button"
                          className="admin-gal__card-btn admin-gal__card-btn--edit"
                          onClick={() => openEditModal(img)}
                          aria-label={`Edit ${img.title}`}
                          title="Edit"
                        >
                          <FaEdit />
                        </button>
                        <button
                          type="button"
                          className="admin-gal__card-btn admin-gal__card-btn--delete"
                          onClick={() => setDeleteTarget(img)}
                          aria-label={`Delete ${img.title}`}
                          title="Delete"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>

                    <div className="admin-gal__card-body">
                      <div className="admin-gal__card-title" title={img.title}>
                        {img.title}
                      </div>
                      <span className="admin-gal__card-cat">
                        {img.category}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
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
                  <FaImages />
                  {editingImage ? "Edit Image" : "Upload New Image"}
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

              <div className="admin-modal__body">
                {/* Title */}
                <div className="admin-form-field">
                  <label className="admin-form-label">
                    Image Title <span>*</span>
                  </label>
                  <input
                    type="text"
                    name="title"
                    className={`admin-form-input ${
                      errors.title ? "is-error" : ""
                    }`}
                    value={form.title}
                    onChange={handleChange}
                    placeholder="e.g. Modern Villa – Exterior"
                  />
                  {errors.title && (
                    <div className="admin-form-error">
                      <FaExclamationTriangle /> {errors.title}
                    </div>
                  )}
                </div>

                {/* Category */}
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

                {/* Image */}
                <div className="admin-form-field">
                  <ImageUploader
                    value={form.images}
                    onChange={handleImagesChange}
                    maxFiles={1}
                    multiple={false}
                    maxSizeMB={5}
                    label="Gallery Image"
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
                      <FaSave /> {editingImage ? "Update" : "Upload"} Image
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
                  <h3>Delete this image?</h3>
                  <p>
                    You're about to delete{" "}
                    <strong>{deleteTarget.title}</strong>. This action cannot
                    be undone.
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
                  <FaTrash /> Delete Image
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}