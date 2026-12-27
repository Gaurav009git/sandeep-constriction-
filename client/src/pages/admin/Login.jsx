import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaHardHat,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaSignInAlt,
  FaArrowLeft,
  FaShieldAlt,
  FaCheckCircle,
  FaExclamationCircle,
  FaInfoCircle,
  FaChartLine,
  FaUsers,
  FaCog,
} from "react-icons/fa";

/* ---------- Demo credentials (replace with real API later) ---------- */
const DEMO_EMAIL = "admin@sandeepconstruction.com";
const DEMO_PASSWORD = "admin123";

const TOKEN_KEY = "sc_admin_token";
const EMAIL_KEY = "sc_admin_email";
const REMEMBER_KEY = "sc_admin_remember";

/* ============================================================
   EMBEDDED STYLES
   ============================================================ */
function LoginStyles() {
  return (
    <style>{`
      /* ---------- LAYOUT ---------- */
      .admin-login {
        min-height: 100vh;
        display: grid;
        grid-template-columns: 45% 55%;
        background: var(--sc-white);
      }

      /* ---------- BRAND PANEL ---------- */
      .admin-login__brand {
        position: relative;
        background: linear-gradient(135deg, #17232C 0%, #0F1A21 100%);
        color: var(--sc-white);
        padding: 3rem;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        overflow: hidden;
      }
      .admin-login__brand::before {
        content: "";
        position: absolute;
        top: -120px;
        right: -120px;
        width: 420px;
        height: 420px;
        background: radial-gradient(circle, rgba(196, 154, 85, 0.22) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
      }
      .admin-login__brand::after {
        content: "";
        position: absolute;
        bottom: -100px;
        left: -100px;
        width: 340px;
        height: 340px;
        background: radial-gradient(circle, rgba(196, 154, 85, 0.14) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
      }

      .admin-login__brand-top,
      .admin-login__brand-middle,
      .admin-login__brand-bottom {
        position: relative;
        z-index: 1;
      }

      .admin-login__logo {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        font-family: var(--sc-font-heading);
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--sc-white);
        text-decoration: none;
      }
      .admin-login__logo:hover { color: var(--sc-white); }
      .admin-login__logo svg {
        color: var(--sc-accent);
        width: 1.75rem;
        height: 1.75rem;
      }
      .admin-login__logo-brand { color: var(--sc-white); }
      .admin-login__logo-suffix { color: var(--sc-accent); }

      .admin-login__brand-middle h2 {
        font-size: clamp(1.75rem, 3vw, 2.5rem);
        color: var(--sc-white);
        margin-bottom: 1rem;
        line-height: 1.2;
      }
      .admin-login__brand-middle h2 span {
        color: var(--sc-accent);
      }
      .admin-login__brand-middle p {
        color: rgba(255, 255, 255, 0.78);
        font-size: 1.0625rem;
        line-height: 1.7;
        max-width: 420px;
        margin-bottom: 2rem;
      }

      .admin-login__features {
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }
      .admin-login__feature {
        display: flex;
        align-items: center;
        gap: 0.875rem;
        font-size: 0.9375rem;
        color: rgba(255, 255, 255, 0.92);
        font-weight: 500;
      }
      .admin-login__feature-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 38px;
        height: 38px;
        border-radius: 50%;
        background: rgba(196, 154, 85, 0.15);
        color: var(--sc-accent);
        font-size: 0.9375rem;
        flex-shrink: 0;
      }

      .admin-login__brand-bottom {
        font-size: 0.8125rem;
        color: rgba(255, 255, 255, 0.55);
      }
      .admin-login__brand-bottom p { margin: 0; }

      /* ---------- FORM PANEL ---------- */
      .admin-login__form-panel {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 3rem;
        background: var(--sc-white);
      }

      .admin-login__back {
        position: absolute;
        top: 1.5rem;
        right: 1.5rem;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 1rem;
        background: var(--sc-light);
        border-radius: var(--sc-radius-pill);
        color: var(--sc-primary);
        font-size: 0.875rem;
        font-weight: 600;
        text-decoration: none;
        transition: all var(--sc-transition);
        z-index: 1;
      }
      .admin-login__back:hover {
        background: var(--sc-accent);
        color: var(--sc-primary);
        transform: translateX(-3px);
      }

      .admin-login__form-wrap {
        width: 100%;
        max-width: 420px;
      }

      .admin-login__heading {
        margin-bottom: 2rem;
      }
      .admin-login__heading h1 {
        font-size: clamp(1.5rem, 3vw, 2rem);
        color: var(--sc-primary);
        margin-bottom: 0.5rem;
      }
      .admin-login__heading p {
        color: var(--sc-gray);
        font-size: 0.9375rem;
        margin: 0;
      }

      /* ---------- ERROR BANNER ---------- */
      .admin-login__error-banner {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        padding: 0.875rem 1rem;
        margin-bottom: 1.25rem;
        background: #FDECEA;
        border: 1px solid #F5C2BE;
        border-radius: var(--sc-radius);
        color: #B71C1C;
        font-size: 0.875rem;
        font-weight: 500;
        line-height: 1.5;
      }
      .admin-login__error-banner svg {
        flex-shrink: 0;
        font-size: 1rem;
        margin-top: 0.125rem;
        color: var(--sc-danger);
      }

      .admin-login__info-banner {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        padding: 0.875rem 1rem;
        margin-bottom: 1.25rem;
        background: #EAF2FB;
        border: 1px solid #B8D4EE;
        border-radius: var(--sc-radius);
        color: #0D47A1;
        font-size: 0.875rem;
        font-weight: 500;
        line-height: 1.5;
      }
      .admin-login__info-banner svg {
        flex-shrink: 0;
        font-size: 1rem;
        margin-top: 0.125rem;
        color: var(--sc-info);
      }

      /* ---------- FORM FIELDS ---------- */
      .admin-login__field {
        margin-bottom: 1.25rem;
      }
      .admin-login__label {
        display: block;
        font-size: 0.875rem;
        font-weight: 600;
        color: var(--sc-primary);
        margin-bottom: 0.5rem;
      }
      .admin-login__input-wrap {
        position: relative;
      }
      .admin-login__input-icon {
        position: absolute;
        left: 1rem;
        top: 50%;
        transform: translateY(-50%);
        color: var(--sc-gray);
        font-size: 0.875rem;
        pointer-events: none;
      }
      .admin-login__input {
        width: 100%;
        padding: 0.875rem 1rem 0.875rem 2.75rem;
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
      .admin-login__input:focus {
        outline: none;
        border-color: var(--sc-accent);
        box-shadow: 0 0 0 3px rgba(196, 154, 85, 0.15);
      }
      .admin-login__input.is-error {
        border-color: var(--sc-danger);
      }
      .admin-login__input.is-error:focus {
        box-shadow: 0 0 0 3px rgba(198, 40, 40, 0.12);
      }
      .admin-login__input--password {
        padding-right: 2.75rem;
      }

      .admin-login__password-toggle {
        position: absolute;
        right: 0.75rem;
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
        cursor: pointer;
        transition: color var(--sc-transition), background var(--sc-transition);
      }
      .admin-login__password-toggle:hover {
        color: var(--sc-accent);
        background: var(--sc-light);
      }

      .admin-login__error {
        display: flex;
        align-items: center;
        gap: 0.375rem;
        margin-top: 0.5rem;
        font-size: 0.8125rem;
        color: var(--sc-danger);
        font-weight: 500;
      }
      .admin-login__error svg {
        flex-shrink: 0;
        font-size: 0.75rem;
      }

      /* ---------- REMEMBER + FORGOT ---------- */
      .admin-login__row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 1.5rem;
      }
      .admin-login__check {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 0.875rem;
        color: var(--sc-ink);
        cursor: pointer;
        user-select: none;
      }
      .admin-login__check input {
        width: 16px;
        height: 16px;
        accent-color: var(--sc-accent);
        cursor: pointer;
      }
      .admin-login__forgot {
        background: transparent;
        border: none;
        padding: 0;
        font-family: var(--sc-font-body);
        font-size: 0.875rem;
        font-weight: 600;
        color: var(--sc-accent);
        cursor: pointer;
        transition: color var(--sc-transition);
      }
      .admin-login__forgot:hover {
        color: var(--sc-accent-dark);
        text-decoration: underline;
      }

      /* ---------- SUBMIT BUTTON ---------- */
      .admin-login__submit {
        width: 100%;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        padding: 0.9375rem 1.5rem;
        background: var(--sc-accent);
        color: var(--sc-primary);
        border: none;
        border-radius: var(--sc-radius);
        font-family: var(--sc-font-body);
        font-size: 1rem;
        font-weight: 700;
        cursor: pointer;
        transition: background var(--sc-transition),
          transform var(--sc-transition),
          box-shadow var(--sc-transition);
      }
      .admin-login__submit:hover:not(:disabled) {
        background: var(--sc-accent-dark);
        transform: translateY(-2px);
        box-shadow: var(--sc-shadow);
      }
      .admin-login__submit:disabled {
        opacity: 0.75;
        cursor: not-allowed;
      }
      .admin-login__submit .admin-login__spinner {
        width: 16px;
        height: 16px;
        border: 2px solid rgba(23, 35, 44, 0.25);
        border-top-color: var(--sc-primary);
        border-radius: 50%;
        animation: sc-spin 0.7s linear infinite;
      }
      @keyframes sc-spin { to { transform: rotate(360deg); } }

      /* ---------- DEMO CREDENTIALS ---------- */
      .admin-login__demo {
        margin-top: 1.5rem;
        padding: 1rem 1.125rem;
        background: var(--sc-light);
        border: 1px dashed var(--sc-accent);
        border-radius: var(--sc-radius);
        font-size: 0.8125rem;
        line-height: 1.6;
      }
      .admin-login__demo-title {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-weight: 700;
        color: var(--sc-primary);
        font-size: 0.75rem;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        margin-bottom: 0.5rem;
      }
      .admin-login__demo-title svg {
        color: var(--sc-accent);
      }
      .admin-login__demo-row {
        display: flex;
        justify-content: space-between;
        gap: 1rem;
        padding: 0.25rem 0;
      }
      .admin-login__demo-label {
        color: var(--sc-gray);
        font-weight: 500;
      }
      .admin-login__demo-value {
        color: var(--sc-primary);
        font-weight: 600;
        font-family: "SF Mono", Menlo, Consolas, monospace;
        font-size: 0.75rem;
        word-break: break-all;
        text-align: right;
      }

      /* ---------- SECURITY NOTE ---------- */
      .admin-login__security {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        margin-top: 1.5rem;
        font-size: 0.8125rem;
        color: var(--sc-gray);
      }
      .admin-login__security svg {
        color: var(--sc-accent);
      }

      /* ---------- RESPONSIVE ---------- */
      @media (max-width: 992px) {
        .admin-login {
          grid-template-columns: 1fr;
          grid-template-rows: auto 1fr;
        }
        .admin-login__brand {
          padding: 2rem 1.5rem;
        }
        .admin-login__brand-middle {
          display: none;
        }
        .admin-login__brand-bottom {
          display: none;
        }
        .admin-login__form-panel {
          padding: 2.5rem 1.5rem 3rem;
          align-items: flex-start;
        }
        .admin-login__back {
          top: 1rem;
          right: 1rem;
        }
      }

      @media (max-width: 575px) {
        .admin-login__brand {
          padding: 1.5rem 1.25rem;
        }
        .admin-login__logo {
          font-size: 1.0625rem;
        }
        .admin-login__logo svg {
          width: 1.5rem;
          height: 1.5rem;
        }
        .admin-login__form-panel {
          padding: 2rem 1.25rem 2.5rem;
        }
        .admin-login__row {
          flex-wrap: wrap;
          gap: 0.75rem;
        }
        .admin-login__back {
          font-size: 0.8125rem;
          padding: 0.375rem 0.75rem;
        }
        .admin-login__demo-row {
          flex-direction: column;
          gap: 0.125rem;
        }
        .admin-login__demo-value {
          text-align: left;
        }
      }
    `}</style>
  );
}

/* ============================================================
   ADMIN LOGIN PAGE
   ============================================================ */
export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const [resetInfo, setResetInfo] = useState("");

  /* Redirect if already authenticated */
  useEffect(() => {
    if (localStorage.getItem(TOKEN_KEY)) {
      navigate("/admin", { replace: true });
    }
  }, [navigate]);

  /* ---------- Handlers ---------- */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({
      ...f,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((p) => ({ ...p, [name]: undefined }));
    }
    if (authError) setAuthError("");
  };

  const validate = () => {
    const errs = {};

    if (!form.email.trim()) {
      errs.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }

    if (!form.password) {
      errs.password = "Password is required.";
    } else if (form.password.length < 6) {
      errs.password = "Password must be at least 6 characters.";
    }

    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setResetInfo("");

    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    setAuthError("");

    /* Simulate API call (replace with real backend later) */
    setTimeout(() => {
      const emailMatches =
        form.email.trim().toLowerCase() === DEMO_EMAIL.toLowerCase();
      const passwordMatches = form.password === DEMO_PASSWORD;

      if (emailMatches && passwordMatches) {
        /* Persist session */
        localStorage.setItem(TOKEN_KEY, `demo-token-${Date.now()}`);
        localStorage.setItem(EMAIL_KEY, form.email.trim().toLowerCase());

        if (form.remember) {
          localStorage.setItem(REMEMBER_KEY, "1");
        } else {
          localStorage.removeItem(REMEMBER_KEY);
        }

        navigate("/admin", { replace: true });
      } else {
        setAuthError("Invalid email or password. Please try again.");
        setLoading(false);
      }
    }, 800);
  };

  const handleForgot = () => {
    setResetInfo(
      "Password reset is not available in demo mode. Contact admin@sandeepconstruction.com for assistance."
    );
    setTimeout(() => setResetInfo(""), 6000);
  };

  /* ---------- Render ---------- */
  return (
    <>
      <LoginStyles />

      <div className="admin-login">
        {/* ============ BRAND PANEL ============ */}
        <motion.aside
          className="admin-login__brand"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="admin-login__brand-top">
            <Link to="/" className="admin-login__logo">
              <FaHardHat />
              <span className="admin-login__logo-brand">Sandeep</span>
              <span className="admin-login__logo-suffix">Construction</span>
            </Link>
          </div>

          <div className="admin-login__brand-middle">
            <h2>
              Welcome Back, <span>Admin</span>
            </h2>
            <p>
              Sign in to manage your projects, gallery, services, and
              enquiries — all in one place.
            </p>

            <div className="admin-login__features">
              <div className="admin-login__feature">
                <span className="admin-login__feature-icon">
                  <FaChartLine />
                </span>
                Real-time project overview and analytics
              </div>
              <div className="admin-login__feature">
                <span className="admin-login__feature-icon">
                  <FaUsers />
                </span>
                Manage enquiries from every client
              </div>
              <div className="admin-login__feature">
                <span className="admin-login__feature-icon">
                  <FaCog />
                </span>
                Full control over site content
              </div>
            </div>
          </div>

          <div className="admin-login__brand-bottom">
            <p>© {new Date().getFullYear()} Sandeep Construction</p>
          </div>
        </motion.aside>

        {/* ============ FORM PANEL ============ */}
        <motion.main
          className="admin-login__form-panel"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Link to="/" className="admin-login__back">
            <FaArrowLeft /> Back to Website
          </Link>

          <div className="admin-login__form-wrap">
            {/* Heading */}
            <div className="admin-login__heading">
              <span className="sc-eyebrow">Admin Access</span>
              <h1>Sign In</h1>
              <p>Enter your credentials to access the admin panel.</p>
            </div>

            {/* Auth error */}
            {authError && (
              <motion.div
                className="admin-login__error-banner"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <FaExclamationCircle />
                <span>{authError}</span>
              </motion.div>
            )}

            {/* Forgot password info */}
            {resetInfo && (
              <motion.div
                className="admin-login__info-banner"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <FaInfoCircle />
                <span>{resetInfo}</span>
              </motion.div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate>
              {/* Email */}
              <div className="admin-login__field">
                <label className="admin-login__label" htmlFor="email">
                  Email Address
                </label>
                <div className="admin-login__input-wrap">
                  <FaEnvelope className="admin-login__input-icon" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={`admin-login__input ${
                      errors.email ? "is-error" : ""
                    }`}
                    placeholder="admin@sandeepconstruction.com"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    autoFocus
                  />
                </div>
                {errors.email && (
                  <div className="admin-login__error">
                    <FaExclamationCircle /> {errors.email}
                  </div>
                )}
              </div>

              {/* Password */}
              <div className="admin-login__field">
                <label className="admin-login__label" htmlFor="password">
                  Password
                </label>
                <div className="admin-login__input-wrap">
                  <FaLock className="admin-login__input-icon" />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    className={`admin-login__input admin-login__input--password ${
                      errors.password ? "is-error" : ""
                    }`}
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="admin-login__password-toggle"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    tabIndex={-1}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {errors.password && (
                  <div className="admin-login__error">
                    <FaExclamationCircle /> {errors.password}
                  </div>
                )}
              </div>

              {/* Remember + Forgot */}
              <div className="admin-login__row">
                <label className="admin-login__check">
                  <input
                    type="checkbox"
                    name="remember"
                    checked={form.remember}
                    onChange={handleChange}
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  className="admin-login__forgot"
                  onClick={handleForgot}
                >
                  Forgot password?
                </button>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="admin-login__submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="admin-login__spinner" />
                    Signing in…
                  </>
                ) : (
                  <>
                    <FaSignInAlt /> Sign In
                  </>
                )}
              </button>
            </form>

            {/* Demo credentials */}
            <div className="admin-login__demo">
              <div className="admin-login__demo-title">
                <FaCheckCircle /> Demo Credentials
              </div>
              <div className="admin-login__demo-row">
                <span className="admin-login__demo-label">Email</span>
                <span className="admin-login__demo-value">{DEMO_EMAIL}</span>
              </div>
              <div className="admin-login__demo-row">
                <span className="admin-login__demo-label">Password</span>
                <span className="admin-login__demo-value">{DEMO_PASSWORD}</span>
              </div>
            </div>

            {/* Security note */}
            <div className="admin-login__security">
              <FaShieldAlt /> Protected by secure authentication
            </div>
          </div>
        </motion.main>
      </div>
    </>
  );
}