import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaWhatsapp,
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaHardHat,
  FaArrowRight,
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
  visible: { transition: { staggerChildren: 0.08 } },
};

/* ---------- Contact info ---------- */
const contactInfo = [
  {
    icon: <FaPhoneAlt />,
    label: "Call Us",
    value: "+91 00000 00000",
    sub: "Mon – Sat, 9:00 AM – 6:00 PM",
    href: "tel:+910000000000",
  },
  {
    icon: <FaEnvelope />,
    label: "Email Us",
    value: "info@sandeepconstruction.com",
    sub: "We reply within 24 hours",
    href: "mailto:info@sandeepconstruction.com",
  },
  {
    icon: <FaMapMarkerAlt />,
    label: "Visit Us",
    value: "123 Main Street, City, State – 000000",
    sub: "Head Office",
    href: "https://maps.google.com/?q=Mumbai",
  },
  {
    icon: <FaClock />,
    label: "Working Hours",
    value: "Mon – Sat: 9 AM – 6 PM",
    sub: "Sunday: Closed",
    href: null,
  },
];

const serviceOptions = [
  "Residential Construction",
  "Commercial Construction",
  "Interior Design",
  "Renovation & Remodeling",
  "Architecture & Design",
  "Project Management",
  "Other",
];

const WhatsAppNumber = "910000000000";
const WhatsAppLink = `https://wa.me/${WhatsAppNumber}?text=${encodeURIComponent(
  "Hello Sandeep Construction, I'd like to discuss a project."
)}`;

/* ============================================================
   EMBEDDED STYLES
   ============================================================ */
function ContactStyles() {
  return (
    <style>{`
      /* ---------- PAGE BANNER ---------- */
      .contact-banner {
        background: linear-gradient(135deg, var(--sc-primary) 0%, var(--sc-primary-dark) 100%);
        color: var(--sc-white);
        padding: 4.5rem 0;
        position: relative;
        overflow: hidden;
        text-align: center;
      }
      .contact-banner::before {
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
      .contact-banner::after {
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
      .contact-banner__content {
        position: relative;
        z-index: 1;
        max-width: 720px;
        margin: 0 auto;
      }
      .contact-banner h1 {
        color: var(--sc-white);
        font-size: clamp(2rem, 5vw, 3rem);
        margin-bottom: 1rem;
      }
      .contact-banner p {
        color: rgba(255, 255, 255, 0.78);
        font-size: 1.0625rem;
        line-height: 1.7;
        margin: 0 auto;
        max-width: 600px;
      }
      @media (max-width: 575px) {
        .contact-banner { padding: 3rem 0; }
      }

      /* ---------- INFO CARDS ---------- */
      .contact-info-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 1.25rem;
      }
      .contact-info-card {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        padding: 1.75rem 1.5rem;
        background: var(--sc-white);
        border: 1px solid var(--sc-border);
        border-radius: var(--sc-radius-lg);
        text-decoration: none;
        color: inherit;
        transition: transform var(--sc-transition),
          box-shadow var(--sc-transition),
          border-color var(--sc-transition);
        height: 100%;
      }
      .contact-info-card:hover {
        transform: translateY(-4px);
        box-shadow: var(--sc-shadow-lg);
        border-color: var(--sc-accent);
        color: inherit;
      }
      .contact-info-card__icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 52px;
        height: 52px;
        margin-bottom: 1rem;
        border-radius: 50%;
        background: var(--sc-light);
        color: var(--sc-accent);
        font-size: 1.25rem;
        transition: background var(--sc-transition),
          color var(--sc-transition),
          transform var(--sc-transition);
      }
      .contact-info-card:hover .contact-info-card__icon {
        background: var(--sc-accent);
        color: var(--sc-white);
        transform: rotate(360deg);
      }
      .contact-info-card__label {
        font-size: 0.75rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--sc-accent);
        margin-bottom: 0.5rem;
      }
      .contact-info-card__value {
        font-family: var(--sc-font-heading);
        font-size: 1rem;
        font-weight: 600;
        color: var(--sc-primary);
        margin-bottom: 0.25rem;
        line-height: 1.4;
        word-break: break-word;
      }
      .contact-info-card__sub {
        font-size: 0.8125rem;
        color: var(--sc-gray);
      }
      @media (max-width: 992px) {
        .contact-info-grid { grid-template-columns: repeat(2, 1fr); }
      }
      @media (max-width: 575px) {
        .contact-info-grid { grid-template-columns: 1fr; }
      }

      /* ---------- FORM + SIDEBAR LAYOUT ---------- */
      .contact-main {
        display: grid;
        grid-template-columns: 1.5fr 1fr;
        gap: 3rem;
        align-items: start;
      }
      @media (max-width: 992px) {
        .contact-main { grid-template-columns: 1fr; gap: 2.5rem; }
      }

      /* ---------- FORM ---------- */
      .contact-form {
        background: var(--sc-white);
        border: 1px solid var(--sc-border);
        border-radius: var(--sc-radius-lg);
        padding: 2.5rem;
        box-shadow: var(--sc-shadow-sm);
      }
      .contact-form__heading {
        margin-bottom: 1.5rem;
      }
      .contact-form__heading h2 {
        margin-bottom: 0.5rem;
      }
      .contact-form__heading p {
        color: var(--sc-gray);
        font-size: 0.9375rem;
        margin: 0;
      }

      .contact-form__row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
      }
      @media (max-width: 575px) {
        .contact-form__row { grid-template-columns: 1fr; }
      }

      .contact-form__field {
        margin-bottom: 1.25rem;
        display: flex;
        flex-direction: column;
      }
      .contact-form__label {
        font-size: 0.875rem;
        font-weight: 600;
        color: var(--sc-primary);
        margin-bottom: 0.5rem;
      }
      .contact-form__label span {
        color: var(--sc-danger);
        margin-left: 0.125rem;
      }
      .contact-form__input,
      .contact-form__select,
      .contact-form__textarea {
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
          box-shadow var(--sc-transition),
          background var(--sc-transition);
      }
      .contact-form__input:focus,
      .contact-form__select:focus,
      .contact-form__textarea:focus {
        outline: none;
        border-color: var(--sc-accent);
        box-shadow: 0 0 0 3px rgba(196, 154, 85, 0.15);
      }
      .contact-form__textarea {
        resize: vertical;
        min-height: 130px;
        font-family: var(--sc-font-body);
      }
      .contact-form__select {
        appearance: none;
        background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'><path fill='%2317232C' d='M8 11L3 6h10z'/></svg>");
        background-repeat: no-repeat;
        background-position: right 1rem center;
        background-size: 12px;
        padding-right: 2.5rem;
        cursor: pointer;
      }
      .contact-form__input.is-error,
      .contact-form__select.is-error,
      .contact-form__textarea.is-error {
        border-color: var(--sc-danger);
      }
      .contact-form__input.is-error:focus,
      .contact-form__select.is-error:focus,
      .contact-form__textarea.is-error:focus {
        box-shadow: 0 0 0 3px rgba(198, 40, 40, 0.12);
      }
      .contact-form__error {
        display: flex;
        align-items: center;
        gap: 0.375rem;
        margin-top: 0.5rem;
        font-size: 0.8125rem;
        color: var(--sc-danger);
        font-weight: 500;
      }
      .contact-form__error svg {
        flex-shrink: 0;
        font-size: 0.75rem;
      }

      .contact-form__submit {
        margin-top: 0.5rem;
      }

      /* Success banner */
      .contact-form__success {
        display: flex;
        align-items: flex-start;
        gap: 1rem;
        padding: 1.25rem 1.5rem;
        background: #EAF6EC;
        border: 1px solid #A5D6A7;
        border-radius: var(--sc-radius);
        color: #1B5E20;
        margin-bottom: 1.5rem;
      }
      .contact-form__success svg {
        flex-shrink: 0;
        font-size: 1.5rem;
        color: var(--sc-success);
        margin-top: 0.125rem;
      }
      .contact-form__success strong {
        display: block;
        font-size: 1rem;
        margin-bottom: 0.25rem;
      }
      .contact-form__success p {
        margin: 0;
        font-size: 0.9375rem;
        color: #2E7D32;
      }

      @media (max-width: 575px) {
        .contact-form { padding: 1.75rem 1.5rem; }
      }

      /* ---------- SIDEBAR ---------- */
      .contact-side {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
        position: sticky;
        top: calc(var(--sc-navbar-height) + 1.5rem);
      }
      @media (max-width: 992px) {
        .contact-side { position: static; }
      }

      /* WhatsApp card */
      .contact-whatsapp {
        background: linear-gradient(135deg, #128C7E 0%, #075E54 100%);
        color: var(--sc-white);
        border-radius: var(--sc-radius-lg);
        padding: 2rem 1.75rem;
        text-align: center;
        position: relative;
        overflow: hidden;
      }
      .contact-whatsapp::before {
        content: "";
        position: absolute;
        top: -60px;
        right: -60px;
        width: 200px;
        height: 200px;
        background: radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
      }
      .contact-whatsapp__icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 64px;
        height: 64px;
        margin-bottom: 1rem;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.18);
        color: var(--sc-white);
        font-size: 2rem;
        position: relative;
        z-index: 1;
      }
      .contact-whatsapp h3 {
        color: var(--sc-white);
        font-size: 1.25rem;
        margin-bottom: 0.5rem;
        position: relative;
        z-index: 1;
      }
      .contact-whatsapp p {
        color: rgba(255, 255, 255, 0.85);
        font-size: 0.9375rem;
        line-height: 1.6;
        margin-bottom: 1.25rem;
        position: relative;
        z-index: 1;
      }
      .contact-whatsapp__btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        width: 100%;
        padding: 0.875rem 1.5rem;
        background: var(--sc-white);
        color: #075E54;
        border-radius: var(--sc-radius);
        font-family: var(--sc-font-body);
        font-size: 0.9375rem;
        font-weight: 700;
        text-decoration: none;
        transition: transform var(--sc-transition), box-shadow var(--sc-transition);
        position: relative;
        z-index: 1;
      }
      .contact-whatsapp__btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
        color: #075E54;
      }

      /* Quick contact card */
      .contact-quick {
        background: var(--sc-light);
        border: 1px solid var(--sc-border);
        border-radius: var(--sc-radius-lg);
        padding: 1.75rem;
      }
      .contact-quick h3 {
        font-size: 1.0625rem;
        color: var(--sc-primary);
        margin-bottom: 1.25rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid var(--sc-border);
      }
      .contact-quick__list {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        margin-bottom: 1.5rem;
      }
      .contact-quick__item {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
      }
      .contact-quick__item > svg {
        color: var(--sc-accent);
        font-size: 1rem;
        margin-top: 0.25rem;
        flex-shrink: 0;
      }
      .contact-quick__item-label {
        font-size: 0.75rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: var(--sc-gray);
        margin-bottom: 0.125rem;
      }
      .contact-quick__item-value {
        font-size: 0.9375rem;
        font-weight: 600;
        color: var(--sc-primary);
        text-decoration: none;
        word-break: break-word;
      }
      .contact-quick__item-value:hover { color: var(--sc-accent); }

      .contact-quick__social {
        display: flex;
        gap: 0.5rem;
        padding-top: 1.25rem;
        border-top: 1px solid var(--sc-border);
      }
      .contact-quick__social a {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 38px;
        height: 38px;
        border-radius: 50%;
        background: var(--sc-white);
        border: 1px solid var(--sc-border);
        color: var(--sc-primary);
        font-size: 0.875rem;
        transition: all var(--sc-transition);
      }
      .contact-quick__social a:hover {
        background: var(--sc-accent);
        border-color: var(--sc-accent);
        color: var(--sc-white);
        transform: translateY(-2px);
      }

      /* ---------- MAP ---------- */
      .contact-map {
        border-radius: var(--sc-radius-lg);
        overflow: hidden;
        box-shadow: var(--sc-shadow-lg);
        position: relative;
        background: var(--sc-light);
      }
      .contact-map iframe {
        width: 100%;
        height: 480px;
        border: 0;
        display: block;
      }
      .contact-map__badge {
        position: absolute;
        top: 1.25rem;
        left: 1.25rem;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.625rem 1rem;
        background: var(--sc-white);
        border-radius: var(--sc-radius-pill);
        box-shadow: var(--sc-shadow);
        font-size: 0.8125rem;
        font-weight: 600;
        color: var(--sc-primary);
        z-index: 1;
      }
      .contact-map__badge svg { color: var(--sc-accent); }
      @media (max-width: 575px) {
        .contact-map iframe { height: 320px; }
      }

      /* ---------- CTA ---------- */
      .contact-cta {
        background: linear-gradient(135deg, var(--sc-primary) 0%, var(--sc-primary-dark) 100%);
        border-radius: var(--sc-radius-lg);
        padding: 3rem 2.5rem;
        position: relative;
        overflow: hidden;
        text-align: center;
      }
      .contact-cta::before {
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
      .contact-cta::after {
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
      .contact-cta__content {
        position: relative;
        z-index: 1;
        max-width: 640px;
        margin: 0 auto;
      }
      .contact-cta h2 {
        color: var(--sc-white);
        font-size: clamp(1.5rem, 3vw, 2rem);
        margin-bottom: 0.75rem;
      }
      .contact-cta p {
        color: rgba(255, 255, 255, 0.78);
        font-size: 1.0625rem;
        margin-bottom: 2rem;
      }
      .contact-cta__actions {
        display: flex;
        justify-content: center;
        gap: 1rem;
        flex-wrap: wrap;
      }
      @media (max-width: 575px) {
        .contact-cta { padding: 2.5rem 1.5rem; }
        .contact-cta__actions { flex-direction: column; }
        .contact-cta__actions .sc-btn { width: 100%; }
      }
    `}</style>
  );
}

/* ============================================================
   CONTACT PAGE
   ============================================================ */
export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    /* Clear error for this field on change */
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = () => {
    const errs = {};

    if (!form.name.trim()) errs.name = "Please enter your full name.";
    else if (form.name.trim().length < 2)
      errs.name = "Name must be at least 2 characters.";

    if (!form.email.trim()) errs.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      errs.email = "Please enter a valid email address.";

    if (form.phone.trim() && !/^[+\d][\d\s-]{7,}$/.test(form.phone.trim()))
      errs.phone = "Please enter a valid phone number.";

    if (!form.service) errs.service = "Please select a service.";

    if (!form.message.trim()) errs.message = "Please tell us about your project.";
    else if (form.message.trim().length < 10)
      errs.message = "Message must be at least 10 characters.";

    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    /* TODO: Connect to backend API later */
    setErrors({});
    setSubmitted(true);
    setForm({ name: "", email: "", phone: "", service: "", message: "" });
    /* Auto-hide success after 6 seconds */
    setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <>
      <ContactStyles />

      <main className="contact">
        {/* ============ 1. BANNER ============ */}
        <section className="contact-banner">
          <div className="sc-container">
            <motion.div
              className="contact-banner__content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="sc-eyebrow">Get In Touch</span>
              <h1>Let's Talk About Your Project</h1>
              <p>
                Have a question, an idea, or a project in mind? We'd love to
                hear from you. Reach out and we'll respond within 24 hours.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ============ 2. CONTACT INFO CARDS ============ */}
        <section className="sc-section">
          <div className="sc-container">
            <motion.div
              className="contact-info-grid"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {contactInfo.map((item) => {
                const Wrapper = item.href ? "a" : "div";
                const wrapperProps = item.href
                  ? {
                      href: item.href,
                      target: item.href.startsWith("http") ? "_blank" : undefined,
                      rel: item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined,
                    }
                  : {};

                return (
                  <motion.div key={item.label} variants={fadeUp}>
                    <Wrapper className="contact-info-card" {...wrapperProps}>
                      <div className="contact-info-card__icon">{item.icon}</div>
                      <div className="contact-info-card__label">
                        {item.label}
                      </div>
                      <div className="contact-info-card__value">
                        {item.value}
                      </div>
                      <div className="contact-info-card__sub">{item.sub}</div>
                    </Wrapper>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* ============ 3. FORM + SIDEBAR ============ */}
        <section className="sc-section sc-section--light">
          <div className="sc-container">
            <div className="contact-main">
              {/* -------- FORM -------- */}
              <motion.div
                className="contact-form"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="contact-form__heading">
                  <span className="sc-eyebrow">Send a Message</span>
                  <h2>How Can We Help?</h2>
                  <p>
                    Fill out the form and our team will get back to you as soon
                    as possible.
                  </p>
                </div>

                {/* Success banner */}
                {submitted && (
                  <motion.div
                    className="contact-form__success"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <FaCheckCircle />
                    <div>
                      <strong>Message sent successfully!</strong>
                      <p>
                        Thank you for reaching out. We'll respond within 24
                        hours.
                      </p>
                    </div>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} noValidate>
                  {/* Name + Email */}
                  <div className="contact-form__row">
                    <div className="contact-form__field">
                      <label className="contact-form__label" htmlFor="name">
                        Full Name<span>*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        className={`contact-form__input ${
                          errors.name ? "is-error" : ""
                        }`}
                        placeholder="John Doe"
                        value={form.name}
                        onChange={handleChange}
                        autoComplete="name"
                      />
                      {errors.name && (
                        <div className="contact-form__error">
                          <FaExclamationCircle /> {errors.name}
                        </div>
                      )}
                    </div>

                    <div className="contact-form__field">
                      <label className="contact-form__label" htmlFor="email">
                        Email Address<span>*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        className={`contact-form__input ${
                          errors.email ? "is-error" : ""
                        }`}
                        placeholder="john@example.com"
                        value={form.email}
                        onChange={handleChange}
                        autoComplete="email"
                      />
                      {errors.email && (
                        <div className="contact-form__error">
                          <FaExclamationCircle /> {errors.email}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Phone + Service */}
                  <div className="contact-form__row">
                    <div className="contact-form__field">
                      <label className="contact-form__label" htmlFor="phone">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        className={`contact-form__input ${
                          errors.phone ? "is-error" : ""
                        }`}
                        placeholder="+91 00000 00000"
                        value={form.phone}
                        onChange={handleChange}
                        autoComplete="tel"
                      />
                      {errors.phone && (
                        <div className="contact-form__error">
                          <FaExclamationCircle /> {errors.phone}
                        </div>
                      )}
                    </div>

                    <div className="contact-form__field">
                      <label className="contact-form__label" htmlFor="service">
                        Service Interested In<span>*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        className={`contact-form__select ${
                          errors.service ? "is-error" : ""
                        }`}
                        value={form.service}
                        onChange={handleChange}
                      >
                        <option value="">Select a service…</option>
                        {serviceOptions.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <div className="contact-form__error">
                          <FaExclamationCircle /> {errors.service}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="contact-form__field">
                    <label className="contact-form__label" htmlFor="message">
                      Your Message<span>*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      className={`contact-form__textarea ${
                        errors.message ? "is-error" : ""
                      }`}
                      placeholder="Tell us about your project, timeline, and budget…"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                    />
                    {errors.message && (
                      <div className="contact-form__error">
                        <FaExclamationCircle /> {errors.message}
                      </div>
                    )}
                  </div>

                  <div className="contact-form__submit">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      iconRight={<FaPaperPlane />}
                    >
                      Send Message
                    </Button>
                  </div>
                </form>
              </motion.div>

              {/* -------- SIDEBAR -------- */}
              <motion.aside
                className="contact-side"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 }}
              >
                {/* WhatsApp card */}
                <div className="contact-whatsapp">
                  <div className="contact-whatsapp__icon">
                    <FaWhatsapp />
                  </div>
                  <h3>Chat on WhatsApp</h3>
                  <p>
                    Prefer chatting? Message us directly on WhatsApp and we'll
                    respond right away.
                  </p>
                  <a
                    href={WhatsAppLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-whatsapp__btn"
                  >
                    <FaWhatsapp /> Open WhatsApp
                  </a>
                </div>

                {/* Quick contact */}
                <div className="contact-quick">
                  <h3>Quick Contact</h3>

                  <div className="contact-quick__list">
                    <div className="contact-quick__item">
                      <FaPhoneAlt />
                      <div>
                        <div className="contact-quick__item-label">Phone</div>
                        <a
                          href="tel:+910000000000"
                          className="contact-quick__item-value"
                        >
                          +91 00000 00000
                        </a>
                      </div>
                    </div>

                    <div className="contact-quick__item">
                      <FaEnvelope />
                      <div>
                        <div className="contact-quick__item-label">Email</div>
                        <a
                          href="mailto:info@sandeepconstruction.com"
                          className="contact-quick__item-value"
                        >
                          info@sandeepconstruction.com
                        </a>
                      </div>
                    </div>

                    <div className="contact-quick__item">
                      <FaMapMarkerAlt />
                      <div>
                        <div className="contact-quick__item-label">Address</div>
                        <div className="contact-quick__item-value">
                          123 Main Street, City, State – 000000
                        </div>
                      </div>
                    </div>

                    <div className="contact-quick__item">
                      <FaClock />
                      <div>
                        <div className="contact-quick__item-label">Hours</div>
                        <div className="contact-quick__item-value">
                          Mon – Sat: 9 AM – 6 PM
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="contact-quick__social">
                    <a href="#" aria-label="Facebook">
                      <FaFacebookF />
                    </a>
                    <a href="#" aria-label="Instagram">
                      <FaInstagram />
                    </a>
                    <a href="#" aria-label="LinkedIn">
                      <FaLinkedinIn />
                    </a>
                    <a href="#" aria-label="Twitter">
                      <FaTwitter />
                    </a>
                  </div>
                </div>
              </motion.aside>
            </div>
          </div>
        </section>

        {/* ============ 4. MAP ============ */}
        <section className="sc-section">
          <div className="sc-container">
            <SectionTitle
              eyebrow="Find Us"
              title="Visit Our Office"
              subtitle="Drop by for a coffee and a conversation — we'd love to meet you."
            />

            <motion.div
              className="contact-map"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="contact-map__badge">
                <FaMapMarkerAlt /> Sandeep Construction – Head Office
              </div>
              <iframe
                title="Sandeep Construction Location"
                src="https://maps.google.com/maps?q=Mumbai&t=&z=13&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </motion.div>
          </div>
        </section>

        {/* ============ 5. CTA ============ */}
        <section className="sc-section sc-section--light">
          <div className="sc-container">
            <motion.div
              className="contact-cta"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="contact-cta__content">
                <h2>Ready to Start Your Project?</h2>
                <p>
                  Don't wait — let's turn your vision into reality. Get a free
                  consultation today.
                </p>
                <div className="contact-cta__actions">
                  <Button
                    href="tel:+910000000000"
                    variant="primary"
                    size="lg"
                    icon={<FaPhoneAlt />}
                  >
                    Call Us Now
                  </Button>
                  <Button
                    href={WhatsAppLink}
                    variant="outline"
                    size="lg"
                    icon={<FaWhatsapp />}
                  >
                    WhatsApp Us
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