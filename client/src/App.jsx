import { useState, useEffect } from "react";
import {
  Routes,
  Route,
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";

/* ---------- Public components ---------- */
import Navbar from "./components/common/Navbar.jsx";
import Footer from "./components/common/Footer.jsx";

/* ---------- Admin components ---------- */
import AdminSidebar from "./components/admin/AdminSidebar.jsx";
import AdminHeader from "./components/admin/AdminHeader.jsx";

/* ---------- Public pages ---------- */
import Home from "./pages/public/Home.jsx";
import About from "./pages/public/About.jsx";
import Services from "./pages/public/Services.jsx";
import Projects from "./pages/public/Projects.jsx";
import ProjectDetails from "./pages/public/ProjectDetails.jsx";
import Gallery from "./pages/public/Gallery.jsx";
import Contact from "./pages/public/Contact.jsx";

/* ---------- Admin pages ---------- */
import AdminLogin from "./pages/admin/Login.jsx";
import Dashboard from "./pages/admin/Dashboard.jsx";
import AdminProjects from "./pages/admin/Projects.jsx";
import AdminGallery from "./pages/admin/Gallery.jsx";
import AdminServices from "./pages/admin/Services.jsx";
import AdminEnquiries from "./pages/admin/Enquiries.jsx";
import AdminSettings from "./pages/admin/Settings.jsx";

import "./App.css";

function Placeholder({ title }) {
  return (
    <main className="sc-page">
      <div className="sc-container">
        <h1>{title}</h1>
        <p className="sc-text-muted">Page under construction.</p>
      </div>
    </main>
  );
}

/* ---------- Auth guard ---------- */
function AdminProtectedRoute() {
  const token = localStorage.getItem("sc_admin_token");
  if (!token) return <Navigate to="/admin/login" replace />;
  return <Outlet />;
}

/* ---------- Admin layout ---------- */
function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  return (
    <>
      <style>{`
        .admin-shell { min-height: 100vh; background: var(--sc-light); }
        .admin-shell__main {
          margin-left: 260px;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        .admin-shell__content { flex: 1; min-height: 0; }
        @media (max-width: 992px) {
          .admin-shell__main { margin-left: 0; }
        }
      `}</style>

      <div className="admin-shell">
        <AdminSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <div className="admin-shell__main">
          <AdminHeader onMenuClick={() => setSidebarOpen(true)} />

          <div className="admin-shell__content">
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}

/* ---------- App ---------- */
export default function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div className="sc-app">
      {!isAdminRoute && <Navbar />}

      <div className="sc-app__main">
        <Routes>
          {/* PUBLIC */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetails />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />

          {/* ADMIN LOGIN */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* ADMIN PROTECTED */}
          <Route element={<AdminProtectedRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="projects" element={<AdminProjects />} />
              <Route path="gallery" element={<AdminGallery />} />
              <Route path="services" element={<AdminServices />} />
              <Route path="enquiries" element={<AdminEnquiries />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>
          </Route>

          {/* 404 */}
          <Route
            path="*"
            element={<Placeholder title="404 – Page Not Found" />}
          />
        </Routes>
      </div>

      {!isAdminRoute && <Footer />}
    </div>
  );
}