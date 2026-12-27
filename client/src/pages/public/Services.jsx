import { motion } from "framer-motion";
import {
  FaHome,
  FaBuilding,
  FaPaintRoller,
  FaTools,
  FaDraftingCompass,
  FaClipboardList,
  FaCheckCircle,
  FaArrowRight,
  FaPhoneAlt,
  FaHardHat,
  FaAward,
  FaClock,
  FaShieldAlt,
} from "react-icons/fa";

import Button from "../../components/common/Button.jsx";
import SectionTitle from "../../components/common/SectionTitle.jsx";
import ServiceCard from "../../components/common/ServiceCard.jsx";

/* ---------- Animation variants ---------- */
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

/* ---------- Data ---------- */
const services = [
  {
    icon: <FaHome />,
    title: "Residential Construction",
    description:
      "Custom homes built to last, from foundation to finishing touches with premium materials and expert craftsmanship.",
    link: "#residential",
    linkText: "Explore service",
  },
  {
    icon: <FaBuilding />,
    title: "Commercial Construction",
    description:
      "Offices, retail spaces, and industrial facilities engineered for growth, efficiency, and long-term value.",
    link: "#commercial",
    linkText: "Explore service",
  },
  {
    icon: <FaPaintRoller />,
    title: "Interior Design",
    description:
      "Beautiful, functional interiors that reflect your vision and elevate the way you live and work.",
    link: "#interior",
    linkText: "Explore service",
  },
  {
    icon: <FaTools />,
    title: "Renovation & Remodeling",
    description:
      "Transform your existing space with modern upgrades, structural improvements, and refreshed aesthetics.",
    link: "#renovation",
    linkText: "Explore service",
  },
  {
    icon: <FaDraftingCompass />,
    title: "Architecture & Design",
    description:
      "Innovative design solutions that balance form, function, and budget — tailored to your needs.",
    link: "#architecture",
    linkText: "Explore service",
  },
  {
    icon: <FaClipboardList />,
    title: "Project Management",
    description:
      "End-to-end project oversight to ensure timely delivery, cost control, and quality assurance.",
    link: "#management",
    linkText: "Explore service",
  },
];

const detailedServices = [
  {
    id: "residential",
    icon: <FaHome />,
    image: "https://picsum.photos/seed/sc-residential/800/600",
    eyebrow: "Service 01",
    title: "Residential Construction",
    description:
      "Your home is more than a building — it's where life happens. We design and construct custom homes that reflect your personality, meet your needs, and stand the test of time.",
    features: [
      "Custom home design and build",
      "Structural engineering and site planning",
      "Premium materials and finishes",
      "Energy-efficient construction",
      "On-time, on-budget delivery",
      "Post-construction support",
    ],
    reverse: false,
  },
  {
    id: "commercial",
    icon: <FaBuilding />,
    image: "https://picsum.photos/seed/sc-commercial/800/600",
    eyebrow: "Service 02",
    title: "Commercial Construction",
    description:
      "From offices to retail centers, we build commercial spaces that work hard for your business. Our team delivers projects that meet deadlines, budgets, and the highest standards of quality.",
    features: [
      "Office buildings and workspaces",
      "Retail and showroom construction",
      "Industrial and warehouse facilities",
      "Compliance with building codes",
      "Modern safety standards",
      "Scalable solutions for growing businesses",
    ],
    reverse: true,
  },
  {
    id: "interior",
    icon: <FaPaintRoller />,
    image: "https://picsum.photos/seed/sc-interior/800/600",
    eyebrow: "Service 03",
    title: "Interior Design",
    description:
      "Great interiors transform spaces into experiences. Our designers blend creativity with functionality to craft environments that feel both beautiful and livable.",
    features: [
      "Space planning and layout design",
      "Custom furniture and fixtures",
      "Lighting and acoustics design",
      "Material and finish selection",
      "Color consultation",
      "Turnkey interior execution",
    ],
    reverse: false,
  },
  {
    id: "renovation",
    icon: <FaTools />,
    image: "https://picsum.photos/seed/sc-renovation/800/600",
    eyebrow: "Service 04",
    title: "Renovation & Remodeling",
    description:
      "Give your space a new lease on life. Whether it's a single room or a full property overhaul, we modernize with precision and respect for your existing structure.",
    features: [
      "Full property remodeling",
      "Kitchen and bathroom renovations",
      "Structural upgrades and repairs",
      "Modernization of old systems",
      "Aesthetic and functional updates",
      "Minimal disruption to daily life",
    ],
    reverse: true,
  },
];

const serviceStats = [
  { icon: <FaAward />, value: "500+", label: "Projects Completed" },
  { icon: <FaClock />, value: "25+", label: "Years Experience" },
  { icon: <FaShieldAlt />, value: "100%", label: "Quality Guarantee" },
  { icon: <FaHardHat />, value: "80+", label: "Team Members" },
];

/* ============================================================
   EMBEDDED STYLES
   ============================================================ */
function ServicesStyles() {
  return (
    <style>{`
      /* ---------- PAGE BANNER ---------- */
      .services-banner {
        background: linear-gradient(135deg, var(--sc-primary) 0%, var(--sc-primary-dark) 100%);
        color: var(--sc-white);
        padding: 4.5rem 0;
        position: relative;
        overflow: hidden;
        text-align: center;
      }
      .services-banner::before {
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
      .services-banner::after {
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
      .services-banner__content {
        position: relative;
        z-index: 1;
        max-width: 720px;
        margin: 0 auto;
      }
      .services-banner h1 {
        color: var(--sc-white);
        font-size: clamp(2rem, 5vw, 3rem);
        margin-bottom: 1rem;
      }
      .services-banner p {
        color: rgba(255, 255, 255, 0.78);
        font-size: 1.0625rem;
        line-height: 1.7;
        margin: 0 auto;
        max-width: 600px;
      }
      @media (max-width: 575px) {
        .services-banner { padding: 3rem 0; }
      }

      /* ---------- SERVICE STATS STRIP ---------- */
      .services-stats {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 1.5rem;
      }
      .services-stat {
        text-align: center;
        padding: 1.5rem 1rem;
        background: var(--sc-white);
        border: 1px solid var(--sc-border);
        border-radius: var(--sc-radius-lg);
        transition: transform var(--sc-transition),
          box-shadow var(--sc-transition),
          border-color var(--sc-transition);
      }
      .services-stat:hover {
        transform: translateY(-4px);
        box-shadow: var(--sc-shadow);
        border-color: var(--sc-accent);
      }
      .services-stat__icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 52px;
        height: 52px;
        margin-bottom: 0.75rem;
        border-radius: 50%;
        background: var(--sc-light);
        color: var(--sc-accent);
        font-size: 1.25rem;
      }
      .services-stat__value {
        font-family: var(--sc-font-heading);
        font-size: 1.75rem;
        font-weight: 800;
        color: var(--sc-primary);
        line-height: 1;
        margin-bottom: 0.25rem;
      }
      .services-stat__label {
        font-size: 0.8125rem;
        color: var(--sc-gray);
        font-weight: 500;
      }
      @media (max-width: 992px) {
        .services-stats { grid-template-columns: repeat(2, 1fr); }
      }
      @media (max-width: 575px) {
        .services-stats { grid-template-columns: 1fr; gap: 1rem; }
      }

      /* ---------- DETAILED SERVICE ---------- */
      .services-detail {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 4rem;
        align-items: center;
        margin-bottom: 5rem;
      }
      .services-detail:last-child { margin-bottom: 0; }
      .services-detail--reverse .services-detail__image {
        order: 2;
      }
      .services-detail--reverse .services-detail__content {
        order: 1;
      }
      .services-detail__image {
        position: relative;
        border-radius: var(--sc-radius-lg);
        overflow: hidden;
        box-shadow: var(--sc-shadow-lg);
      }
      .services-detail__image img {
        width: 100%;
        aspect-ratio: 4 / 3;
        object-fit: cover;
        display: block;
        transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
      }
      .services-detail__image:hover img {
        transform: scale(1.05);
      }
      .services-detail__image::after {
        content: "";
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, transparent 60%, rgba(23, 35, 44, 0.15) 100%);
        pointer-events: none;
      }
      .services-detail__icon-badge {
        position: absolute;
        top: 1.5rem;
        left: 1.5rem;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 64px;
        height: 64px;
        border-radius: 50%;
        background: var(--sc-white);
        color: var(--sc-accent);
        font-size: 1.5rem;
        box-shadow: var(--sc-shadow-lg);
        z-index: 1;
      }
      .services-detail__content h2 {
        margin-bottom: 1rem;
        color: var(--sc-primary);
      }
      .services-detail__content > p {
        font-size: 1rem;
        line-height: 1.75;
        color: var(--sc-gray);
        margin-bottom: 1.5rem;
      }
      .services-detail__features {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.75rem 1.5rem;
        margin-bottom: 2rem;
      }
      .services-detail__features li {
        display: flex;
        align-items: flex-start;
        gap: 0.625rem;
        font-size: 0.9375rem;
        font-weight: 500;
        color: var(--sc-ink);
        line-height: 1.5;
      }
      .services-detail__features svg {
        color: var(--sc-accent);
        flex-shrink: 0;
        margin-top: 0.2rem;
      }
      @media (max-width: 992px) {
        .services-detail {
          grid-template-columns: 1fr;
          gap: 2.5rem;
          margin-bottom: 4rem;
        }
        .services-detail--reverse .services-detail__image { order: 0; }
        .services-detail--reverse .services-detail__content { order: 0; }
      }
      @media (max-width: 575px) {
        .services-detail__features { grid-template-columns: 1fr; }
        .services-detail__icon-badge {
          width: 52px;
          height: 52px;
          font-size: 1.25rem;
          top: 1rem;
          left: 1rem;
        }
      }

      /* ---------- ENQUIRY CTA ---------- */
      .services-cta {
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
      .services-cta::before {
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
      .services-cta__content {
        position: relative;
        z-index: 1;
        flex: 1;
        min-width: 280px;
      }
      .services-cta__content h2 {
        color: var(--sc-white);
        font-size: clamp(1.5rem, 3vw, 2rem);
        margin-bottom: 0.75rem;
      }
      .services-cta__content p {
        color: rgba(255, 255, 255, 0.78);
        font-size: 1.0625rem;
        margin: 0;
      }
      .services-cta__actions {
        display: flex;
        align-items: center;
        gap: 1.5rem;
        flex-wrap: wrap;
        position: relative;
        z-index: 1;
      }
      .services-cta__phone {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        color: var(--sc-white);
        text-decoration: none;
        transition: color var(--sc-transition);
      }
      .services-cta__phone:hover { color: var(--sc-accent); }
      .services-cta__phone > svg {
        font-size: 1.75rem;
        color: var(--sc-accent);
      }
      .services-cta__phone span {
        display: block;
        font-size: 0.8125rem;
        color: rgba(255, 255, 255, 0.65);
        text-transform: uppercase;
        letter-spacing: 0.06em;
      }
      .services-cta__phone strong {
        display: block;
        font-family: var(--sc-font-heading);
        font-size: 1.0625rem;
        color: var(--sc-white);
      }
      @media (max-width: 768px) {
        .services-cta {
          padding: 2rem 1.5rem;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }
        .services-cta__actions {
          width: 100%;
          flex-direction: column;
          align-items: stretch;
        }
        .services-cta__phone { justify-content: flex-start; }
      }
    `}</style>
  );
}

/* ============================================================
   SERVICES PAGE
   ============================================================ */
export default function Services() {
  return (
    <>
      <ServicesStyles />

      <main className="services">
        {/* ============ 1. PAGE BANNER ============ */}
        <section className="services-banner">
          <div className="sc-container">
            <motion.div
              className="services-banner__content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="sc-eyebrow">What We Do</span>
              <h1>Comprehensive Construction Services</h1>
              <p>
                From concept to completion — end-to-end solutions tailored to
                residential, commercial, and everything in between.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ============ 2. SERVICES LISTING ============ */}
        <section className="sc-section">
          <div className="sc-container">
            <SectionTitle
              eyebrow="Our Services"
              title="Everything You Need Under One Roof"
              subtitle="Six core service areas, each backed by our 25+ years of expertise and commitment to quality."
            />

            <motion.div
              className="sc-grid sc-grid--3"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {services.map((s) => (
                <motion.div key={s.title} variants={fadeUp}>
                  <ServiceCard {...s} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ============ 3. STATS STRIP ============ */}
        <section className="sc-section sc-section--light">
          <div className="sc-container">
            <motion.div
              className="services-stats"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {serviceStats.map((s) => (
                <motion.div
                  key={s.label}
                  className="services-stat"
                  variants={fadeUp}
                >
                  <div className="services-stat__icon">{s.icon}</div>
                  <div className="services-stat__value">{s.value}</div>
                  <div className="services-stat__label">{s.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ============ 4. DETAILED SERVICES ============ */}
        <section className="sc-section">
          <div className="sc-container">
            <SectionTitle
              eyebrow="In Depth"
              title="Explore Our Core Services"
              subtitle="A closer look at the work we do best — the details that make the difference."
            />

            {detailedServices.map((service) => (
              <motion.div
                key={service.id}
                id={service.id}
                className={`services-detail ${
                  service.reverse ? "services-detail--reverse" : ""
                }`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="services-detail__image">
                  <div className="services-detail__icon-badge">
                    {service.icon}
                  </div>
                  <img src={service.image} alt={service.title} loading="lazy" />
                </div>

                <div className="services-detail__content">
                  <span className="sc-eyebrow">{service.eyebrow}</span>
                  <h2>{service.title}</h2>
                  <p>{service.description}</p>

                  <ul className="services-detail__features">
                    {service.features.map((f) => (
                      <li key={f}>
                        <FaCheckCircle /> {f}
                      </li>
                    ))}
                  </ul>

                  <Button
                    to="/contact"
                    variant="primary"
                    iconRight={<FaArrowRight />}
                  >
                    Enquire About This Service
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ============ 5. ENQUIRY CTA ============ */}
        <section className="sc-section sc-section--light">
          <div className="sc-container">
            <motion.div
              className="services-cta"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="services-cta__content">
                <h2>Have A Project In Mind?</h2>
                <p>
                  Tell us about your vision and we'll help you bring it to
                  life. Free consultation, no obligation.
                </p>
              </div>

              <div className="services-cta__actions">
                <Button
                  to="/contact"
                  variant="primary"
                  size="lg"
                  iconRight={<FaArrowRight />}
                >
                  Enquire Now
                </Button>

                <a href="tel:+910000000000" className="services-cta__phone">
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