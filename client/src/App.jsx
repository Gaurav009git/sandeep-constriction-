import { Routes, Route } from "react-router-dom";
import Navbar from "./components/common/Navbar.jsx";
import Footer from "./components/common/Footer.jsx";
import Home from "./pages/public/Home.jsx";
import About from "./pages/public/About.jsx";
import Services from "./pages/public/Services.jsx";
import Projects from "./pages/public/Projects.jsx";
import ProjectDetails from "./pages/public/ProjectDetails.jsx";
import Gallery from "./pages/public/Gallery.jsx";
import Contact from "./pages/public/Contact.jsx";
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

export default function App() {
  return (
    <div className="sc-app">
      <Navbar />

      <div className="sc-app__main">
        <Routes>
          {/* ============ PUBLIC ROUTES ============ */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetails />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />

          {/* ============ ADMIN ROUTES ============ */}
          <Route
            path="/admin/login"
            element={<Placeholder title="Admin Login" />}
          />
          <Route
            path="/admin"
            element={<Placeholder title="Admin Dashboard" />}
          />
          <Route
            path="/admin/projects"
            element={<Placeholder title="Projects Management" />}
          />
          <Route
            path="/admin/gallery"
            element={<Placeholder title="Gallery Management" />}
          />
          <Route
            path="/admin/services"
            element={<Placeholder title="Services Management" />}
          />
          <Route
            path="/admin/enquiries"
            element={<Placeholder title="Enquiries Management" />}
          />
          <Route
            path="/admin/settings"
            element={<Placeholder title="Settings" />}
          />

          {/* ============ 404 ============ */}
          <Route
            path="*"
            element={<Placeholder title="404 – Page Not Found" />}
          />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}