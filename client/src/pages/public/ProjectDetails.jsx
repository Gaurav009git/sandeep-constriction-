import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowLeft,
  FaMapMarkerAlt,
  FaTag,
  FaCalendarAlt,
  FaCheckCircle,
  FaArrowRight,
  FaPhoneAlt,
  FaHome,
} from "react-icons/fa";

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

/* ---------- Full project data (matches Projects.jsx slugs) ---------- */
const projectsData = [
  {
    slug: "modern-villa-mumbai",
    title: "Modern Villa",
    category: "Residential",
    location: "Mumbai, Maharashtra",
    year: "2024",
    duration: "14 months",
    client: "Private Homeowner",
    image: "https://picsum.photos/seed/sc-villa/800/600",
    description:
      "A stunning 4-bedroom villa that blends contemporary architecture with warm, functional living spaces. Every detail — from the double-height living room to the landscaped courtyard — was crafted to elevate daily life.",
    longDescription:
      "This project began with a family's dream to build a home that felt both luxurious and personal. Our architects worked closely with the client to design a space that balances open, airy volumes with intimate nooks for quiet moments. The result is a villa that stands as a testament to thoughtful design and premium craftsmanship.",
    highlights: [
      "4,500 sq. ft. of living space across two floors",
      "Double-height living room with floor-to-ceiling glazing",
      "Landscaped courtyard and covered outdoor dining",
      "Premium Italian marble and hardwood flooring",
      "Smart home automation system",
      "Rooftop terrace with panoramic city views",
    ],
    gallery: [
      "https://picsum.photos/seed/sc-villa-g1/600/400",
      "https://picsum.photos/seed/sc-villa-g2/600/400",
      "https://picsum.photos/seed/sc-villa-g3/600/400",
      "https://picsum.photos/seed/sc-villa-g4/600/400",
      "https://picsum.photos/seed/sc-villa-g5/600/400",
      "https://picsum.photos/seed/sc-villa-g6/600/400",
    ],
  },
  {
    slug: "corporate-office-complex",
    title: "Corporate Office Complex",
    category: "Commercial",
    location: "Pune, Maharashtra",
    year: "2023",
    duration: "22 months",
    client: "TechNova Solutions",
    image: "https://picsum.photos/seed/sc-office/800/600",
    description:
      "A 6-story corporate office complex designed for a fast-growing IT company. Modern workspaces, collaborative zones, and efficient infrastructure — all built to support a team of 800+.",
    longDescription:
      "The client needed a building that could grow with them. We designed a flexible floor plan with modular workspace configurations, integrated smart building systems, and ample parking. The facade combines glass curtain walls with warm stone cladding for a distinctive, professional look.",
    highlights: [
      "6 floors, 60,000 sq. ft. total built-up area",
      "Open-plan workspaces and 40+ private cabins",
      "Multiple conference and collaboration rooms",
      "Centralized HVAC and smart lighting",
      "Underground parking for 150+ vehicles",
      "Green building certification compliant",
    ],
    gallery: [
      "https://picsum.photos/seed/sc-office-g1/600/400",
      "https://picsum.photos/seed/sc-office-g2/600/400",
      "https://picsum.photos/seed/sc-office-g3/600/400",
      "https://picsum.photos/seed/sc-office-g4/600/400",
      "https://picsum.photos/seed/sc-office-g5/600/400",
      "https://picsum.photos/seed/sc-office-g6/600/400",
    ],
  },
  {
    slug: "luxury-apartment-bangalore",
    title: "Luxury Apartment",
    category: "Interior",
    location: "Bangalore, Karnataka",
    year: "2024",
    duration: "8 months",
    client: "Mr. & Mrs. Kapoor",
    image: "https://picsum.photos/seed/sc-apt/800/600",
    description:
      "A complete interior transformation of a 3-bedroom luxury apartment. Warm woods, soft neutrals, and curated lighting create a space that feels both elegant and comfortable.",
    longDescription:
      "The brief was simple: make it feel like a home, not a showroom. Our design team focused on livability — cozy textures, functional storage, and layered lighting that adapts to every moment of the day. The result is a space that feels unmistakably personal.",
    highlights: [
      "3-bedroom apartment, 2,200 sq. ft.",
      "Custom modular kitchen with quartz countertops",
      "Master suite with walk-in closet and spa-style bathroom",
      "Curated art and lighting throughout",
      "Custom woodwork and built-in storage",
      "Complete home automation integration",
    ],
    gallery: [
      "https://picsum.photos/seed/sc-apt-g1/600/400",
      "https://picsum.photos/seed/sc-apt-g2/600/400",
      "https://picsum.photos/seed/sc-apt-g3/600/400",
      "https://picsum.photos/seed/sc-apt-g4/600/400",
      "https://picsum.photos/seed/sc-apt-g5/600/400",
      "https://picsum.photos/seed/sc-apt-g6/600/400",
    ],
  },
  {
    slug: "heritage-home-renovation",
    title: "Heritage Home Renovation",
    category: "Renovation",
    location: "Jaipur, Rajasthan",
    year: "2023",
    duration: "10 months",
    client: "Sharma Family",
    image: "https://picsum.photos/seed/sc-renovation/800/600",
    description:
      "A careful restoration of a 90-year-old heritage home, preserving its original character while adding modern comfort and safety.",
    longDescription:
      "Renovating a heritage home requires respect. We preserved original architectural elements — arched windows, intricate stonework, carved wooden doors — while upgrading the structure, electrical systems, and plumbing to modern standards. The result is a home that honors its past and embraces its future.",
    highlights: [
      "Original arched windows and stonework preserved",
      "Complete structural reinforcement",
      "Modern electrical and plumbing retrofits",
      "Traditional lime plaster restoration",
      "Underfloor heating in living areas",
      "Courtyard and garden restoration",
    ],
    gallery: [
      "https://picsum.photos/seed/sc-renovation-g1/600/400",
      "https://picsum.photos/seed/sc-renovation-g2/600/400",
      "https://picsum.photos/seed/sc-renovation-g3/600/400",
      "https://picsum.photos/seed/sc-renovation-g4/600/400",
      "https://picsum.photos/seed/sc-renovation-g5/600/400",
      "https://picsum.photos/seed/sc-renovation-g6/600/400",
    ],
  },
  {
    slug: "shopping-mall-hyderabad",
    title: "City Center Mall",
    category: "Commercial",
    location: "Hyderabad, Telangana",
    year: "2022",
    duration: "30 months",
    client: "Urban Retail Group",
    image: "https://picsum.photos/seed/sc-mall/800/600",
    description:
      "A modern shopping mall with 80+ retail units, a food court, and a multiplex cinema — designed for a seamless visitor experience.",
    longDescription:
      "Large-scale commercial construction at its best. Every element — from the signature glass atrium to the multi-level parking — was engineered for efficiency, safety, and visitor delight. The mall opened on schedule and has become a landmark destination.",
    highlights: [
      "80+ retail units across 3 levels",
      "Food court with 25+ vendors",
      "6-screen multiplex cinema",
      "Signature glass atrium and open plaza",
      "Multi-level parking for 500+ vehicles",
      "Fire safety and evacuation systems",
    ],
    gallery: [
      "https://picsum.photos/seed/sc-mall-g1/600/400",
      "https://picsum.photos/seed/sc-mall-g2/600/400",
      "https://picsum.photos/seed/sc-mall-g3/600/400",
      "https://picsum.photos/seed/sc-mall-g4/600/400",
      "https://picsum.photos/seed/sc-mall-g5/600/400",
      "https://picsum.photos/seed/sc-mall-g6/600/400",
    ],
  },
  {
    slug: "family-duplex-delhi",
    title: "Family Duplex",
    category: "Residential",
    location: "New Delhi, Delhi",
    year: "2023",
    duration: "12 months",
    client: "Gupta Family",
    image: "https://picsum.photos/seed/sc-duplex/800/600",
    description:
      "A compact, efficient duplex that maximizes every square foot — perfect for a growing family in the heart of the city.",
    longDescription:
      "Space was tight; livability was not. We designed a two-floor duplex with clever use of light, storage, and shared spaces. Every room feels generous despite the modest footprint — proof that good design beats square footage every time.",
    highlights: [
      "Duplex layout across 2 floors, 2,800 sq. ft.",
      "4 bedrooms with modular wardrobes",
      "Open kitchen and dining with courtyard views",
      "Dedicated home office space",
      "Terrace garden and meditation nook",
      "Rainwater harvesting and solar panels",
    ],
    gallery: [
      "https://picsum.photos/seed/sc-duplex-g1/600/400",
      "https://picsum.photos/seed/sc-duplex-g2/600/400",
      "https://picsum.photos/seed/sc-duplex-g3/600/400",
      "https://picsum.photos/seed/sc-duplex-g4/600/400",
      "https://picsum.photos/seed/sc-duplex-g5/600/400",
      "https://picsum.photos/seed/sc-duplex-g6/600/400",
    ],
  },
  {
    slug: "boutique-hotel-goa",
    title: "Boutique Hotel Interior",
    category: "Interior",
    location: "Goa",
    year: "2024",
    duration: "11 months",
    client: "Sunset Hospitality",
    image: "https://picsum.photos/seed/sc-hotel/800/600",
    description:
      "A boutique hotel with 20 rooms designed to reflect Goa's coastal charm — breezy, warm, and effortlessly luxurious.",
    longDescription:
      "The design intent was to celebrate Goa — its light, its colors, its relaxed rhythm. Each room feels like a private retreat, with natural materials, soft lighting, and views that open to greenery or sea. The common areas encourage lingering and conversation.",
    highlights: [
      "20 rooms across 2 buildings",
      "Locally-sourced materials throughout",
      "Outdoor shower in select suites",
      "Open-air lobby and lounge",
      "Infinity pool and sun deck",
      "Coastal-themed custom art installations",
    ],
    gallery: [
      "https://picsum.photos/seed/sc-hotel-g1/600/400",
      "https://picsum.photos/seed/sc-hotel-g2/600/400",
      "https://picsum.photos/seed/sc-hotel-g3/600/400",
      "https://picsum.photos/seed/sc-hotel-g4/600/400",
      "https://picsum.photos/seed/sc-hotel-g5/600/400",
      "https://picsum.photos/seed/sc-hotel-g6/600/400",
    ],
  },
  {
    slug: "warehouse-renovation-chennai",
    title: "Warehouse Renovation",
    category: "Renovation",
    location: "Chennai, Tamil Nadu",
    year: "2023",
    duration: "7 months",
    client: "Eastern Logistics",
    image: "https://picsum.photos/seed/sc-warehouse/800/600",
    description:
      "A complete overhaul of an aging warehouse into a modern logistics hub — safer, more efficient, and ready for the next decade.",
    longDescription:
      "Industrial renovation is as much about compliance as craftsmanship. We upgraded the structural frame, rewired electrical systems, resurfaced the floor, and improved ventilation — all while keeping the warehouse operational for the client's ongoing needs.",
    highlights: [
      "25,000 sq. ft. renovated space",
      "Structural reinforcement of roof and walls",
      "Full electrical and fire system upgrade",
      "Industrial epoxy flooring",
      "HVAC and ventilation overhaul",
      "Modern loading dock with 4 bays",
    ],
    gallery: [
      "https://picsum.photos/seed/sc-warehouse-g1/600/400",
      "https://picsum.photos/seed/sc-warehouse-g2/600/400",
      "https://picsum.photos/seed/sc-warehouse-g3/600/400",
      "https://picsum.photos/seed/sc-warehouse-g4/600/400",
      "https://picsum.photos/seed/sc-warehouse-g5/600/400",
      "https://picsum.photos/seed/sc-warehouse-g6/600/400",
    ],
  },
  {
    slug: "tech-park-office-bangalore",
    title: "Tech Park Office",
    category: "Commercial",
    location: "Bangalore, Karnataka",
    year: "2024",
    duration: "18 months",
    client: "Innovate Labs",
    image: "https://picsum.photos/seed/sc-techpark/800/600",
    description:
      "A collaborative workspace inside a tech park, designed to inspire creativity and support a flexible, hybrid workforce.",
    longDescription:
      "Modern offices are more than desks and meeting rooms. We designed this space around collaboration — open lounges, focus pods, and fluid breakout areas that let teams move naturally between deep work and connection.",
    highlights: [
      "18,000 sq. ft. across 2 floors",
      "Flexible hot-desking and assigned desks",
      "10+ collaboration and breakout zones",
      "Acoustic-treated focus rooms",
      "Expanded café and terrace space",
      "High-speed structured cabling",
    ],
    gallery: [
      "https://picsum.photos/seed/sc-techpark-g1/600/400",
      "https://picsum.photos/seed/sc-techpark-g2/600/400",
      "https://picsum.photos/seed/sc-techpark-g3/600/400",
      "https://picsum.photos/seed/sc-techpark-g4/600/400",
      "https://picsum.photos/seed/sc-techpark-g5/600/400",
      "https://picsum.photos/seed/sc-techpark-g6/600/400",
    ],
  },
];

/* ============================================================
   EMBEDDED STYLES
   ============================================================ */
function DetailsStyles() {
  return (
    <style>{`
      /* ---------- BANNER ---------- */
      .pd-banner {
        position: relative;
        min-height: 480px;
        display: flex;
        align-items: flex-end;
        overflow: hidden;
        color: var(--sc-white);
      }
      .pd-banner__bg {
        position: absolute;
        inset: 0;
        z-index: 0;
      }
      .pd-banner__bg img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .pd-banner__bg::after {
        content: "";
        position: absolute;
        inset: 0;
        background: linear-gradient(
          180deg,
          rgba(23, 35, 44, 0.25) 0%,
          rgba(23, 35, 44, 0.75) 60%,
          rgba(23, 35, 44, 0.92) 100%
        );
      }
      .pd-banner__content {
        position: relative;
        z-index: 1;
        width: 100%;
        padding: 3rem 0 2.5rem;
      }
      .pd-banner__back {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        margin-bottom: 1.5rem;
        padding: 0.5rem 1rem;
        background: rgba(255, 255, 255, 0.15);
        border-radius: var(--sc-radius-pill);
        color: var(--sc-white);
        font-size: 0.875rem;
        font-weight: 500;
        text-decoration: none;
        backdrop-filter: blur(8px);
        transition: background var(--sc-transition), transform var(--sc-transition);
      }
      .pd-banner__back:hover {
        background: var(--sc-accent);
        color: var(--sc-primary);
        transform: translateX(-3px);
      }
      .pd-banner__category {
        display: inline-block;
        padding: 0.375rem 0.875rem;
        margin-bottom: 1rem;
        background: var(--sc-accent);
        color: var(--sc-primary);
        border-radius: var(--sc-radius-pill);
        font-size: 0.75rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.06em;
      }
      .pd-banner h1 {
        color: var(--sc-white);
        font-size: clamp(1.75rem, 4vw, 2.75rem);
        margin-bottom: 1rem;
        line-height: 1.15;
      }
      .pd-banner__meta {
        display: flex;
        flex-wrap: wrap;
        gap: 1.5rem;
        margin: 0;
        padding: 0;
      }
      .pd-banner__meta li {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 0.9375rem;
        color: rgba(255, 255, 255, 0.85);
      }
      .pd-banner__meta svg {
        color: var(--sc-accent);
      }
      @media (max-width: 575px) {
        .pd-banner { min-height: 380px; }
        .pd-banner__meta { gap: 0.75rem 1.25rem; }
        .pd-banner__meta li { font-size: 0.875rem; }
      }

      /* ---------- OVERVIEW / DESCRIPTION ---------- */
      .pd-overview {
        display: grid;
        grid-template-columns: 2fr 1fr;
        gap: 3.5rem;
        align-items: start;
      }
      .pd-overview__main h2 {
        color: var(--sc-primary);
        margin-bottom: 1rem;
      }
      .pd-overview__main p {
        font-size: 1rem;
        line-height: 1.8;
        color: var(--sc-gray);
        margin-bottom: 1.25rem;
      }
      .pd-overview__main p:last-child { margin-bottom: 0; }

      .pd-sidebar {
        background: var(--sc-light);
        border: 1px solid var(--sc-border);
        border-radius: var(--sc-radius-lg);
        padding: 2rem 1.75rem;
        position: sticky;
        top: calc(var(--sc-navbar-height) + 1.5rem);
      }
      .pd-sidebar h3 {
        font-size: 1.125rem;
        color: var(--sc-primary);
        margin-bottom: 1.25rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid var(--sc-border);
      }
      .pd-sidebar__list {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        margin-bottom: 1.5rem;
      }
      .pd-sidebar__item {
        display: flex;
        gap: 0.75rem;
        align-items: flex-start;
      }
      .pd-sidebar__item svg {
        color: var(--sc-accent);
        margin-top: 0.2rem;
        flex-shrink: 0;
      }
      .pd-sidebar__item-label {
        font-size: 0.75rem;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: var(--sc-gray);
        font-weight: 600;
        margin-bottom: 0.125rem;
      }
      .pd-sidebar__item-value {
        font-size: 0.9375rem;
        font-weight: 600;
        color: var(--sc-primary);
      }
      @media (max-width: 992px) {
        .pd-overview { grid-template-columns: 1fr; gap: 2.5rem; }
        .pd-sidebar { position: static; }
      }

      /* ---------- HIGHLIGHTS ---------- */
      .pd-highlights {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 1rem 2rem;
        margin-top: 2rem;
      }
      .pd-highlights li {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        font-size: 0.9375rem;
        font-weight: 500;
        color: var(--sc-ink);
        line-height: 1.5;
      }
      .pd-highlights svg {
        color: var(--sc-accent);
        flex-shrink: 0;
        margin-top: 0.2rem;
      }
      @media (max-width: 575px) {
        .pd-highlights { grid-template-columns: 1fr; }
      }

      /* ---------- GALLERY ---------- */
      .pd-gallery {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 1rem;
      }
      .pd-gallery__item {
        position: relative;
        border-radius: var(--sc-radius);
        overflow: hidden;
        aspect-ratio: 4 / 3;
        cursor: pointer;
      }
      .pd-gallery__item img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
      }
      .pd-gallery__item:hover img { transform: scale(1.08); }
      .pd-gallery__item::after {
        content: "";
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, transparent 60%, rgba(23, 35, 44, 0.35) 100%);
        opacity: 0;
        transition: opacity var(--sc-transition);
      }
      .pd-gallery__item:hover::after { opacity: 1; }
      @media (max-width: 768px) {
        .pd-gallery { grid-template-columns: repeat(2, 1fr); }
      }
      @media (max-width: 480px) {
        .pd-gallery { grid-template-columns: 1fr; }
      }

      /* ---------- CTA ---------- */
      .pd-cta {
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
      .pd-cta::before {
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
      .pd-cta__content {
        position: relative;
        z-index: 1;
        flex: 1;
        min-width: 280px;
      }
      .pd-cta__content h2 {
        color: var(--sc-white);
        font-size: clamp(1.5rem, 3vw, 2rem);
        margin-bottom: 0.75rem;
      }
      .pd-cta__content p {
        color: rgba(255, 255, 255, 0.78);
        font-size: 1.0625rem;
        margin: 0;
      }
      .pd-cta__actions {
        display: flex;
        align-items: center;
        gap: 1.5rem;
        flex-wrap: wrap;
        position: relative;
        z-index: 1;
      }
      .pd-cta__phone {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        color: var(--sc-white);
        text-decoration: none;
        transition: color var(--sc-transition);
      }
      .pd-cta__phone:hover { color: var(--sc-accent); }
      .pd-cta__phone > svg {
        font-size: 1.75rem;
        color: var(--sc-accent);
      }
      .pd-cta__phone span {
        display: block;
        font-size: 0.8125rem;
        color: rgba(255, 255, 255, 0.65);
        text-transform: uppercase;
        letter-spacing: 0.06em;
      }
      .pd-cta__phone strong {
        display: block;
        font-family: var(--sc-font-heading);
        font-size: 1.0625rem;
        color: var(--sc-white);
      }
      @media (max-width: 768px) {
        .pd-cta {
          padding: 2rem 1.5rem;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }
        .pd-cta__actions {
          width: 100%;
          flex-direction: column;
          align-items: stretch;
        }
        .pd-cta__phone { justify-content: flex-start; }
      }

      /* ---------- NOT FOUND ---------- */
      .pd-notfound {
        padding: 5rem 0;
        text-align: center;
      }
      .pd-notfound__icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 88px;
        height: 88px;
        margin-bottom: 1.5rem;
        border-radius: 50%;
        background: var(--sc-light);
        color: var(--sc-accent);
        font-size: 2.5rem;
      }
      .pd-notfound h1 {
        color: var(--sc-primary);
        margin-bottom: 0.75rem;
      }
      .pd-notfound p {
        color: var(--sc-gray);
        margin-bottom: 2rem;
      }
    `}</style>
  );
}

/* ============================================================
   PROJECT DETAILS PAGE
   ============================================================ */
export default function ProjectDetails() {
  const { slug } = useParams();

  const project = projectsData.find((p) => p.slug === slug);

  /* ---------- Not found ---------- */
  if (!project) {
    return (
      <>
        <DetailsStyles />
        <main className="sc-page">
          <div className="sc-container">
            <div className="pd-notfound">
              <div className="pd-notfound__icon">
                <FaHome />
              </div>
              <h1>Project Not Found</h1>
              <p>
                We couldn't find the project you're looking for. It may have
                been removed or the link may be incorrect.
              </p>
              <Button
                to="/projects"
                variant="primary"
                icon={<FaArrowLeft />}
              >
                Back to Projects
              </Button>
            </div>
          </div>
        </main>
      </>
    );
  }

  /* ---------- Related projects ---------- */
  const related = projectsData
    .filter((p) => p.category === project.category && p.slug !== project.slug)
    .slice(0, 3);

  return (
    <>
      <DetailsStyles />

      <main className="pd">
        {/* ============ 1. BANNER ============ */}
        <section className="pd-banner">
          <div className="pd-banner__bg">
            <img src={project.image} alt={project.title} />
          </div>

          <div className="pd-banner__content">
            <div className="sc-container">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Link to="/projects" className="pd-banner__back">
                  <FaArrowLeft /> Back to Projects
                </Link>

                <span className="pd-banner__category">{project.category}</span>

                <h1>{project.title}</h1>

                <ul className="pd-banner__meta">
                  <li>
                    <FaMapMarkerAlt /> {project.location}
                  </li>
                  <li>
                    <FaCalendarAlt /> {project.year}
                  </li>
                  <li>
                    <FaTag /> {project.duration}
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ============ 2. OVERVIEW ============ */}
        <section className="sc-section">
          <div className="sc-container">
            <div className="pd-overview">
              {/* Main description */}
              <motion.div
                className="pd-overview__main"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="sc-eyebrow">Project Overview</span>
                <h2>About This Project</h2>

                <p>{project.description}</p>
                <p>{project.longDescription}</p>

                <h3
                  style={{
                    color: "var(--sc-primary)",
                    fontSize: "1.25rem",
                    marginTop: "2rem",
                    marginBottom: "1rem",
                  }}
                >
                  Project Highlights
                </h3>
                <ul className="pd-highlights">
                  {project.highlights.map((h) => (
                    <li key={h}>
                      <FaCheckCircle /> {h}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Sidebar info */}
              <motion.aside
                className="pd-sidebar"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 }}
              >
                <h3>Project Info</h3>

                <div className="pd-sidebar__list">
                  <div className="pd-sidebar__item">
                    <FaTag />
                    <div>
                      <div className="pd-sidebar__item-label">Category</div>
                      <div className="pd-sidebar__item-value">
                        {project.category}
                      </div>
                    </div>
                  </div>

                  <div className="pd-sidebar__item">
                    <FaMapMarkerAlt />
                    <div>
                      <div className="pd-sidebar__item-label">Location</div>
                      <div className="pd-sidebar__item-value">
                        {project.location}
                      </div>
                    </div>
                  </div>

                  <div className="pd-sidebar__item">
                    <FaCalendarAlt />
                    <div>
                      <div className="pd-sidebar__item-label">Year</div>
                      <div className="pd-sidebar__item-value">
                        {project.year}
                      </div>
                    </div>
                  </div>

                  <div className="pd-sidebar__item">
                    <FaTag />
                    <div>
                      <div className="pd-sidebar__item-label">Duration</div>
                      <div className="pd-sidebar__item-value">
                        {project.duration}
                      </div>
                    </div>
                  </div>

                  <div className="pd-sidebar__item">
                    <FaHome />
                    <div>
                      <div className="pd-sidebar__item-label">Client</div>
                      <div className="pd-sidebar__item-value">
                        {project.client}
                      </div>
                    </div>
                  </div>
                </div>

                <Button
                  to="/contact"
                  variant="primary"
                  fullWidth
                  iconRight={<FaArrowRight />}
                >
                  Start a Similar Project
                </Button>
              </motion.aside>
            </div>
          </div>
        </section>

        {/* ============ 3. GALLERY ============ */}
        <section className="sc-section sc-section--light">
          <div className="sc-container">
            <SectionTitle
              eyebrow="Gallery"
              title="Project Gallery"
              subtitle="A visual walk through this completed project."
            />

            <motion.div
              className="pd-gallery"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {project.gallery.map((img, idx) => (
                <motion.div
                  key={idx}
                  className="pd-gallery__item"
                  variants={fadeUp}
                >
                  <img
                    src={img}
                    alt={`${project.title} – view ${idx + 1}`}
                    loading="lazy"
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ============ 4. CTA ============ */}
        <section className="sc-section">
          <div className="sc-container">
            <motion.div
              className="pd-cta"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="pd-cta__content">
                <h2>Want A Project Like This?</h2>
                <p>
                  Let's talk about your vision. Free consultation, honest
                  advice, no obligation.
                </p>
              </div>

              <div className="pd-cta__actions">
                <Button
                  to="/contact"
                  variant="primary"
                  size="lg"
                  iconRight={<FaArrowRight />}
                >
                  Get a Free Quote
                </Button>

                <a href="tel:+910000000000" className="pd-cta__phone">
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

        {/* ============ 5. RELATED PROJECTS ============ */}
        {related.length > 0 && (
          <section className="sc-section sc-section--light">
            <div className="sc-container">
              <SectionTitle
                eyebrow="Related Work"
                title="More Projects Like This"
                subtitle={`Other ${project.category.toLowerCase()} projects from our portfolio.`}
              />

              <motion.div
                className="sc-grid sc-grid--3"
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {related.map((p) => (
                  <motion.div key={p.slug} variants={fadeUp}>
                    <ProjectCard
                      image={p.image}
                      category={p.category}
                      title={p.title}
                      location={p.location}
                      slug={p.slug}
                    />
                  </motion.div>
                ))}
              </motion.div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginTop: "3rem",
                }}
              >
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
        )}
      </main>
    </>
  );
}