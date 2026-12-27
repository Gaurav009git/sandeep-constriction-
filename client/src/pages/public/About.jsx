import { motion } from "framer-motion";
import {
  FaHardHat,
  FaCheckCircle,
  FaAward,
  FaUsers,
  FaBullseye,
  FaEye,
  FaShieldAlt,
  FaHeart,
  FaArrowRight,
  FaClipboardList,
  FaDraftingCompass,
  FaTools,
  FaKey,
  FaLightbulb,
  FaBuilding,
  FaStar,
} from "react-icons/fa";

import Button from "../../components/common/Button.jsx";
import SectionTitle from "../../components/common/SectionTitle.jsx";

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
const introStats = [
  { icon: <FaBuilding />, value: "500+", label: "Projects Completed" },
  { icon: <FaUsers />, value: "450+", label: "Happy Clients" },
  { icon: <FaAward />, value: "25+", label: "Years Experience" },
  { icon: <FaHardHat />, value: "80+", label: "Team Members" },
];

const values = [
  {
    icon: <FaAward />,
    title: "Quality First",
    description:
      "We never compromise on quality. Every project is built to the highest standards with premium materials and expert craftsmanship.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Integrity",
    description:
      "Transparent pricing, honest communication, and fair dealing are at the core of every client relationship we build.",
  },
  {
    icon: <FaLightbulb />,
    title: "Innovation",
    description:
      "We embrace modern construction techniques and design thinking to deliver forward-thinking solutions.",
  },
  {
    icon: <FaHeart />,
    title: "Customer Focus",
    description:
      "Your vision is our priority. We listen, advise, and deliver — always with your best interest at heart.",
  },
  {
    icon: <FaUsers />,
    title: "Teamwork",
    description:
      "Our success depends on collaboration — between our team, our partners, and every client we serve.",
  },
  {
    icon: <FaHardHat />,
    title: "Safety",
    description:
      "A safe worksite is a productive worksite. We maintain strict safety standards on every project, every day.",
  },
];

const approach = [
  {
    number: "01",
    icon: <FaClipboardList />,
    title: "Consultation & Planning",
    description:
      "We begin by understanding your vision, budget, and timeline. Our team conducts site surveys and preliminary studies to plan a solid foundation.",
  },
  {
    number: "02",
    icon: <FaDraftingCompass />,
    title: "Design & Engineering",
    description:
      "Our architects and engineers translate your ideas into detailed drawings, structural plans, and material specifications.",
  },
  {
    number: "03",
    icon: <FaTools />,
    title: "Construction & Build",
    description:
      "With approved plans in hand, our skilled teams execute the build with precision, following strict quality and safety protocols.",
  },
  {
    number: "04",
    icon: <FaKey />,
    title: "Handover & Support",
    description:
      "We hand over the completed project with full documentation and provide ongoing support — long after the keys change hands.",
  },
];

/* ============================================================
   EMBEDDED STYLES
   ============================================================ */
function AboutStyles() {
  return (
    <style>{`
      /* ---------- PAGE BANNER ---------- */
      .about-banner {
        background: linear-gradient(135deg, var(--sc-primary) 0%, var(--sc-primary-dark) 100%);
        color: var(--sc-white);
        padding: 4.5rem 0;
        position: relative;
        overflow: hidden;
        text-align: center;
      }
      .about-banner::before {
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
      .about-banner::after {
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
      .about-banner__content {
        position: relative;
        z-index: 1;
        max-width: 720px;
        margin: 0 auto;
      }
      .about-banner h1 {
        color: var(--sc-white);
        font-size: clamp(2rem, 5vw, 3rem);
        margin-bottom: 1rem;
      }
      .about-banner p {
        color: rgba(255, 255, 255, 0.78);
        font-size: 1.0625rem;
        line-height: 1.7;
        margin: 0 auto;
        max-width: 600px;
      }
      @media (max-width: 575px) {
        .about-banner { padding: 3rem 0; }
      }

      /* ---------- COMPANY INTRO ---------- */
      .about-intro {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 4rem;
        align-items: center;
      }
      .about-intro__image {
        position: relative;
        border-radius: var(--sc-radius-lg);
        overflow: visible;
      }
      .about-intro__image img {
        width: 100%;
        border-radius: var(--sc-radius-lg);
        box-shadow: var(--sc-shadow-lg);
        aspect-ratio: 4 / 5;
        object-fit: cover;
      }
      .about-intro__badge {
        position: absolute;
        bottom: 20px;
        left: 20px;
        display: flex;
        align-items: center;
        gap: 0.875rem;
        padding: 1.25rem 1.5rem;
        background: var(--sc-primary);
        border-radius: var(--sc-radius);
        box-shadow: var(--sc-shadow-lg);
        border: 3px solid var(--sc-accent);
        color: var(--sc-white);
      }
      .about-intro__badge > svg {
        font-size: 2rem;
        color: var(--sc-accent);
        flex-shrink: 0;
      }
      .about-intro__badge strong {
        display: block;
        font-family: var(--sc-font-heading);
        font-size: 1.5rem;
        color: var(--sc-white);
        line-height: 1;
      }
      .about-intro__badge span {
        display: block;
        font-size: 0.8125rem;
        color: rgba(255, 255, 255, 0.85);
        margin-top: 0.25rem;
      }
      .about-intro__content p {
        font-size: 1rem;
        line-height: 1.75;
      }
      .about-intro__features {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.75rem 1.5rem;
        margin: 1.5rem 0 2rem;
      }
      .about-intro__features li {
        display: flex;
        align-items: center;
        gap: 0.625rem;
        font-size: 0.9375rem;
        font-weight: 500;
        color: var(--sc-ink);
      }
      .about-intro__features svg {
        color: var(--sc-accent);
        flex-shrink: 0;
      }
      .about-intro__stats {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 1rem;
        padding-top: 2rem;
        margin-top: 2rem;
        border-top: 1px solid var(--sc-border);
      }
      .about-intro__stat {
        text-align: center;
      }
      .about-intro__stat-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        margin-bottom: 0.5rem;
        border-radius: 50%;
        background: var(--sc-light);
        color: var(--sc-accent);
        font-size: 1rem;
      }
      .about-intro__stat-value {
        font-family: var(--sc-font-heading);
        font-size: 1.5rem;
        font-weight: 800;
        color: var(--sc-primary);
        line-height: 1;
        margin-bottom: 0.25rem;
      }
      .about-intro__stat-label {
        font-size: 0.75rem;
        color: var(--sc-gray);
        font-weight: 500;
      }
      @media (max-width: 992px) {
        .about-intro { grid-template-columns: 1fr; gap: 3rem; }
        .about-intro__image { max-width: 500px; margin: 0 auto; }
      }
      @media (max-width: 575px) {
        .about-intro__features { grid-template-columns: 1fr; }
        .about-intro__stats { grid-template-columns: repeat(2, 1fr); gap: 1.25rem; }
        .about-intro__badge { padding: 1rem 1.25rem; left: 12px; bottom: 12px; }
        .about-intro__badge > svg { font-size: 1.5rem; }
        .about-intro__badge strong { font-size: 1.25rem; }
      }

      /* ---------- MISSION & VISION ---------- */
      .about-mv {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 2rem;
      }
      .about-mv__card {
        position: relative;
        padding: 2.5rem 2rem;
        background: var(--sc-white);
        border: 1px solid var(--sc-border);
        border-radius: var(--sc-radius-lg);
        overflow: hidden;
        transition: transform var(--sc-transition), box-shadow var(--sc-transition);
      }
      .about-mv__card::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 4px;
        background: linear-gradient(90deg, var(--sc-accent), var(--sc-accent-dark));
      }
      .about-mv__card:hover {
        transform: translateY(-6px);
        box-shadow: var(--sc-shadow-lg);
      }
      .about-mv__icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 72px;
        height: 72px;
        margin-bottom: 1.5rem;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--sc-primary), var(--sc-primary-light));
        color: var(--sc-accent);
        font-size: 2rem;
      }
      .about-mv__card h3 {
        font-size: 1.375rem;
        margin-bottom: 1rem;
        color: var(--sc-primary);
      }
      .about-mv__card p {
        font-size: 0.9375rem;
        line-height: 1.75;
        color: var(--sc-gray);
        margin: 0 0 0.75rem;
      }
      .about-mv__card p:last-child { margin-bottom: 0; }
      @media (max-width: 768px) {
        .about-mv { grid-template-columns: 1fr; }
      }

      /* ---------- VALUES ---------- */
      .about-value {
        padding: 2rem 1.75rem;
        background: var(--sc-white);
        border: 1px solid var(--sc-border);
        border-radius: var(--sc-radius-lg);
        text-align: center;
        height: 100%;
        transition: transform var(--sc-transition),
          box-shadow var(--sc-transition),
          border-color var(--sc-transition);
      }
      .about-value:hover {
        transform: translateY(-6px);
        box-shadow: var(--sc-shadow-lg);
        border-color: var(--sc-accent);
      }
      .about-value__icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 64px;
        height: 64px;
        margin-bottom: 1.25rem;
        border-radius: 50%;
        background: var(--sc-light);
        color: var(--sc-accent);
        font-size: 1.5rem;
        transition: background var(--sc-transition),
          color var(--sc-transition),
          transform var(--sc-transition);
      }
      .about-value:hover .about-value__icon {
        background: var(--sc-accent);
        color: var(--sc-white);
        transform: rotate(360deg);
      }
      .about-value h3 {
        font-size: 1.0625rem;
        margin-bottom: 0.75rem;
        color: var(--sc-primary);
      }
      .about-value p {
        font-size: 0.9375rem;
        line-height: 1.6;
        color: var(--sc-gray);
        margin: 0;
      }

      /* ---------- APPROACH ---------- */
      .about-approach {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 1.5rem;
      }
      .about-approach__step {
        position: relative;
        padding: 2rem 1.5rem;
        background: var(--sc-white);
        border: 1px solid var(--sc-border);
        border-radius: var(--sc-radius-lg);
        transition: transform var(--sc-transition),
          box-shadow var(--sc-transition),
          border-color var(--sc-transition);
        height: 100%;
      }
      .about-approach__step:hover {
        transform: translateY(-6px);
        box-shadow: var(--sc-shadow-lg);
        border-color: var(--sc-accent);
      }
      .about-approach__number {
        position: absolute;
        top: 1.25rem;
        right: 1.25rem;
        font-family: var(--sc-font-heading);
        font-size: 2.5rem;
        font-weight: 800;
        color: var(--sc-light);
        line-height: 1;
        transition: color var(--sc-transition);
      }
      .about-approach__step:hover .about-approach__number {
        color: var(--sc-accent);
        opacity: 0.35;
      }
      .about-approach__icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 56px;
        height: 56px;
        margin-bottom: 1.25rem;
        border-radius: var(--sc-radius);
        background: linear-gradient(135deg, var(--sc-primary), var(--sc-primary-light));
        color: var(--sc-accent);
        font-size: 1.375rem;
      }
      .about-approach__step h3 {
        font-size: 1.0625rem;
        margin-bottom: 0.75rem;
        color: var(--sc-primary);
      }
      .about-approach__step p {
        font-size: 0.9375rem;
        line-height: 1.6;
        color: var(--sc-gray);
        margin: 0;
      }
      @media (max-width: 992px) {
        .about-approach { grid-template-columns: repeat(2, 1fr); }
      }
      @media (max-width: 575px) {
        .about-approach { grid-template-columns: 1fr; }
      }

      /* ---------- CTA ---------- */
      .about-cta {
        background: linear-gradient(135deg, var(--sc-primary) 0%, var(--sc-primary-dark) 100%);
        border-radius: var(--sc-radius-lg);
        padding: 3rem 2.5rem;
        position: relative;
        overflow: hidden;
        text-align: center;
      }
      .about-cta::before {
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
      .about-cta::after {
        content: "";
        position: absolute;
        bottom: -60px;
        left: -60px;
        width: 250px;
        height: 250px;
        background: radial-gradient(circle, rgba(196, 154, 85, 0.15) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
      }
      .about-cta__content {
        position: relative;
        z-index: 1;
        max-width: 640px;
        margin: 0 auto;
      }
      .about-cta h2 {
        color: var(--sc-white);
        font-size: clamp(1.5rem, 3vw, 2rem);
        margin-bottom: 0.75rem;
      }
      .about-cta p {
        color: rgba(255, 255, 255, 0.78);
        font-size: 1.0625rem;
        margin-bottom: 2rem;
      }
      .about-cta__actions {
        display: flex;
        justify-content: center;
        gap: 1rem;
        flex-wrap: wrap;
      }
      @media (max-width: 575px) {
        .about-cta { padding: 2.5rem 1.5rem; }
        .about-cta__actions { flex-direction: column; }
        .about-cta__actions .sc-btn { width: 100%; }
      }
    `}</style>
  );
}

/* ============================================================
   ABOUT PAGE
   ============================================================ */
export default function About() {
  return (
    <>
      <AboutStyles />

      <main className="about">
        {/* ============ 1. PAGE BANNER ============ */}
        <section className="about-banner">
          <div className="sc-container">
            <motion.div
              className="about-banner__content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="sc-eyebrow">Who We Are</span>
              <h1>Building Trust Since 2000</h1>
              <p>
                A quarter century of craftsmanship, innovation, and
                relationships that stand the test of time.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ============ 2. COMPANY INTRODUCTION ============ */}
        <section className="sc-section">
          <div className="sc-container">
            <div className="about-intro">
              <motion.div
                className="about-intro__image"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <img
                  src="https://picsum.photos/seed/sc-about-intro/800/1000"
                  alt="Sandeep Construction team at work"
                />
                <div className="about-intro__badge">
                  <FaStar />
                  <div>
                    <strong>25+</strong>
                    <span>Years of Excellence</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="about-intro__content"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <SectionTitle
                  eyebrow="Our Story"
                  title="From Humble Beginnings To A Trusted Name"
                  align="left"
                />

                <p>
                  Sandeep Construction began in 2000 with a simple promise: to
                  build spaces that families and businesses could be proud of.
                  What started as a small team of dedicated craftsmen has grown
                  into one of the region's most trusted construction firms.
                </p>

                <p className="sc-text-muted">
                  Over the years, we've completed 500+ projects across
                  residential and commercial sectors — each one a testament to
                  our commitment to quality, transparency, and lasting
                  relationships. Our clients return because we deliver what we
                  promise: excellence, on time, every time.
                </p>

                <ul className="about-intro__features">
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
                  <li>
                    <FaCheckCircle /> On-Time Delivery
                  </li>
                  <li>
                    <FaCheckCircle /> Lifetime Support
                  </li>
                </ul>

                <Button
                  to="/contact"
                  variant="primary"
                  iconRight={<FaArrowRight />}
                >
                  Work With Us
                </Button>

                <div className="about-intro__stats">
                  {introStats.map((s) => (
                    <div key={s.label} className="about-intro__stat">
                      <div className="about-intro__stat-icon">{s.icon}</div>
                      <div className="about-intro__stat-value">{s.value}</div>
                      <div className="about-intro__stat-label">{s.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ============ 3. MISSION & VISION ============ */}
        <section className="sc-section sc-section--light">
          <div className="sc-container">
            <SectionTitle
              eyebrow="Our Purpose"
              title="Mission & Vision"
              subtitle="The principles that drive every project we deliver."
            />

            <motion.div
              className="about-mv"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div className="about-mv__card" variants={fadeUp}>
                <div className="about-mv__icon">
                  <FaBullseye />
                </div>
                <h3>Our Mission</h3>
                <p>
                  To deliver construction projects that exceed expectations —
                  combining architectural beauty, structural integrity, and
                  uncompromising quality, while maintaining transparent
                  relationships with every client.
                </p>
                <p>
                  We exist to transform visions into reality through skilled
                  craftsmanship, thoughtful engineering, and unwavering
                  commitment to excellence.
                </p>
              </motion.div>

              <motion.div className="about-mv__card" variants={fadeUp}>
                <div className="about-mv__icon">
                  <FaEye />
                </div>
                <h3>Our Vision</h3>
                <p>
                  To be the region's most trusted construction partner — the
                  company families and businesses turn to when they need
                  quality, reliability, and results they can count on.
                </p>
                <p>
                  We envision a future where every space we build contributes
                  positively to the communities we serve, creating lasting
                  value for generations to come.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ============ 4. OUR VALUES ============ */}
        <section className="sc-section">
          <div className="sc-container">
            <SectionTitle
              eyebrow="What We Stand For"
              title="Our Core Values"
              subtitle="The principles that guide every decision, every project, and every relationship."
            />

            <motion.div
              className="sc-grid sc-grid--3"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {values.map((v) => (
                <motion.div
                  key={v.title}
                  className="about-value"
                  variants={fadeUp}
                >
                  <div className="about-value__icon">{v.icon}</div>
                  <h3>{v.title}</h3>
                  <p>{v.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ============ 5. OUR APPROACH ============ */}
        <section className="sc-section sc-section--light">
          <div className="sc-container">
            <SectionTitle
              eyebrow="How We Work"
              title="Our Approach"
              subtitle="A proven four-step process that turns your vision into reality."
            />

            <motion.div
              className="about-approach"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {approach.map((step) => (
                <motion.div
                  key={step.number}
                  className="about-approach__step"
                  variants={fadeUp}
                >
                  <span className="about-approach__number">{step.number}</span>
                  <div className="about-approach__icon">{step.icon}</div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ============ 6. CTA ============ */}
        <section className="sc-section">
          <div className="sc-container">
            <motion.div
              className="about-cta"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="about-cta__content">
                <h2>Let's Build Something Great Together</h2>
                <p>
                  Whether it's a dream home, a commercial complex, or a
                  renovation — we're here to help. Get in touch for a free
                  consultation.
                </p>
                <div className="about-cta__actions">
                  <Button
                    to="/contact"
                    variant="primary"
                    size="lg"
                    iconRight={<FaArrowRight />}
                  >
                    Get a Free Quote
                  </Button>
                  <Button to="/projects" variant="outline" size="lg">
                    View Our Projects
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}