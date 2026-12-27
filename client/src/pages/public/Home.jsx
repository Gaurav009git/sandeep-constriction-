import { motion } from "framer-motion";
import {
  FaHardHat,
  FaCheckCircle,
  FaAward,
  FaClock,
  FaUsers,
  FaStar,
  FaArrowRight,
  FaPhoneAlt,
  FaBuilding,
  FaHome,
  FaPaintRoller,
  FaQuoteLeft,
  FaShieldAlt,
  FaHandshake,
} from "react-icons/fa";

import Button from "../../components/common/Button.jsx";
import SectionTitle from "../../components/common/SectionTitle.jsx";
import ServiceCard from "../../components/common/ServiceCard.jsx";
import ProjectCard from "../../components/common/ProjectCard.jsx";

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

/* ---------- Dummy data ---------- */
const services = [
  {
    icon: <FaHome />,
    title: "Residential Construction",
    description:
      "Custom homes built to last, from foundation to finishing touches with premium materials.",
    link: "/services",
  },
  {
    icon: <FaBuilding />,
    title: "Commercial Projects",
    description:
      "Offices, retail, and industrial spaces engineered for growth and efficiency.",
    link: "/services",
  },
  {
    icon: <FaPaintRoller />,
    title: "Interior Design",
    description:
      "Beautiful, functional interiors that reflect your vision and elevate spaces.",
    link: "/services",
  },
];

const projects = [
  {
    image: "https://picsum.photos/seed/sc-villa/600/400",
    category: "Residential",
    title: "Modern Villa",
    location: "Mumbai, Maharashtra",
    slug: "modern-villa",
  },
  {
    image: "https://picsum.photos/seed/sc-office/600/400",
    category: "Commercial",
    title: "Corporate Office Complex",
    location: "Pune, Maharashtra",
    slug: "office-complex",
  },
  {
    image: "https://picsum.photos/seed/sc-apt/600/400",
    category: "Interior",
    title: "Luxury Apartment",
    location: "Bangalore, Karnataka",
    slug: "luxury-apartment",
  },
];

const whyUs = [
  {
    icon: <FaAward />,
    title: "25+ Years Experience",
    description:
      "Decades of proven excellence across residential and commercial projects.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Quality Guaranteed",
    description:
      "Premium materials, skilled craftsmen, and rigorous quality control.",
  },
  {
    icon: <FaClock />,
    title: "On-Time Delivery",
    description:
      "We respect your time. Every project is delivered on schedule.",
  },
  {
    icon: <FaHandshake />,
    title: "Trusted Partnership",
    description:
      "Transparent pricing, honest communication, and lifetime support.",
  },
];

const stats = [
  { icon: <FaBuilding />, value: "500+", label: "Projects Completed" },
  { icon: <FaUsers />, value: "450+", label: "Happy Clients" },
  { icon: <FaAward />, value: "25+", label: "Years Experience" },
  { icon: <FaHardHat />, value: "80+", label: "Team Members" },
];

const testimonials = [
  {
    name: "Rajesh Sharma",
    role: "Homeowner, Mumbai",
    quote:
      "Sandeep Construction turned our dream home into reality. Exceptional quality, delivered exactly on time. Highly recommended!",
    rating: 5,
  },
  {
    name: "Priya Desai",
    role: "Business Owner, Pune",
    quote:
      "Professional team, transparent pricing, and outstanding results. They built our office complex with precision and care.",
    rating: 5,
  },
  {
    name: "Amit Patel",
    role: "Property Developer, Bangalore",
    quote:
      "Working with Sandeep Construction has been a game-changer. Their attention to detail is unmatched in the industry.",
    rating: 5,
  },
];

/* ============================================================
   EMBEDDED STYLES
   ============================================================ */
function HomeStyles() {
  return (
    <style>{`
      /* ---------- HERO ---------- */
      .home-hero {
        background: linear-gradient(135deg, var(--sc-light) 0%, var(--sc-white) 100%);
        padding: 4rem 0 5rem;
        position: relative;
        overflow: hidden;
      }
      .home-hero::before {
        content: "";
        position: absolute;
        top: -100px;
        right: -100px;
        width: 400px;
        height: 400px;
        background: radial-gradient(circle, rgba(196, 154, 85, 0.14) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
      }
      .home-hero__grid {
        display: grid;
        grid-template-columns: 1.05fr 1fr;
        gap: 4rem;
        align-items: center;
        position: relative;
        z-index: 1;
      }
      .home-hero__content h1 {
        margin-bottom: 1.5rem;
        line-height: 1.15;
      }
      .home-hero__content h1 span {
        color: var(--sc-accent);
        position: relative;
        display: inline-block;
      }
      .home-hero__lead {
        font-size: 1.125rem;
        line-height: 1.7;
        color: var(--sc-gray);
        margin-bottom: 2rem;
        max-width: 560px;
      }
      .home-hero__actions {
        display: flex;
        gap: 1rem;
        flex-wrap: wrap;
        margin-bottom: 2rem;
      }
      .home-hero__trust {
        display: flex;
        gap: 1.5rem;
        flex-wrap: wrap;
      }
      .home-hero__trust-item {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 0.9375rem;
        font-weight: 500;
        color: var(--sc-ink);
      }
      .home-hero__trust-item svg {
        color: var(--sc-accent);
        font-size: 1.125rem;
      }
      .home-hero__image {
        position: relative;
        border-radius: var(--sc-radius-lg);
        overflow: visible;
      }
      .home-hero__image img {
        width: 100%;
        object-fit: cover;
        border-radius: var(--sc-radius-lg);
        box-shadow: var(--sc-shadow-lg);
        aspect-ratio: 4 / 5;
      }
      .home-hero__badge {
        position: absolute;
        bottom: 20px;
        left: 20px;
        display: flex;
        align-items: center;
        gap: 0.875rem;
        padding: 1.25rem 1.5rem;
        background: var(--sc-white);
        border-radius: var(--sc-radius);
        box-shadow: var(--sc-shadow-lg);
        border: 1px solid var(--sc-border);
      }
      .home-hero__badge > svg {
        font-size: 2rem;
        color: var(--sc-accent);
        flex-shrink: 0;
      }
      .home-hero__badge strong {
        display: block;
        font-family: var(--sc-font-heading);
        font-size: 1.5rem;
        color: var(--sc-primary);
        line-height: 1;
      }
      .home-hero__badge span {
        display: block;
        font-size: 0.8125rem;
        color: var(--sc-gray);
        margin-top: 0.25rem;
      }
      @media (max-width: 992px) {
        .home-hero__grid { grid-template-columns: 1fr; gap: 3rem; }
        .home-hero__image { max-width: 500px; margin: 0 auto; }
      }
      @media (max-width: 575px) {
        .home-hero { padding: 2.5rem 0 3rem; }
        .home-hero__actions { flex-direction: column; }
        .home-hero__actions .sc-btn { width: 100%; }
        .home-hero__trust { flex-direction: column; gap: 0.75rem; }
        .home-hero__badge { padding: 1rem 1.25rem; left: 12px; bottom: 12px; }
        .home-hero__badge > svg { font-size: 1.5rem; }
        .home-hero__badge strong { font-size: 1.25rem; }
      }

      /* ---------- ABOUT ---------- */
      .home-about {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 4rem;
        align-items: center;
      }
      .home-about__image {
        position: relative;
        border-radius: var(--sc-radius-lg);
        overflow: visible;
      }
      .home-about__image img {
        width: 100%;
        border-radius: var(--sc-radius-lg);
        box-shadow: var(--sc-shadow-lg);
        aspect-ratio: 4 / 3;
        object-fit: cover;
      }
      .home-about__image-stat {
        position: absolute;
        bottom: -20px;
        right: -20px;
        background: var(--sc-primary);
        color: var(--sc-white);
        padding: 1.5rem;
        border-radius: var(--sc-radius);
        box-shadow: var(--sc-shadow-lg);
        min-width: 160px;
        text-align: center;
        border: 3px solid var(--sc-accent);
      }
      .home-about__image-stat strong {
        display: block;
        font-family: var(--sc-font-heading);
        font-size: 2rem;
        color: var(--sc-accent);
        line-height: 1;
      }
      .home-about__image-stat span {
        display: block;
        font-size: 0.8125rem;
        color: rgba(255, 255, 255, 0.85);
        margin-top: 0.25rem;
      }
      .home-about__features {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.75rem 1.5rem;
        margin: 1.5rem 0;
      }
      .home-about__features li {
        display: flex;
        align-items: center;
        gap: 0.625rem;
        font-size: 0.9375rem;
        font-weight: 500;
        color: var(--sc-ink);
      }
      .home-about__features svg {
        color: var(--sc-accent);
        flex-shrink: 0;
      }
      @media (max-width: 992px) {
        .home-about { grid-template-columns: 1fr; gap: 3rem; }
        .home-about__image { max-width: 600px; margin: 0 auto; }
      }
      @media (max-width: 575px) {
        .home-about__features { grid-template-columns: 1fr; }
        .home-about__image-stat {
          min-width: 130px;
          padding: 1rem;
          right: -8px;
          bottom: -12px;
        }
        .home-about__image-stat strong { font-size: 1.5rem; }
      }

      /* ---------- SERVICES CTA ---------- */
      .home-services__cta {
        display: flex;
        justify-content: center;
        margin-top: 3rem;
      }

      /* ---------- WHY CHOOSE US ---------- */
      .home-why {
        padding: 2rem 1.5rem;
        background: var(--sc-white);
        border: 1px solid var(--sc-border);
        border-radius: var(--sc-radius-lg);
        text-align: center;
        transition: transform var(--sc-transition),
          box-shadow var(--sc-transition),
          border-color var(--sc-transition);
        height: 100%;
      }
      .home-why:hover {
        transform: translateY(-6px);
        box-shadow: var(--sc-shadow-lg);
        border-color: var(--sc-accent);
      }
      .home-why__icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 68px;
        height: 68px;
        margin-bottom: 1.25rem;
        border-radius: 50%;
        background: var(--sc-light);
        color: var(--sc-accent);
        font-size: 1.5rem;
        transition: background var(--sc-transition),
          color var(--sc-transition),
          transform var(--sc-transition);
      }
      .home-why:hover .home-why__icon {
        background: var(--sc-accent);
        color: var(--sc-white);
        transform: rotate(360deg);
      }
      .home-why h3 {
        font-size: 1.0625rem;
        margin-bottom: 0.75rem;
      }
      .home-why p {
        font-size: 0.9375rem;
        color: var(--sc-gray);
        line-height: 1.6;
        margin: 0;
      }

      /* ---------- PROJECTS CTA ---------- */
      .home-projects__cta {
        display: flex;
        justify-content: center;
        margin-top: 3rem;
      }

      /* ---------- STATS ---------- */
      .home-stats {
        padding: 4rem 0;
        background: var(--sc-primary);
        position: relative;
        overflow: hidden;
      }
      .home-stats::before {
        content: "";
        position: absolute;
        top: -50px;
        left: -50px;
        width: 300px;
        height: 300px;
        background: radial-gradient(circle, rgba(196, 154, 85, 0.15) 0%, transparent 70%);
        border-radius: 50%;
      }
      .home-stats::after {
        content: "";
        position: absolute;
        bottom: -50px;
        right: -50px;
        width: 350px;
        height: 350px;
        background: radial-gradient(circle, rgba(196, 154, 85, 0.1) 0%, transparent 70%);
        border-radius: 50%;
      }
      .home-stat {
        text-align: center;
        padding: 1rem;
        position: relative;
        z-index: 1;
      }
      .home-stat__icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 56px;
        height: 56px;
        margin-bottom: 1rem;
        border-radius: 50%;
        background: rgba(196, 154, 85, 0.15);
        color: var(--sc-accent);
        font-size: 1.5rem;
      }
      .home-stat__value {
        font-family: var(--sc-font-heading);
        font-size: clamp(2rem, 4vw, 2.75rem);
        font-weight: 800;
        color: var(--sc-white);
        line-height: 1;
        margin-bottom: 0.5rem;
      }
      .home-stat__label {
        font-size: 0.9375rem;
        color: rgba(255, 255, 255, 0.75);
        font-weight: 500;
      }

      /* ---------- TESTIMONIALS ---------- */
      .home-testimonial {
        position: relative;
        padding: 2rem 1.75rem;
        background: var(--sc-white);
        border: 1px solid var(--sc-border);
        border-radius: var(--sc-radius-lg);
        transition: transform var(--sc-transition),
          box-shadow var(--sc-transition);
        height: 100%;
        display: flex;
        flex-direction: column;
      }
      .home-testimonial:hover {
        transform: translateY(-4px);
        box-shadow: var(--sc-shadow-lg);
      }
      .home-testimonial__quote-icon {
        position: absolute;
        top: 1.5rem;
        right: 1.5rem;
        font-size: 2rem;
        color: var(--sc-accent);
        opacity: 0.18;
      }
      .home-testimonial__stars {
        display: flex;
        gap: 0.25rem;
        margin-bottom: 1rem;
        color: var(--sc-accent);
        font-size: 0.9375rem;
      }
      .home-testimonial__text {
        font-size: 0.9375rem;
        line-height: 1.7;
        color: var(--sc-ink);
        margin: 0 0 1.5rem;
        flex: 1;
        font-style: italic;
      }
      .home-testimonial__author {
        display: flex;
        align-items: center;
        gap: 0.875rem;
        padding-top: 1rem;
        border-top: 1px solid var(--sc-border);
      }
      .home-testimonial__avatar {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 44px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--sc-primary), var(--sc-accent));
        color: var(--sc-white);
        font-family: var(--sc-font-heading);
        font-weight: 700;
        font-size: 1.125rem;
        flex-shrink: 0;
      }
      .home-testimonial__author strong {
        display: block;
        font-size: 0.9375rem;
        color: var(--sc-primary);
        margin-bottom: 0.125rem;
      }
      .home-testimonial__author span {
        display: block;
        font-size: 0.8125rem;
        color: var(--sc-gray);
      }

      /* ---------- CTA ---------- */
      .home-cta {
        padding: 4rem 0 5rem;
        background: var(--sc-light);
      }
      .home-cta__inner {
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
      .home-cta__inner::before {
        content: "";
        position: absolute;
        top: -80px;
        right: -80px;
        width: 300px;
        height: 300px;
        background: radial-gradient(circle, rgba(196, 154, 85, 0.2) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
      }
      .home-cta__content {
        position: relative;
        z-index: 1;
        flex: 1;
        min-width: 280px;
      }
      .home-cta__content h2 {
        color: var(--sc-white);
        font-size: clamp(1.5rem, 3vw, 2rem);
        margin-bottom: 0.75rem;
      }
      .home-cta__content p {
        color: rgba(255, 255, 255, 0.78);
        font-size: 1.0625rem;
        margin: 0;
      }
      .home-cta__actions {
        display: flex;
        align-items: center;
        gap: 1.5rem;
        flex-wrap: wrap;
        position: relative;
        z-index: 1;
      }
      .home-cta__phone {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        color: var(--sc-white);
        text-decoration: none;
        transition: color var(--sc-transition);
      }
      .home-cta__phone:hover { color: var(--sc-accent); }
      .home-cta__phone > svg {
        font-size: 1.75rem;
        color: var(--sc-accent);
      }
      .home-cta__phone span {
        display: block;
        font-size: 0.8125rem;
        color: rgba(255, 255, 255, 0.65);
        text-transform: uppercase;
        letter-spacing: 0.06em;
      }
      .home-cta__phone strong {
        display: block;
        font-family: var(--sc-font-heading);
        font-size: 1.0625rem;
        color: var(--sc-white);
      }
      @media (max-width: 768px) {
        .home-cta { padding: 3rem 0 3.5rem; }
        .home-cta__inner {
          padding: 2rem 1.5rem;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }
        .home-cta__actions {
          width: 100%;
          flex-direction: column;
          align-items: stretch;
        }
        .home-cta__phone { justify-content: flex-start; }
      }
    `}</style>
  );
}

/* ============================================================
   HOME PAGE
   ============================================================ */
export default function Home() {
  return (
    <>
      <HomeStyles />

      <main className="home">
        {/* ============ 1. HERO ============ */}
        <section className="home-hero">
          <div className="sc-container">
            <div className="home-hero__grid">
              <motion.div
                className="home-hero__content"
                variants={stagger}
                initial="hidden"
                animate="visible"
              >
                <motion.span variants={fadeUp} className="sc-eyebrow">
                  <FaHardHat style={{ marginRight: "0.5rem" }} />
                  Building Trust Since 2000
                </motion.span>

                <motion.h1 variants={fadeUp}>
                  Building Dreams With <span>Quality</span> & Craftsmanship
                </motion.h1>

                <motion.p variants={fadeUp} className="home-hero__lead">
                  From residential homes to commercial landmarks — Sandeep
                  Construction delivers quality, precision, and trust in every
                  project.
                </motion.p>

                <motion.div variants={fadeUp} className="home-hero__actions">
                  <Button
                    to="/contact"
                    variant="primary"
                    size="lg"
                    iconRight={<FaArrowRight />}
                  >
                    Get a Free Quote
                  </Button>
                  <Button to="/projects" variant="outline" size="lg">
                    View Our Work
                  </Button>
                </motion.div>

                <motion.div variants={fadeUp} className="home-hero__trust">
                  <div className="home-hero__trust-item">
                    <FaCheckCircle /> <span>25+ Years Experience</span>
                  </div>
                  <div className="home-hero__trust-item">
                    <FaCheckCircle /> <span>500+ Projects Done</span>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                className="home-hero__image"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                <img
                  src="https://picsum.photos/seed/sc-hero/800/900"
                  alt="Sandeep Construction site"
                />
                <div className="home-hero__badge">
                  <FaAward />
                  <div>
                    <strong>25+</strong>
                    <span>Years of Excellence</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ============ 2. ABOUT INTRODUCTION ============ */}
        <section className="sc-section">
          <div className="sc-container">
            <div className="home-about">
              <motion.div
                className="home-about__image"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <img
                  src="https://picsum.photos/seed/sc-about/800/600"
                  alt="About Sandeep Construction"
                />
                <div className="home-about__image-stat">
                  <strong>500+</strong>
                  <span>Projects Delivered</span>
                </div>
              </motion.div>

              <motion.div
                className="home-about__content"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <SectionTitle
                  eyebrow="About Us"
                  title="Crafting Spaces That Stand The Test Of Time"
                  align="left"
                />

                <p>
                  Since 2000, Sandeep Construction has been transforming
                  visions into reality. We specialize in residential and
                  commercial construction, delivering projects that combine
                  architectural beauty with structural integrity.
                </p>

                <p className="sc-text-muted">
                  Our team of skilled engineers, architects, and craftsmen works
                  tirelessly to ensure every project exceeds expectations — on
                  time, on budget, with uncompromising quality.
                </p>

                <ul className="home-about__features">
                  <li>
                    <FaCheckCircle /> Custom Design & Planning
                  </li>
                  <li>
                    <FaCheckCircle /> Premium Quality Materials
                  </li>
                  <li>
                    <FaCheckCircle /> Skilled & Certified Team
                  </li>
                  <li>
                    <FaCheckCircle /> Transparent Pricing
                  </li>
                </ul>

                <Button
                  to="/about"
                  variant="secondary"
                  iconRight={<FaArrowRight />}
                >
                  Learn More About Us
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ============ 3. SERVICES OVERVIEW ============ */}
        <section className="sc-section sc-section--light">
          <div className="sc-container">
            <SectionTitle
              eyebrow="Our Services"
              title="Comprehensive Construction Solutions"
              subtitle="From concept to completion, we offer end-to-end services tailored to your needs."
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

            <div className="home-services__cta">
              <Button
                to="/services"
                variant="outline"
                iconRight={<FaArrowRight />}
              >
                View All Services
              </Button>
            </div>
          </div>
        </section>

        {/* ============ 4. WHY CHOOSE US ============ */}
        <section className="sc-section">
          <div className="sc-container">
            <SectionTitle
              eyebrow="Why Choose Us"
              title="Your Trusted Construction Partner"
              subtitle="We don't just build structures — we build lasting relationships."
            />

            <motion.div
              className="sc-grid sc-grid--4"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {whyUs.map((item) => (
                <motion.div
                  key={item.title}
                  className="home-why"
                  variants={fadeUp}
                >
                  <div className="home-why__icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ============ 5. FEATURED PROJECTS ============ */}
        <section className="sc-section sc-section--light">
          <div className="sc-container">
            <SectionTitle
              eyebrow="Our Work"
              title="Featured Projects"
              subtitle="A selection of recent projects that showcase our craftsmanship."
            />

            <motion.div
              className="sc-grid sc-grid--3"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {projects.map((p) => (
                <motion.div key={p.slug} variants={fadeUp}>
                  <ProjectCard {...p} />
                </motion.div>
              ))}
            </motion.div>

            <div className="home-projects__cta">
              <Button
                to="/projects"
                variant="secondary"
                iconRight={<FaArrowRight />}
              >
                View All Projects
              </Button>
            </div>
          </div>
        </section>

        {/* ============ 6. COMPANY STATISTICS ============ */}
        <section className="home-stats">
          <div className="sc-container">
            <motion.div
              className="sc-grid sc-grid--4"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {stats.map((s) => (
                <motion.div
                  key={s.label}
                  className="home-stat"
                  variants={fadeUp}
                >
                  <div className="home-stat__icon">{s.icon}</div>
                  <div className="home-stat__value">{s.value}</div>
                  <div className="home-stat__label">{s.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ============ 7. TESTIMONIALS ============ */}
        <section className="sc-section">
          <div className="sc-container">
            <SectionTitle
              eyebrow="Testimonials"
              title="What Our Clients Say"
              subtitle="Real stories from people we've had the privilege to serve."
            />

            <motion.div
              className="sc-grid sc-grid--3"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {testimonials.map((t) => (
                <motion.div
                  key={t.name}
                  className="home-testimonial"
                  variants={fadeUp}
                >
                  <FaQuoteLeft className="home-testimonial__quote-icon" />

                  <div className="home-testimonial__stars">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>

                  <p className="home-testimonial__text">"{t.quote}"</p>

                  <div className="home-testimonial__author">
                    <div className="home-testimonial__avatar">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <strong>{t.name}</strong>
                      <span>{t.role}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ============ 8. CTA SECTION ============ */}
        <section className="home-cta">
          <div className="sc-container">
            <motion.div
              className="home-cta__inner"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="home-cta__content">
                <h2>Ready To Start Your Construction Project?</h2>
                <p>
                  Get a free consultation and quote from our expert team today.
                </p>
              </div>

              <div className="home-cta__actions">
                <Button
                  to="/contact"
                  variant="primary"
                  size="lg"
                  iconRight={<FaArrowRight />}
                >
                  Get a Free Quote
                </Button>

                <a href="tel:+910000000000" className="home-cta__phone">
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