import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowRight, FaPhoneAlt } from "react-icons/fa";

import Button from "../../components/common/Button.jsx";
import SectionTitle from "../../components/common/SectionTitle.jsx";
import ProjectCard from "../../components/common/ProjectCard.jsx";

/* ---------- Animation variants ---------- */
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ---------- Dummy project data (shared with ProjectDetails) ---------- */
export const projectsData = [
  {
    slug: "modern-villa-mumbai",
    title: "Modern Villa",
    category: "Residential",
    location: "Mumbai, Maharashtra",
    image: "https://picsum.photos/seed/sc-villa/800/600",
  },
  {
    slug: "corporate-office-complex",
    title: "Corporate Office Complex",
    category: "Commercial",
    location: "Pune, Maharashtra",
    image: "https://picsum.photos/seed/sc-office/800/600",
  },
  {
    slug: "luxury-apartment-bangalore",
    title: "Luxury Apartment",
    category: "Interior",
    location: "Bangalore, Karnataka",
    image: "https://picsum.photos/seed/sc-apt/800/600",
  },
  {
    slug: "heritage-home-renovation",
    title: "Heritage Home Renovation",
    category: "Renovation",
    location: "Jaipur, Rajasthan",
    image: "https://picsum.photos/seed/sc-renovation/800/600",
  },
  {
    slug: "shopping-mall-hyderabad",
    title: "City Center Mall",
    category: "Commercial",
    location: "Hyderabad, Telangana",
    image: "https://picsum.photos/seed/sc-mall/800/600",
  },
  {
    slug: "family-duplex-delhi",
    title: "Family Duplex",
    category: "Residential",
    location: "New Delhi, Delhi",
    image: "https://picsum.photos/seed/sc-duplex/800/600",
  },
  {
    slug: "boutique-hotel-goa",
    title: "Boutique Hotel Interior",
    category: "Interior",
    location: "Goa",
    image: "https://picsum.photos/seed/sc-hotel/800/600",
  },
  {
    slug: "warehouse-renovation-chennai",
    title: "Warehouse Renovation",
    category: "Renovation",
    location: "Chennai, Tamil Nadu",
    image: "https://picsum.photos/seed/sc-warehouse/800/600",
  },
  {
    slug: "tech-park-office-bangalore",
    title: "Tech Park Office",
    category: "Commercial",
    location: "Bangalore, Karnataka",
    image: "https://picsum.photos/seed/sc-techpark/800/600",
  },
];

const categories = ["All", "Residential", "Commercial", "Interior", "Renovation"];

/* ============================================================
   EMBEDDED STYLES
   ============================================================ */
function ProjectsStyles() {
  return (
    <style>{`
      /* ---------- PAGE BANNER ---------- */
      .projects-banner {
        background: linear-gradient(135deg, var(--sc-primary) 0%, var(--sc-primary-dark) 100%);
        color: var(--sc-white);
        padding: 4.5rem 0;
        position: relative;
        overflow: hidden;
        text-align: center;
      }
      .projects-banner::before {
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
      .projects-banner::after {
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
      .projects-banner__content {
        position: relative;
        z-index: 1;
        max-width: 720px;
        margin: 0 auto;
      }
      .projects-banner h1 {
        color: var(--sc-white);
        font-size: clamp(2rem, 5vw, 3rem);
        margin-bottom: 1rem;
      }
      .projects-banner p {
        color: rgba(255, 255, 255, 0.78);
        font-size: 1.0625rem;
        line-height: 1.7;
        margin: 0 auto;
        max-width: 600px;
      }
      @media (max-width: 575px) {
        .projects-banner { padding: 3rem 0; }
      }

      /* ---------- FILTER TABS ---------- */
      .projects-filters {
        display: flex;
        justify-content: center;
        gap: 0.75rem;
        flex-wrap: wrap;
        margin-bottom: 3rem;
      }
      .projects-filter {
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
      .projects-filter:hover {
        border-color: var(--sc-accent);
        color: var(--sc-accent);
      }
      .projects-filter.is-active {
        background: var(--sc-accent);
        border-color: var(--sc-accent);
        color: var(--sc-primary);
        box-shadow: var(--sc-shadow);
      }
      .projects-filter__count {
        display: inline-block;
        margin-left: 0.375rem;
        font-size: 0.8125rem;
        opacity: 0.75;
        font-weight: 500;
      }
      @media (max-width: 575px) {
        .projects-filters { gap: 0.5rem; }
        .projects-filter { padding: 0.5rem 1rem; font-size: 0.875rem; }
      }

      /* ---------- RESULTS INFO ---------- */
      .projects-info {
        text-align: center;
        margin-bottom: 2rem;
        font-size: 0.9375rem;
        color: var(--sc-gray);
      }
      .projects-info strong {
        color: var(--sc-primary);
        font-weight: 700;
      }

      /* ---------- EMPTY STATE ---------- */
      .projects-empty {
        text-align: center;
        padding: 4rem 1rem;
        color: var(--sc-gray);
      }
      .projects-empty h3 {
        color: var(--sc-primary);
        margin-bottom: 0.75rem;
      }
      .projects-empty p {
        margin: 0;
      }

      /* ---------- PROJECT GRID (motion wrapper) ---------- */
      .projects-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 1.5rem;
      }
      @media (max-width: 992px) {
        .projects-grid { grid-template-columns: repeat(2, 1fr); }
      }
      @media (max-width: 640px) {
        .projects-grid { grid-template-columns: 1fr; }
      }

      /* ---------- CTA ---------- */
      .projects-cta {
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
      .projects-cta::before {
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
      .projects-cta__content {
        position: relative;
        z-index: 1;
        flex: 1;
        min-width: 280px;
      }
      .projects-cta__content h2 {
        color: var(--sc-white);
        font-size: clamp(1.5rem, 3vw, 2rem);
        margin-bottom: 0.75rem;
      }
      .projects-cta__content p {
        color: rgba(255, 255, 255, 0.78);
        font-size: 1.0625rem;
        margin: 0;
      }
      .projects-cta__actions {
        display: flex;
        align-items: center;
        gap: 1.5rem;
        flex-wrap: wrap;
        position: relative;
        z-index: 1;
      }
      .projects-cta__phone {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        color: var(--sc-white);
        text-decoration: none;
        transition: color var(--sc-transition);
      }
      .projects-cta__phone:hover { color: var(--sc-accent); }
      .projects-cta__phone > svg {
        font-size: 1.75rem;
        color: var(--sc-accent);
      }
      .projects-cta__phone span {
        display: block;
        font-size: 0.8125rem;
        color: rgba(255, 255, 255, 0.65);
        text-transform: uppercase;
        letter-spacing: 0.06em;
      }
      .projects-cta__phone strong {
        display: block;
        font-family: var(--sc-font-heading);
        font-size: 1.0625rem;
        color: var(--sc-white);
      }
      @media (max-width: 768px) {
        .projects-cta {
          padding: 2rem 1.5rem;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }
        .projects-cta__actions {
          width: 100%;
          flex-direction: column;
          align-items: stretch;
        }
        .projects-cta__phone { justify-content: flex-start; }
      }
    `}</style>
  );
}

/* ============================================================
   PROJECTS PAGE
   ============================================================ */
export default function Projects() {
  const [active, setActive] = useState("All");

  const filtered = useMemo(() => {
    if (active === "All") return projectsData;
    return projectsData.filter((p) => p.category === active);
  }, [active]);

  const countFor = (cat) =>
    cat === "All"
      ? projectsData.length
      : projectsData.filter((p) => p.category === cat).length;

  return (
    <>
      <ProjectsStyles />

      <main className="projects">
        {/* ============ 1. BANNER ============ */}
        <section className="projects-banner">
          <div className="sc-container">
            <motion.div
              className="projects-banner__content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="sc-eyebrow">Our Work</span>
              <h1>Projects We're Proud Of</h1>
              <p>
                A selection of completed projects across residential,
                commercial, interior, and renovation work — delivered on time,
                every time.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ============ 2. FILTER + GRID ============ */}
        <section className="sc-section">
          <div className="sc-container">
            <SectionTitle
              eyebrow="Portfolio"
              title="Browse Our Projects"
              subtitle="Filter by category to explore the work that matches your interests."
            />

            {/* Filter tabs */}
            <div className="projects-filters" role="tablist" aria-label="Project categories">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active === cat}
                  className={`projects-filter ${active === cat ? "is-active" : ""}`}
                  onClick={() => setActive(cat)}
                >
                  {cat}
                  <span className="projects-filter__count">({countFor(cat)})</span>
                </button>
              ))}
            </div>

            {/* Results count */}
            <div className="projects-info">
              Showing <strong>{filtered.length}</strong>{" "}
              {filtered.length === 1 ? "project" : "projects"}
              {active !== "All" && (
                <>
                  {" "}in <strong>{active}</strong>
                </>
              )}
            </div>

            {/* Grid */}
            {filtered.length === 0 ? (
              <div className="projects-empty">
                <h3>No projects found</h3>
                <p>Try selecting a different category.</p>
              </div>
            ) : (
              <motion.div
                layout
                className="projects-grid"
                variants={stagger}
                initial="hidden"
                animate="visible"
              >
                <AnimatePresence mode="popLayout">
                  {filtered.map((p) => (
                    <motion.div
                      key={p.slug}
                      layout
                      variants={fadeUp}
                      exit={{ opacity: 0, scale: 0.9 }}
                    >
                      <ProjectCard
                        image={p.image}
                        category={p.category}
                        title={p.title}
                        location={p.location}
                        slug={p.slug}
                      />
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
              className="projects-cta"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="projects-cta__content">
                <h2>Have A Project In Mind?</h2>
                <p>
                  Let's bring your vision to life. Get in touch for a free
                  consultation.
                </p>
              </div>

              <div className="projects-cta__actions">
                <Button
                  to="/contact"
                  variant="primary"
                  size="lg"
                  iconRight={<FaArrowRight />}
                >
                  Get a Free Quote
                </Button>

                <a href="tel:+910000000000" className="projects-cta__phone">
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
    </>
  );
}