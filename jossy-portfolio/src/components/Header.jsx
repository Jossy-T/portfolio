import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { FaBars, FaMoon, FaSun, FaTimes } from "react-icons/fa";
import { PROFILE } from "../data/portfolioData";

export default function Header({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (e, sectionId) => {
    e.preventDefault();
    setMenuOpen(false);
    if (location.pathname !== "/") {
      navigate(`/#${sectionId}`);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand-group">
          <Link to="/" className="brand-link" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark">{PROFILE.shortBrand}</span>
            <span>{PROFILE.name}</span>
          </Link>
          <span className="availability-pill">
            <span className="pulse-dot" aria-hidden="true" />
            <span>Open to work</span>
          </span>
        </div>

        <nav className="nav-desktop" aria-label="Primary navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
          >
            Home
          </NavLink>
          <NavLink
            to="/aboutme"
            className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
          >
            About
          </NavLink>
          <a
            href="/#projects"
            className="nav-link"
            onClick={(e) => handleSectionLink(e, "projects")}
          >
            Projects
          </a>
          <a
            href="/#contact"
            className="nav-link"
            onClick={(e) => handleSectionLink(e, "contact")}
          >
            Contact
          </a>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            {theme === "dark" ? <FaSun /> : <FaMoon />}
          </button>

          <a
            href="/#contact"
            className="btn btn-primary btn-sm header-cta"
            onClick={(e) => handleSectionLink(e, "contact")}
          >
            Hire Me
          </a>

          <button
            type="button"
            className="icon-btn menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-drawer" aria-label="Mobile navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/aboutme"
            className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            onClick={() => setMenuOpen(false)}
          >
            About
          </NavLink>
          <a
            href="/#projects"
            className="nav-link"
            onClick={(e) => handleSectionLink(e, "projects")}
          >
            Projects
          </a>
          <a
            href="/#contact"
            className="nav-link"
            onClick={(e) => handleSectionLink(e, "contact")}
          >
            Contact
          </a>
        </nav>
      )}
    </header>
  );
}
