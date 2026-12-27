import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCog,
  FaBuilding,
  FaPhoneAlt,
  FaShareAlt,
  FaSearch,
  FaSave,
  FaCheckCircle,
  FaExclamationTriangle,
  FaSpinner,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaClock,
  FaUndo,
  FaUser,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaGlobe,
  FaHardHat,
} from "react-icons/fa";

/* ============================================================
   TABS
   ============================================================ */
const TABS = [
  { key: "company",  label: "Company",   icon: <FaBuilding /> },
  { key: "contact",  label: "Contact",   icon: <FaPhoneAlt /> },
  { key: "social",   label: "Social",    icon: <FaShareAlt /> },
  { key: "seo",      label: "SEO",       icon: <FaSearch /> },
  { key: "account",  label: "Account",   icon: <FaUser /> },
];

/* ============================================================
   INITIAL SETTINGS (dummy defaults)
   ============================================================ */
const defaultSettings = {
  /* Company */
  companyName: "Sandeep Construction",
  tagline: "Building Dreams With Quality & Craftsmanship",
  description:
    "Since 2000, Sandeep Construction has been transforming visions into reality. We specialize in residential and commercial construction, delivering projects that combine architectural beauty with structural integrity.",
  establishedYear: "2000",
  licenseNumber: "SC-2024-001",

  /* Contact */
  phone: "+91 00000 00000",
  email: "info@sandeepconstruction.com",
  address: "123 Main Street, City, State – 000000",
  whatsapp: "910000000000",
  workingHours: "Mon – Sat: 9 AM – 6 PM",
  closedDays: "Sunday",

  /* Social */
  facebook: "https://facebook.com/sandeepconstruction",
  instagram: "https://instagram.com/sandeepconstruction",
  linkedin: "https://linkedin.com/company/sandeepconstruction",
  twitter: "https://twitter.com/sandeepconst",

  /* SEO */
  metaTitle: "Sandeep Construction – Building Trust Since 2000",
  metaDescription:
    "Residential and commercial construction company delivering quality, precision, and trust in every project. 25+ years of experience, 500+ projects completed.",
  metaKeywords:
    "construction, residential construction, commercial construction, interior design, renovation, architecture, Mumbai",
  googleAnalyticsId: "",

  /* Account */
  adminName: "Admin",
  adminEmail: "admin@sandeepconstruction.com",
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

/* ============================================================
   EMBEDDED STYLES
   ============================================================ */
function SettingsStyles() {
  return (
    <style>{`
      .admin-settings {
        padding: 1.75rem 0 3rem;
        background: var(--sc-light);
        min-height: 100vh;
      }

      /* ---------- HEADER ---------- */
      .admin-settings__header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 1rem;
        margin-bottom: 1.5rem;
        flex-wrap: wrap;
      }
      .admin-settings__header-text h1 {
        font-size: clamp(1.25rem, 2.5vw, 1.5rem);
        color: var(--sc-primary);
        margin-bottom: 0.25rem;
      }
      .admin-settings__header-text p {
        color: var(--sc-gray);
        font-size: 0.9375rem;
        margin: 0;
      }

      .admin-settings__actions {
        display: flex;
        gap: 0.625rem;
        flex-shrink: 0;
      }

      /* ---------- LAYOUT ---------- */
      .admin-settings__layout {
        display: grid;
        grid-template-columns: 220px 1fr;
        gap: 1.5rem;
        align-items: start;
      }

      /* ---------- TABS ---------- */
      .settings-tabs {
        position: sticky;
        top: calc(64px + 1.5rem);
        background: var(--sc-white);
        border: 1px solid var(--sc-border);
        border-radius: var(--sc-radius-lg);
        padding: 0.5rem;
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
      }
      .settings-tab {
        display: flex;
        align-items: center;
        gap: 0.625rem;
        padding: 0.75rem 0.875rem;
        border: none;
        border-radius: var(--sc-radius);
        background: transparent;
        color: var(--sc-ink);
        font-family: var(--sc-font-body);
        font-size: 0.875rem;
        font-weight: 500;
        text-align: left;
        cursor: pointer;
        transition: background var(--sc-transition), color var(--sc-transition);
      }
      .settings-tab:hover {
        background: var(--sc-light);
        color: var(--sc-primary);
      }
      .settings-tab.is-active {
        background: var(--sc-accent);
        color: var(--sc-primary);
        font-weight: 600;
      }
      .settings-tab svg {
        font-size: 0.875rem;
        flex-shrink: 0;
      }

      /* ---------- CONTENT PANEL ---------- */
      .settings-panel {
        background: var(--sc-white);
        border: 1px solid var(--sc-border);
        border-radius: var(--sc-radius-lg);
        overflow: hidden;
      }
      .settings-panel__header {
        padding: 1.25rem 1.5rem;
        border-bottom: 1px solid var(--sc-border);
        display: flex;
        align-items: center;
        gap: 0.75rem;
      }
      .settings-panel__icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        border-radius: var(--sc-radius);
        background: rgba(196, 154, 85, 0.15);
        color: var(--sc-accent);
        font-size: 1rem;
        flex-shrink: 0;
      }
      .settings-panel__header-text h2 {
        font-size: 1.0625rem;
        color: var(--sc-primary);
        margin: 0 0 0.125rem;
      }
      .settings-panel__header-text p {
        font-size: 0.8125rem;
        color: var(--sc-gray);
        margin: 0;
      }

      .settings-panel__body {
        padding: 1.5rem;
      }

      /* ---------- FORM ---------- */
      .settings-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
      }
      .settings-field {
        margin-bottom: 1.25rem;
      }
      .settings-field:last-child { margin-bottom: 0; }
      .settings-label {
        display: block;
        margin-bottom: 0.5rem;
        font-size: 0.875rem;
        font-weight: 600;
        color: var(--sc-primary);
      }
      .settings-label span {
        color: var(--sc-danger);
        margin-left: 0.125rem;
      }
      .settings-hint {
        display: block;
        margin-top: 0.375rem;
        font-size: 0.75rem;
        color: var(--sc-gray);
      }
      .settings-input,
      .settings-textarea {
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
      .settings-input:focus,
      .settings-textarea:focus {
        outline: none;
        border-color: var(--sc-accent);
        box-shadow: 0 0 0 3px rgba(196, 154, 85, 0.15);
      }
      .settings-input.is-error,
      .settings-textarea.is-error { border-color: var(--sc-danger); }
      .settings-textarea {
        resize: vertical;
        min-height: 90px;
        font-family: var(--sc-font-body);
      }
      .settings-input-icon {
        position: relative;
      }
      .settings-input-icon__icon {
        position: absolute;
        left: 1rem;
        top: 50%;
        transform: translateY(-50%);
        color: var(--sc-gray);
        font-size: 0.8125rem;
        pointer-events: none;
      }
      .settings-input-icon .settings-input {
        padding-left: 2.5rem;
      }
      .settings-error {
        display: flex;
        align-items: center;
        gap: 0.375rem;
        margin-top: 0.5rem;
        font-size: 0.8125rem;
        color: var(--sc-danger);
        font-weight: 500;
      }

      /* ---------- PASSWORD TOGGLE ---------- */
      .settings-password {
        position: relative;
      }
      .settings-password .settings-input {
        padding-right: 2.75rem;
      }
      .settings-password__toggle {
        position: absolute;
        right: 0.5rem;
        top: 50%;
        transform: translateY(-50%);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        background: transparent;
        border: none;
        border-radius: 50%;
        color: var(--sc-gray);
        font-size: 0.8125rem;
        cursor: pointer;
        transition: background var(--sc-transition), color var(--sc-transition);
      }
      .settings-password__toggle:hover {
        background: var(--sc-light);
        color: var(--sc-accent);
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

      /* ---------- SUCCESS TOAST ---------- */
      .settings-toast {
        position: fixed;
        bottom: 1.5rem;
        right: 1.5rem;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 1rem 1.25rem;
        background: #EAF6EC;
        border: 1px solid #A5D6A7;
        border-radius: var(--sc-radius);
        color: #1B5E20;
        font-size: 0.875rem;
        font-weight: 600;
        box-shadow: var(--sc-shadow-lg);
        z-index: 3000;
        max-width: 360px;
      }
      .settings-toast svg {
        color: var(--sc-success);
        font-size: 1.25rem;
        flex-shrink: 0;
      }
      .settings-toast strong {
        display: block;
        margin-bottom: 0.125rem;
      }
      .settings-toast span {
        display: block;
        font-weight: 400;
        color: #2E7D32;
        font-size: 0.8125rem;
      }

      .fa-spin { animation: fa-spin 1s linear infinite; }
      @keyframes fa-spin { to { transform: rotate(360deg); } }

      /* ---------- RESPONSIVE ---------- */
      @media (max-width: 992px) {
        .admin-settings__layout {
          grid-template-columns: 1fr;
        }
        .settings-tabs {
          position: static;
          flex-direction: row;
          overflow-x: auto;
          padding: 0.5rem;
        }
        .settings-tab {
          white-space: nowrap;
          flex-shrink: 0;
        }
      }
      @media (max-width: 640px) {
        .settings-row { grid-template-columns: 1fr; }
        .admin-settings__header {
          flex-direction: column;
          align-items: stretch;
        }
        .admin-settings__actions {
          width: 100%;
        }
        .admin-settings__actions .admin-btn {
          flex: 1;
          justify-content: center;
        }
        .settings-panel__body { padding: 1.25rem; }
        .settings-toast {
          right: 1rem;
          left: 1rem;
          bottom: 1rem;
          max-width: none;
        }
      }
    `}</style>
  );
}

/* ============================================================
   SETTINGS PAGE
   ============================================================ */
export default function Settings() {
  const [activeTab, setActiveTab] = useState("company");
  const [settings, setSettings] = useState(defaultSettings);
  const [initialSnapshot, setInitialSnapshot] = useState(defaultSettings);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [showPw, setShowPw] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  /* Is form dirty? */
  const isDirty =
    JSON.stringify(settings) !== JSON.stringify(initialSnapshot);

  /* ---------- Change handler ---------- */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings((s) => ({ ...s, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: undefined }));
  };

  /* ---------- Validate (per-tab) ---------- */
  const validate = () => {
    const errs = {};

    if (activeTab === "company") {
      if (!settings.companyName.trim())
        errs.companyName = "Company name is required.";
      if (!settings.tagline.trim())
        errs.tagline = "Tagline is required.";
      if (!settings.description.trim())
        errs.description = "Description is required.";
    }

    if (activeTab === "contact") {
      if (!settings.phone.trim())
        errs.phone = "Phone number is required.";
      if (!settings.email.trim())
        errs.email = "Email is required.";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.email.trim()))
        errs.email = "Please enter a valid email address.";
      if (!settings.address.trim())
        errs.address = "Address is required.";
    }

    if (activeTab === "seo") {
      if (!settings.metaTitle.trim())
        errs.metaTitle = "Meta title is required.";
      if (!settings.metaDescription.trim())
        errs.metaDescription = "Meta description is required.";
    }

    if (activeTab === "account") {
      if (!settings.adminName.trim())
        errs.adminName = "Admin name is required.";
      if (!settings.adminEmail.trim())
        errs.adminEmail = "Admin email is required.";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.adminEmail.trim()))
        errs.adminEmail = "Please enter a valid email address.";

      /* Password change — only if any field filled */
      const anyPw =
        settings.currentPassword ||
        settings.newPassword ||
        settings.confirmPassword;

      if (anyPw) {
        if (!settings.currentPassword)
          errs.currentPassword = "Enter your current password.";
        if (!settings.newPassword)
          errs.newPassword = "Enter a new password.";
        else if (settings.newPassword.length < 6)
          errs.newPassword = "Must be at least 6 characters.";
        if (settings.newPassword !== settings.confirmPassword)
          errs.confirmPassword = "Passwords don't match.";
      }
    }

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

    /* Simulate API call (replace with backend later) */
    setTimeout(() => {
      setSaving(false);
      setInitialSnapshot(settings);
      setSavedToast(true);
      setErrors({});

      /* Clear password fields after save */
      if (activeTab === "account") {
        setSettings((s) => ({
          ...s,
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        }));
        setInitialSnapshot((s) => ({
          ...s,
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        }));
      }

      setTimeout(() => setSavedToast(false), 3500);
    }, 700);
  };

  /* ---------- Reset ---------- */
  const handleReset = () => {
    setSettings(initialSnapshot);
    setErrors({});
  };

  /* ---------- Render tab content ---------- */
  const renderPanel = () => {
    if (activeTab === "company") {
      return (
        <div className="settings-panel">
          <div className="settings-panel__header">
            <div className="settings-panel__icon">
              <FaBuilding />
            </div>
            <div className="settings-panel__header-text">
              <h2>Company Information</h2>
              <p>Basic details about your business shown across the website.</p>
            </div>
          </div>

          <div className="settings-panel__body">
            <div className="settings-field">
              <label className="settings-label">
                Company Name <span>*</span>
              </label>
              <input
                type="text"
                name="companyName"
                className={`settings-input ${
                  errors.companyName ? "is-error" : ""
                }`}
                value={settings.companyName}
                onChange={handleChange}
              />
              {errors.companyName && (
                <div className="settings-error">
                  <FaExclamationTriangle /> {errors.companyName}
                </div>
              )}
            </div>

            <div className="settings-field">
              <label className="settings-label">
                Tagline <span>*</span>
              </label>
              <input
                type="text"
                name="tagline"
                className={`settings-input ${
                  errors.tagline ? "is-error" : ""
                }`}
                value={settings.tagline}
                onChange={handleChange}
              />
              {errors.tagline && (
                <div className="settings-error">
                  <FaExclamationTriangle /> {errors.tagline}
                </div>
              )}
            </div>

            <div className="settings-field">
              <label className="settings-label">
                Company Description <span>*</span>
              </label>
              <textarea
                name="description"
                className={`settings-textarea ${
                  errors.description ? "is-error" : ""
                }`}
                value={settings.description}
                onChange={handleChange}
                rows={4}
              />
              {errors.description && (
                <div className="settings-error">
                  <FaExclamationTriangle /> {errors.description}
                </div>
              )}
              <small className="settings-hint">
                Shown on the About page and in meta descriptions.
              </small>
            </div>

            <div className="settings-row">
              <div className="settings-field">
                <label className="settings-label">Established Year</label>
                <input
                  type="text"
                  name="establishedYear"
                  className="settings-input"
                  value={settings.establishedYear}
                  onChange={handleChange}
                  placeholder="2000"
                />
              </div>

              <div className="settings-field">
                <label className="settings-label">License Number</label>
                <input
                  type="text"
                  name="licenseNumber"
                  className="settings-input"
                  value={settings.licenseNumber}
                  onChange={handleChange}
                  placeholder="SC-2024-001"
                />
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === "contact") {
      return (
        <div className="settings-panel">
          <div className="settings-panel__header">
            <div className="settings-panel__icon">
              <FaPhoneAlt />
            </div>
            <div className="settings-panel__header-text">
              <h2>Contact Information</h2>
              <p>How clients can reach you. Displayed on Contact page & Footer.</p>
            </div>
          </div>

          <div className="settings-panel__body">
            <div className="settings-row">
              <div className="settings-field">
                <label className="settings-label">
                  Phone Number <span>*</span>
                </label>
                <div className="settings-input-icon">
                  <FaPhoneAlt className="settings-input-icon__icon" />
                  <input
                    type="tel"
                    name="phone"
                    className={`settings-input ${
                      errors.phone ? "is-error" : ""
                    }`}
                    value={settings.phone}
                    onChange={handleChange}
                  />
                </div>
                {errors.phone && (
                  <div className="settings-error">
                    <FaExclamationTriangle /> {errors.phone}
                  </div>
                )}
              </div>

              <div className="settings-field">
                <label className="settings-label">
                  WhatsApp Number
                </label>
                <div className="settings-input-icon">
                  <FaWhatsapp className="settings-input-icon__icon" />
                  <input
                    type="tel"
                    name="whatsapp"
                    className="settings-input"
                    value={settings.whatsapp}
                    onChange={handleChange}
                    placeholder="910000000000 (digits only, no +)"
                  />
                </div>
                <small className="settings-hint">
                  Used for WhatsApp chat button — digits only, no "+" or spaces.
                </small>
              </div>
            </div>

            <div className="settings-field">
              <label className="settings-label">
                Email Address <span>*</span>
              </label>
              <div className="settings-input-icon">
                <FaEnvelope className="settings-input-icon__icon" />
                <input
                  type="email"
                  name="email"
                  className={`settings-input ${
                    errors.email ? "is-error" : ""
                  }`}
                  value={settings.email}
                  onChange={handleChange}
                />
              </div>
              {errors.email && (
                <div className="settings-error">
                  <FaExclamationTriangle /> {errors.email}
                </div>
              )}
            </div>

            <div className="settings-field">
              <label className="settings-label">
                Office Address <span>*</span>
              </label>
              <div className="settings-input-icon">
                <FaMapMarkerAlt className="settings-input-icon__icon" />
                <input
                  type="text"
                  name="address"
                  className={`settings-input ${
                    errors.address ? "is-error" : ""
                  }`}
                  value={settings.address}
                  onChange={handleChange}
                />
              </div>
              {errors.address && (
                <div className="settings-error">
                  <FaExclamationTriangle /> {errors.address}
                </div>
              )}
            </div>

            <div className="settings-row">
              <div className="settings-field">
                <label className="settings-label">Working Hours</label>
                <div className="settings-input-icon">
                  <FaClock className="settings-input-icon__icon" />
                  <input
                    type="text"
                    name="workingHours"
                    className="settings-input"
                    value={settings.workingHours}
                    onChange={handleChange}
                    placeholder="Mon – Sat: 9 AM – 6 PM"
                  />
                </div>
              </div>

              <div className="settings-field">
                <label className="settings-label">Closed Days</label>
                <input
                  type="text"
                  name="closedDays"
                  className="settings-input"
                  value={settings.closedDays}
                  onChange={handleChange}
                  placeholder="Sunday"
                />
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === "social") {
      return (
        <div className="settings-panel">
          <div className="settings-panel__header">
            <div className="settings-panel__icon">
              <FaShareAlt />
            </div>
            <div className="settings-panel__header-text">
              <h2>Social Media</h2>
              <p>Links shown in Footer and Contact page. Leave blank to hide an icon.</p>
            </div>
          </div>

          <div className="settings-panel__body">
            <div className="settings-field">
              <label className="settings-label">Facebook</label>
              <div className="settings-input-icon">
                <FaFacebookF className="settings-input-icon__icon" />
                <input
                  type="url"
                  name="facebook"
                  className="settings-input"
                  value={settings.facebook}
                  onChange={handleChange}
                  placeholder="https://facebook.com/yourpage"
                />
              </div>
            </div>

            <div className="settings-field">
              <label className="settings-label">Instagram</label>
              <div className="settings-input-icon">
                <FaInstagram className="settings-input-icon__icon" />
                <input
                  type="url"
                  name="instagram"
                  className="settings-input"
                  value={settings.instagram}
                  onChange={handleChange}
                  placeholder="https://instagram.com/yourhandle"
                />
              </div>
            </div>

            <div className="settings-field">
              <label className="settings-label">LinkedIn</label>
              <div className="settings-input-icon">
                <FaLinkedinIn className="settings-input-icon__icon" />
                <input
                  type="url"
                  name="linkedin"
                  className="settings-input"
                  value={settings.linkedin}
                  onChange={handleChange}
                  placeholder="https://linkedin.com/company/yourcompany"
                />
              </div>
            </div>

            <div className="settings-field">
              <label className="settings-label">Twitter / X</label>
              <div className="settings-input-icon">
                <FaTwitter className="settings-input-icon__icon" />
                <input
                  type="url"
                  name="twitter"
                  className="settings-input"
                  value={settings.twitter}
                  onChange={handleChange}
                  placeholder="https://twitter.com/yourhandle"
                />
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === "seo") {
      return (
        <div className="settings-panel">
          <div className="settings-panel__header">
            <div className="settings-panel__icon">
              <FaSearch />
            </div>
            <div className="settings-panel__header-text">
              <h2>SEO Settings</h2>
              <p>Controls how your website appears in Google search results.</p>
            </div>
          </div>

          <div className="settings-panel__body">
            <div className="settings-field">
              <label className="settings-label">
                Meta Title <span>*</span>
              </label>
              <input
                type="text"
                name="metaTitle"
                className={`settings-input ${
                  errors.metaTitle ? "is-error" : ""
                }`}
                value={settings.metaTitle}
                onChange={handleChange}
                maxLength={60}
              />
              <small className="settings-hint">
                {settings.metaTitle.length} / 60 characters — recommended
                ≤ 60 for best display in Google.
              </small>
              {errors.metaTitle && (
                <div className="settings-error">
                  <FaExclamationTriangle /> {errors.metaTitle}
                </div>
              )}
            </div>

            <div className="settings-field">
              <label className="settings-label">
                Meta Description <span>*</span>
              </label>
              <textarea
                name="metaDescription"
                className={`settings-textarea ${
                  errors.metaDescription ? "is-error" : ""
                }`}
                value={settings.metaDescription}
                onChange={handleChange}
                rows={3}
                maxLength={160}
              />
              <small className="settings-hint">
                {settings.metaDescription.length} / 160 characters — this
                appears under the title in Google search results.
              </small>
              {errors.metaDescription && (
                <div className="settings-error">
                  <FaExclamationTriangle /> {errors.metaDescription}
                </div>
              )}
            </div>

            <div className="settings-field">
              <label className="settings-label">Meta Keywords</label>
              <input
                type="text"
                name="metaKeywords"
                className="settings-input"
                value={settings.metaKeywords}
                onChange={handleChange}
                placeholder="construction, residential, commercial, …"
              />
              <small className="settings-hint">
                Comma-separated. Not used much by Google but helps internal
                search.
              </small>
            </div>

            <div className="settings-field">
              <label className="settings-label">Google Analytics ID</label>
              <div className="settings-input-icon">
                <FaGlobe className="settings-input-icon__icon" />
                <input
                  type="text"
                  name="googleAnalyticsId"
                  className="settings-input"
                  value={settings.googleAnalyticsId}
                  onChange={handleChange}
                  placeholder="G-XXXXXXXXXX"
                />
              </div>
              <small className="settings-hint">
                Optional. Add your Google Analytics 4 measurement ID.
              </small>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === "account") {
      return (
        <div className="settings-panel">
          <div className="settings-panel__header">
            <div className="settings-panel__icon">
              <FaUser />
            </div>
            <div className="settings-panel__header-text">
              <h2>Admin Account</h2>
              <p>Your personal admin login details. Keep them secure.</p>
            </div>
          </div>

          <div className="settings-panel__body">
            <div className="settings-field">
              <label className="settings-label">
                Admin Name <span>*</span>
              </label>
              <input
                type="text"
                name="adminName"
                className={`settings-input ${
                  errors.adminName ? "is-error" : ""
                }`}
                value={settings.adminName}
                onChange={handleChange}
              />
              {errors.adminName && (
                <div className="settings-error">
                  <FaExclamationTriangle /> {errors.adminName}
                </div>
              )}
            </div>

            <div className="settings-field">
              <label className="settings-label">
                Admin Email <span>*</span>
              </label>
              <div className="settings-input-icon">
                <FaEnvelope className="settings-input-icon__icon" />
                <input
                  type="email"
                  name="adminEmail"
                  className={`settings-input ${
                    errors.adminEmail ? "is-error" : ""
                  }`}
                  value={settings.adminEmail}
                  onChange={handleChange}
                />
              </div>
              {errors.adminEmail && (
                <div className="settings-error">
                  <FaExclamationTriangle /> {errors.adminEmail}
                </div>
              )}
            </div>

            <hr
              style={{
                border: "none",
                borderTop: "1px solid var(--sc-border)",
                margin: "1.5rem 0",
              }}
            />

            <h3
              style={{
                fontSize: "0.9375rem",
                color: "var(--sc-primary)",
                marginBottom: "1rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <FaLock style={{ color: "var(--sc-accent)" }} /> Change Password
            </h3>

            <div className="settings-field">
              <label className="settings-label">Current Password</label>
              <div className="settings-password">
                <input
                  type={showPw.current ? "text" : "password"}
                  name="currentPassword"
                  className={`settings-input ${
                    errors.currentPassword ? "is-error" : ""
                  }`}
                  value={settings.currentPassword}
                  onChange={handleChange}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="settings-password__toggle"
                  onClick={() =>
                    setShowPw((p) => ({ ...p, current: !p.current }))
                  }
                  aria-label="Toggle current password visibility"
                >
                  {showPw.current ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.currentPassword && (
                <div className="settings-error">
                  <FaExclamationTriangle /> {errors.currentPassword}
                </div>
              )}
            </div>

            <div className="settings-row">
              <div className="settings-field">
                <label className="settings-label">New Password</label>
                <div className="settings-password">
                  <input
                    type={showPw.new ? "text" : "password"}
                    name="newPassword"
                    className={`settings-input ${
                      errors.newPassword ? "is-error" : ""
                    }`}
                    value={settings.newPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="settings-password__toggle"
                    onClick={() =>
                      setShowPw((p) => ({ ...p, new: !p.new }))
                    }
                    aria-label="Toggle new password visibility"
                  >
                    {showPw.new ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {errors.newPassword && (
                  <div className="settings-error">
                    <FaExclamationTriangle /> {errors.newPassword}
                  </div>
                )}
              </div>

              <div className="settings-field">
                <label className="settings-label">Confirm Password</label>
                <div className="settings-password">
                  <input
                    type={showPw.confirm ? "text" : "password"}
                    name="confirmPassword"
                    className={`settings-input ${
                      errors.confirmPassword ? "is-error" : ""
                    }`}
                    value={settings.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="settings-password__toggle"
                    onClick={() =>
                      setShowPw((p) => ({ ...p, confirm: !p.confirm }))
                    }
                    aria-label="Toggle confirm password visibility"
                  >
                    {showPw.confirm ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <div className="settings-error">
                    <FaExclamationTriangle /> {errors.confirmPassword}
                  </div>
                )}
              </div>
            </div>

            <small className="settings-hint" style={{ display: "block", marginTop: "0.5rem" }}>
              Leave all three password fields blank to keep your current
              password unchanged.
            </small>
          </div>
        </div>
      );
    }

    return null;
  };

  /* ---------- Render ---------- */
  return (
    <>
      <SettingsStyles />

      <main className="admin-settings">
        <div className="sc-container">
          {/* ============ HEADER ============ */}
          <div className="admin-settings__header">
            <div className="admin-settings__header-text">
              <h1>Website Settings</h1>
              <p>
                Manage company info, contact details, social links, and SEO.
              </p>
            </div>

            <div className="admin-settings__actions">
              <button
                type="button"
                className="admin-btn admin-btn--outline"
                onClick={handleReset}
                disabled={!isDirty || saving}
              >
                <FaUndo /> Reset
              </button>
              <button
                type="button"
                className="admin-btn admin-btn--primary"
                onClick={handleSave}
                disabled={!isDirty || saving}
              >
                {saving ? (
                  <>
                    <FaSpinner className="fa-spin" /> Saving…
                  </>
                ) : (
                  <>
                    <FaSave /> Save Changes
                  </>
                )}
              </button>
            </div>
          </div>

          {/* ============ LAYOUT ============ */}
          <div className="admin-settings__layout">
            {/* Tabs */}
            <aside className="settings-tabs" role="tablist">
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.key}
                  className={`settings-tab ${
                    activeTab === tab.key ? "is-active" : ""
                  }`}
                  onClick={() => {
                    setActiveTab(tab.key);
                    setErrors({});
                  }}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </aside>

            {/* Panel */}
            <div>{renderPanel()}</div>
          </div>
        </div>
      </main>

      {/* ============ SUCCESS TOAST ============ */}
      <AnimatePresence>
        {savedToast && (
          <motion.div
            className="settings-toast"
            initial={{ opacity: 0, x: 60, y: 0 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 60, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <FaCheckCircle />
            <div>
              <strong>Settings saved successfully!</strong>
              <span>Your changes are now live on the website.</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}