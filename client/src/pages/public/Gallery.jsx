import { useState, useMemo, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowRight,
  FaPhoneAlt,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaExpand,
  FaCamera,
} from "react-icons/fa";

import Button from "../../components/common/Button.jsx";
import SectionTitle from "../../components/common/SectionTitle.jsx";

/* ---------- Animation variants ---------- */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

/* ---------- Gallery data ---------- */
const galleryData = [
  { id: 1,  category: "Residential", title: "Modern Villa – Exterior",   image: "https://picsum.photos/seed/sc-g1/800/600" },
  { id: 2,  category: "Residential", title: "Family Duplex – Facade",    image: "https://picsum.photos/seed/sc-g2/800/700" },
  { id: 3,  category: "Residential", title: "Garden Villa – Courtyard",  image: "https://picsum.photos/seed/sc-g3/800/600" },
  { id: 4,  category: "Commercial",  title: "Office Complex – Atrium",   image: "https://picsum.photos/seed/sc-g4/800/900" },
  { id: 5,  category: "Commercial",  title: "Tech Park – Workspace",     image: "https://picsum.photos/seed/sc-g5/800/600" },
  { id: 6,  category: "Commercial",  title: "Mall – Main Plaza",         image: "https://picsum.photos/seed/sc-g6/800/600" },
  { id: 7,  category: "Commercial",  title: "Office – Meeting Room",     image: "https://picsum.photos/seed/sc-g7/800/700" },
  { id: 8,  category: "Interior",    title: "Luxury Apartment – Living", image: "https://picsum.photos/seed/sc-g8/800/600" },
  { id: 9,  category: "Interior",    title: "Master Suite – Bedroom",    image: "https://picsum.photos/seed/sc-g9/800/700" },
  { id: 10, category: "Interior",    title: "Boutique Hotel – Lobby",    image: "https://picsum.photos/seed/sc-g10/800/600" },
  { id: 11, category: "Interior",    title: "Modern Kitchen",            image: "https://picsum.photos/seed/sc-g11/800/600" },
  { id: 12, category: "Renovation",  title: "Heritage Home – Before",    image: "https://picsum.photos/seed/sc-g12/800/600" },
  { id: 13, category: "Renovation",  title: "Heritage Home – After",     image: "https://picsum.photos/seed/sc-g13/800/600" },
  { id: 14, category: "Renovation",  title: "Warehouse – Upgraded",      image: "https://picsum.photos/seed/sc-g14/800/700" },
  { id: 15, category: "Construction",title: "Foundation Work",           image: "https://picsum.photos/seed/sc-g15/800/600" },
  { id: 16, category: "Construction",title: "Structural Steel",          image: "https://picsum.photos/seed/sc-g16/800/600" },
  { id: 17, category: "Construction",title: "Concrete Pouring",          image: "https://picsum.photos/seed/sc-g17/800/700" },
  { id: 18, category: "Construction",title: "Finishing Touches",         image: "https://picsum.photos/seed/sc-g18/800/600" },
];

const categories = [
  "All",
  "Residential",
  "Commercial",
  "Interior",
  "Renovation",
  "Construction",
];

/* ============================================================
   EMBEDDED STYLES
   ============================================================ */
function GalleryStyles() {
  return (
    <style>{`
      /* ---------- PAGE BANNER ---------- */
      .gallery-banner {
        background: linear-gradient(135deg, var(--sc-primary) 0%, var(--sc-primary-dark) 100%);
        color: var(--sc-white);
        padding: 4.5rem 0;
        position: relative;
        overflow: hidden;
        text-align: center;
      }
      .gallery-banner::before {
        content: "";
        position: absolute;
        top: -100px;
        right: -100px;
        width: 400px;
        height: 400px;
        background: radial-gradient(circle, rgba(196, 154, 85, 0.18) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
      }
      .gallery-banner::after {
        content: "";
        position: absolute;
        bottom: -80px;
        left: -80px;
        width: 300px;
        height: 300px;
        background: radial-gradient(circle, rgba(196, 154, 85, 0.12) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
      }
      .gallery-banner__content {
        position: relative;
        z-index: 1;
        max-width: 720px;
        margin: 0 auto;
      }
      .gallery-banner h1 {
        color: var(--sc-white);
        font-size: clamp(2rem, 5vw, 3rem);
        margin-bottom: 1rem;
      }
      .gallery-banner p {
        color: rgba(255, 255, 255, 0.78);
        font-size: 1.0625rem;
        line-height: 1.7;
        margin: 0 auto;
        max-width: 600px;
      }
      @media (max-width: 575px) {
        .gallery-banner { padding: 3rem 0; }
      }

      /* ---------- FILTER TABS ---------- */
      .gallery-filters {
        display: flex;
        justify-content: center;
        gap: 0.75rem;
        flex-wrap: wrap;
        margin-bottom: 2.5rem;
      }
      .gallery-filter {
        padding: 0.625rem 1.375rem;
        border: 1.5px solid var(--sc-border);
        background: var(--sc-white);
        color: var(--sc-ink);
        border-radius: var(--sc-radius-pill);
        font-family: var(--sc-font-body);
        font-size: 0.9375rem;
        font-weight: 600;
        cursor: pointer;
        transition: all var(--sc-transition);
        white-space: nowrap;
      }
      .gallery-filter:hover {
        border-color: var(--sc-accent);
        color: var(--sc-accent);
      }
      .gallery-filter.is-active {
        background: var(--sc-accent);
        border-color: var(--sc-accent);
        color: var(--sc-primary);
        box-shadow: var(--sc-shadow);
      }
      .gallery-filter__count {
        display: inline-block;
        margin-left: 0.375rem;
        font-size: 0.8125rem;
        opacity: 0.75;
        font-weight: 500;
      }
      @media (max-width: 575px) {
        .gallery-filters { gap: 0.5rem; }
        .gallery-filter { padding: 0.5rem 1rem; font-size: 0.875rem; }
      }

      /* ---------- RESULTS INFO ---------- */
      .gallery-info {
        text-align: center;
        margin-bottom: 2rem;
        font-size: 0.9375rem;
        color: var(--sc-gray);
      }
      .gallery-info strong {
        color: var(--sc-primary);
        font-weight: 700;
      }

      /* ---------- MASONRY GRID ---------- */
      .gallery-grid {
        column-count: 3;
        column-gap: 1.25rem;
      }
      .gallery-grid__item {
        break-inside: avoid;
        margin-bottom: 1.25rem;
      }
      @media (max-width: 992px) {
        .gallery-grid { column-count: 2; }
      }
      @media (max-width: 575px) {
        .gallery-grid { column-count: 1; column-gap: 0; }
      }

      /* ---------- GALLERY CARD ---------- */
      .gallery-card {
        position: relative;
        border-radius: var(--sc-radius-lg);
        overflow: hidden;
        cursor: pointer;
        display: block;
        width: 100%;
        border: none;
        padding: 0;
        background: var(--sc-light);
        text-align: left;
      }
      .gallery-card img {
        width: 100%;
        height: auto;
        display: block;
        transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
      }
      .gallery-card:hover img { transform: scale(1.08); }

      .gallery-card__overlay {
        position: absolute;
        inset: 0;
        background: linear-gradient(
          180deg,
          rgba(23, 35, 44, 0) 40%,
          rgba(23, 35, 44, 0.88) 100%
        );
        opacity: 0;
        transition: opacity var(--sc-transition);
        display: flex;
        align-items: flex-end;
        padding: 1.25rem;
      }
      .gallery-card:hover .gallery-card__overlay { opacity: 1; }

      .gallery-card__content {
        color: var(--sc-white);
        transform: translateY(10px);
        transition: transform var(--sc-transition);
        width: 100%;
      }
      .gallery-card:hover .gallery-card__content { transform: translateY(0); }

      .gallery-card__category {
        display: inline-block;
        padding: 0.25rem 0.625rem;
        margin-bottom: 0.5rem;
        background: var(--sc-accent);
        color: var(--sc-primary);
        border-radius: var(--sc-radius-pill);
        font-size: 0.6875rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.06em;
      }
      .gallery-card__title {
        font-family: var(--sc-font-heading);
        font-size: 1rem;
        font-weight: 600;
        margin: 0;
        color: var(--sc-white);
      }

      .gallery-card__expand {
        position: absolute;
        top: 1rem;
        right: 1rem;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.92);
        color: var(--sc-primary);
        font-size: 0.875rem;
        opacity: 0;
        transform: scale(0.8);
        transition: opacity var(--sc-transition), transform var(--sc-transition);
        pointer-events: none;
      }
      .gallery-card:hover .gallery-card__expand {
        opacity: 1;
        transform: scale(1);
      }

      /* ---------- EMPTY STATE ---------- */
      .gallery-empty {
        text-align: center;
        padding: 4rem 1rem;
        color: var(--sc-gray);
      }
      .gallery-empty h3 {
        color: var(--sc-primary);
        margin-bottom: 0.75rem;
      }
      .gallery-empty p { margin: 0; }

      /* ---------- LIGHTBOX ---------- */
      .lb {
        position: fixed;
        inset: 0;
        z-index: 9999;
        background: rgba(15, 26, 33, 0.96);
        backdrop-filter: blur(12px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1.5rem;
      }

      .lb__close {
        position: absolute;
        top: 1.5rem;
        right: 1.5rem;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.12);
        color: var(--sc-white);
        font-size: 1.25rem;
        border: none;
        cursor: pointer;
        transition: background var(--sc-transition), transform var(--sc-transition);
        z-index: 2;
      }
      .lb__close:hover {
        background: var(--sc-accent);
        color: var(--sc-primary);
        transform: rotate(90deg);
      }

      .lb__nav {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 52px;
        height: 52px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.12);
        color: var(--sc-white);
        font-size: 1.25rem;
        border: none;
        cursor: pointer;
        transition: background var(--sc-transition), transform var(--sc-transition);
        z-index: 2;
      }
      .lb__nav:hover {
        background: var(--sc-accent);
        color: var(--sc-primary);
      }
      .lb__nav--prev { left: 1.5rem; }
      .lb__nav--next { right: 1.5rem; }
      .lb__nav--prev:hover { transform: translateY(-50%) translateX(-3px); }
      .lb__nav--next:hover { transform: translateY(-50%) translateX(3px); }

      .lb__content {
        max-width: 1100px;
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
      }

      .lb__image-wrap {
        position: relative;
        max-width: 100%;
        max-height: 75vh;
        border-radius: var(--sc-radius-lg);
        overflow: hidden;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.6);
        background: var(--sc-dark);
      }
      .lb__image {
        display: block;
        max-width: 100%;
        max-height: 75vh;
        width: auto;
        height: auto;
        object-fit: contain;
      }

      .lb__caption {
        text-align: center;
        color: var(--sc-white);
        max-width: 720px;
      }
      .lb__caption-category {
        display: inline-block;
        padding: 0.25rem 0.75rem;
        margin-bottom: 0.625rem;
        background: var(--sc-accent);
        color: var(--sc-primary);
        border-radius: var(--sc-radius-pill);
        font-size: 0.6875rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.06em;
      }
      .lb__caption-title {
        font-family: var(--sc-font-heading);
        font-size: 1.25rem;
        font-weight: 600;
        margin: 0 0 0.5rem;
        color: var(--sc-white);
      }
      .lb__caption-counter {
        font-size: 0.875rem;
        color: rgba(255, 255, 255, 0.65);
      }

      @media (max-width: 768px) {
        .lb { padding: 1rem; }
        .lb__close {
          top: 0.75rem;
          right: 0.75rem;
          width: 42px;
          height: 42px;
          font-size: 1rem;
        }
        .lb__nav {
          width: 42px;
          height: 42px;
          font-size: 1rem;
        }
        .lb__nav--prev { left: 0.5rem; }
        .lb__nav--next { right: 0.5rem; }
        .lb__image-wrap,
        .lb__image { max-height: 60vh; }
        .lb__caption-title { font-size: 1rem; }
      }

      @media (max-width: 480px) {
        .lb__nav { top: auto; bottom: 1rem; transform: none; }
        .lb__nav--prev { left: 1rem; }
        .lb__nav--next { right: 1rem; }
        .lb__nav--prev:hover { transform: translateX(-3px); }
        .lb__nav--next:hover { transform: translateX(3px); }
        .lb__image-wrap,
        .lb__image { max-height: 50vh; }
      }

      /* ---------- CTA ---------- */
      .gallery-cta {
        background: linear-gradient(135deg, var(--sc-primary) 0%, var(--sc-primary-dark) 100%);
        border-radius: var(--sc-radius-lg);
        padding: 3rem 2.5rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 2rem;
        flex-wrap: wrap;
        position: relative;
        overflow: hidden;
      }
      .gallery-cta::before {
        content: "";
        position: absolute;
        top: -80px;
        right: -80px;
        width: 300px;
        height: 300px;
        background: radial-gradient(circle, rgba(196, 154, 85, 0.22) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
      }
      .gallery-cta__content {
        position: relative;
        z-index: 1;
        flex: 1;
        min-width: 280px;
      }
      .gallery-cta__content h2 {
        color: var(--sc-white);
        font-size: clamp(1.5rem, 3vw, 2rem);
        margin-bottom: 0.75rem;
      }
      .gallery-cta__content p {
        color: rgba(255, 255, 255, 0.78);
        font-size: 1.0625rem;
        margin: 0;
      }
      .gallery-cta__actions {
        display: flex;
        align-items: center;
        gap: 1.5rem;
        flex-wrap: wrap;
        position: relative;
        z-index: 1;
      }
      .gallery-cta__phone {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        color: var(--sc-white);
        text-decoration: none;
        transition: color var(--sc-transition);
      }
      .gallery-cta__phone:hover { color: var(--sc-accent); }
      .gallery-cta__phone > svg {
        font-size: 1.75rem;
        color: var(--sc-accent);
      }
      .gallery-cta__phone span {
        display: block;
        font-size: 0.8125rem;
        color: rgba(255, 255, 255, 0.65);
        text-transform: uppercase;
        letter-spacing: 0.06em;
      }
      .gallery-cta__phone strong {
        display: block;
        font-family: var(--sc-font-heading);
        font-size: 1.0625rem;
        color: var(--sc-white);
      }
      @media (max-width: 768px) {
        .gallery-cta {
          padding: 2rem 1.5rem;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }
        .gallery-cta__actions {
          width: 100%;
          flex-direction: column;
          align-items: stretch;
        }
        .gallery-cta__phone { justify-content: flex-start; }
      }
    `}</style>
  );
}

/* ============================================================
   LIGHTBOX COMPONENT
   ============================================================ */
function Lightbox({ images, index, onClose, onPrev, onNext }) {
  /* Lock body scroll while open */
  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, []);

  /* Keyboard navigation */
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose, onPrev, onNext]);

  const current = images[index];
  const total = images.length;

  return (
    <motion.div
      className="lb"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
    >
      {/* Close */}
      <button
        type="button"
        className="lb__close"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close lightbox"
      >
        <FaTimes />
      </button>

      {/* Prev */}
      {total > 1 && (
        <button
          type="button"
          className="lb__nav lb__nav--prev"
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          aria-label="Previous image"
        >
          <FaChevronLeft />
        </button>
      )}

      {/* Content */}
      <motion.div
        className="lb__content"
        onClick={(e) => e.stopPropagation()}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className="lb__image-wrap"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
          >
            <img
              src={current.image}
              alt={current.title}
              className="lb__image"
            />
          </motion.div>
        </AnimatePresence>

        <div className="lb__caption">
          <span className="lb__caption-category">{current.category}</span>
          <h3 className="lb__caption-title">{current.title}</h3>
          <div className="lb__caption-counter">
            {index + 1} / {total}
          </div>
        </div>
      </motion.div>

      {/* Next */}
      {total > 1 && (
        <button
          type="button"
          className="lb__nav lb__nav--next"
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          aria-label="Next image"
        >
          <FaChevronRight />
        </button>
      )}
    </motion.div>
  );
}

/* ============================================================
   GALLERY PAGE
   ============================================================ */
export default function Gallery() {
  const [active, setActive] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered = useMemo(() => {
    if (active === "All") return galleryData;
    return galleryData.filter((g) => g.category === active);
  }, [active]);

  const countFor = (cat) =>
    cat === "All"
      ? galleryData.length
      : galleryData.filter((g) => g.category === cat).length;

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const goPrev = useCallback(() => {
    setLightboxIndex((i) =>
      i === null ? null : (i - 1 + filtered.length) % filtered.length
    );
  }, [filtered.length]);

  const goNext = useCallback(() => {
    setLightboxIndex((i) =>
      i === null ? null : (i + 1) % filtered.length
    );
  }, [filtered.length]);

  /* Reset lightbox when category changes */
  useEffect(() => {
    setLightboxIndex(null);
  }, [active]);

  return (
    <>
      <GalleryStyles />

      <main className="gallery">
        {/* ============ 1. BANNER ============ */}
        <section className="gallery-banner">
          <div className="sc-container">
            <motion.div
              className="gallery-banner__content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="sc-eyebrow">Our Photos</span>
              <h1>Gallery</h1>
              <p>
                A visual journey through the spaces we've built and the moments
                we've captured along the way.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ============ 2. FILTER + GRID ============ */}
        <section className="sc-section">
          <div className="sc-container">
            <SectionTitle
              eyebrow="Portfolio"
              title="Explore Our Work"
              subtitle="Click any image to view it in full screen. Use arrow keys to browse."
            />

            {/* Filter tabs */}
            <div
              className="gallery-filters"
              role="tablist"
              aria-label="Gallery categories"
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active === cat}
                  className={`gallery-filter ${
                    active === cat ? "is-active" : ""
                  }`}
                  onClick={() => setActive(cat)}
                >
                  {cat}
                  <span className="gallery-filter__count">
                    ({countFor(cat)})
                  </span>
                </button>
              ))}
            </div>

            {/* Results info */}
            <div className="gallery-info">
              Showing <strong>{filtered.length}</strong>{" "}
              {filtered.length === 1 ? "image" : "images"}
              {active !== "All" && (
                <>
                  {" "}in <strong>{active}</strong>
                </>
              )}
            </div>

            {/* Grid or empty state */}
            {filtered.length === 0 ? (
              <div className="gallery-empty">
                <h3>No images found</h3>
                <p>Try selecting a different category.</p>
              </div>
            ) : (
              <motion.div
                layout
                className="gallery-grid"
                variants={stagger}
                initial="hidden"
                animate="visible"
              >
                <AnimatePresence mode="popLayout">
                  {filtered.map((g, idx) => (
                    <motion.div
                      key={g.id}
                      layout
                      className="gallery-grid__item"
                      variants={fadeUp}
                      exit={{ opacity: 0, scale: 0.9 }}
                    >
                      <button
                        type="button"
                        className="gallery-card"
                        onClick={() => openLightbox(idx)}
                        aria-label={`Open ${g.title} in lightbox`}
                      >
                        <img
                          src={g.image}
                          alt={g.title}
                          loading="lazy"
                        />

                        <span className="gallery-card__expand" aria-hidden="true">
                          <FaExpand />
                        </span>

                        <span className="gallery-card__overlay">
                          <span className="gallery-card__content">
                            <span className="gallery-card__category">
                              {g.category}
                            </span>
                            <span className="gallery-card__title">
                              {g.title}
                            </span>
                          </span>
                        </span>
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </section>

        {/* ============ 3. CTA ============ */}
        <section className="sc-section sc-section--light">
          <div className="sc-container">
            <motion.div
              className="gallery-cta"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="gallery-cta__content">
                <h2>Like What You See?</h2>
                <p>
                  Let's create something beautiful together. Get in touch for a
                  free consultation.
                </p>
              </div>

              <div className="gallery-cta__actions">
                <Button
                  to="/contact"
                  variant="primary"
                  size="lg"
                  iconRight={<FaArrowRight />}
                >
                  Get a Free Quote
                </Button>

                <a href="tel:+910000000000" className="gallery-cta__phone">
                  <FaPhoneAlt />
                  <div>
                    <span>Call Us Now</span>
                    <strong>+91 00000 00000</strong>
                  </div>
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* ============ LIGHTBOX ============ */}
      <AnimatePresence>
        {lightboxIndex !== null && filtered[lightboxIndex] && (
          <Lightbox
            images={filtered}
            index={lightboxIndex}
            onClose={closeLightbox}
            onPrev={goPrev}
            onNext={goNext}
          />
        )}
      </AnimatePresence>
    </>
  );
}