import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaCheckCircle,
  FaCode,
  FaGithub,
  FaInstagram,
  FaLayerGroup,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPalette,
  FaReact,
  FaTelegram,
} from "react-icons/fa";
import portrait from "../images/photo_2024-06-13_23-23-07.jpg";
import {
  PROFILE,
  PROJECTS,
  SERVICES,
  VALUE_PILLARS,
} from "../data/portfolioData";
import ContactSection from "../components/ContactSection";
import ProjectModal from "../components/ProjectModal";

const SOCIAL_ICONS = {
  Telegram: <FaTelegram />,
  GitHub: <FaGithub />,
  LinkedIn: <FaLinkedin />,
  Instagram: <FaInstagram />,
};

const SERVICE_ICONS = {
  interfaces: <FaPalette />,
  webapps: <FaCode />,
  polish: <FaLayerGroup />,
};

function useRotatingText(words) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState(words[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    let delay = isDeleting ? 45 : 75;

    if (!isDeleting && displayed === currentWord) {
      delay = 1900;
    } else if (isDeleting && displayed === "") {
      delay = 280;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && displayed === currentWord) {
        setIsDeleting(true);
      } else if (isDeleting && displayed === "") {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      } else if (isDeleting) {
        setDisplayed(currentWord.slice(0, displayed.length - 1));
      } else {
        setDisplayed(currentWord.slice(0, displayed.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [displayed, isDeleting, wordIndex, words]);

  return displayed;
}

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const typedRole = useRotatingText(PROFILE.rotatingRoles);

  const categories = ["All", "React", "JavaScript"];
  const visibleProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const scrollToProjects = (e) => {
    e.preventDefault();
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="container hero-grid">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <span className="hero-greeting">
              <span className="pulse-dot" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </span>

            <h1 className="hero-title">
              Hi, I&apos;m <span className="gradient-text">{PROFILE.name}</span>
            </h1>

            <div className="hero-role-row" aria-live="polite">
              <span className="role-prefix">&gt;_</span>
              <span>{typedRole}</span>
              <span className="typing-caret" aria-hidden="true" />
            </div>

            <p className="hero-tagline">{PROFILE.tagline}</p>

            <div className="hero-cta-group">
              <a
                href="#projects"
                className="btn btn-primary"
                onClick={scrollToProjects}
              >
                <span>Explore Projects</span>
                <FaArrowRight />
              </a>
              <Link to="/aboutme" className="btn btn-secondary">
                <span>About Me &amp; Skills</span>
              </Link>
            </div>

            <div className="hero-meta-row">
              <div className="social-pill-row">
                {PROFILE.socials.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-circle"
                    aria-label={item.label}
                    title={item.label}
                  >
                    {SOCIAL_ICONS[item.label]}
                  </a>
                ))}
              </div>
              <span className="location-chip">
                <FaMapMarkerAlt style={{ color: "var(--accent-gold)" }} />
                <span>{PROFILE.location}</span>
              </span>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          >
            <div className="portrait-frame">
              <div className="portrait-inner">
                <img
                  src={portrait}
                  alt="Yosef Tanu — Front-End Web Developer"
                  className="portrait-img"
                />
                <div className="portrait-overlay-card">
                  <div>
                    <div className="portrait-overlay-title">{PROFILE.name}</div>
                    <div className="portrait-overlay-sub">
                      React &bull; JavaScript &bull; UI Craft
                    </div>
                  </div>
                  <a
                    href="#contact"
                    className="btn btn-primary btn-sm"
                    onClick={(e) => {
                      e.preventDefault();
                      const el = document.getElementById("contact");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Let&apos;s Talk
                  </a>
                </div>
              </div>

              <span className="floating-chip floating-chip-top">
                <FaReact style={{ color: "var(--accent-cyan)" }} />
                <span>React.js</span>
              </span>

              <span className="floating-chip floating-chip-mid">
                <FaCode style={{ color: "var(--accent-gold)" }} />
                <span>Clean UI</span>
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* VALUE PILLARS */}
      <section className="section-compact">
        <div className="container">
          <div className="pillars-grid">
            {VALUE_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.id}
                className="pillar-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <div className="pillar-metric">{pillar.metric}</div>
                <div className="pillar-label">{pillar.label}</div>
                <p className="pillar-desc">{pillar.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section id="projects" className="section">
        <div className="container">
          <div className="projects-topbar">
            <div className="section-header">
              <span className="section-eyebrow">Selected Work</span>
              <h2 className="section-title">
                Projects built for <span className="gradient-text">real users</span>
              </h2>
              <p className="section-subtitle">
                Explore interactive front-end builds showcasing React state
                architecture, clean JavaScript logic, and responsive UI craft.
              </p>
            </div>

            <div className="filter-tabs" role="tablist" aria-label="Filter projects">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === category}
                  className={`filter-tab${activeFilter === category ? " active" : ""}`}
                  onClick={() => setActiveFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid">
            {visibleProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                className="project-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <div>
                  <div className="project-card-top">
                    <span className="project-badge">{project.badge}</span>
                    <span className="project-category">{project.category}</span>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>
                  <div className="stack-list">
                    {project.stack.map((tech) => (
                      <span key={tech} className="stack-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="project-actions">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setSelectedProject(project)}
                  >
                    <span>View Case Study</span>
                    <FaArrowRight />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES / HOW I HELP */}
      <section className="section-compact">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">What I Deliver</span>
            <h2 className="section-title">
              How I help teams &amp; <span className="gradient-text">clients win</span>
            </h2>
            <p className="section-subtitle">
              From crisp landing pages to full React interfaces, every project is
              crafted with maintainability, speed, and visual polish in mind.
            </p>
          </div>

          <div className="services-grid">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.id}
                className="service-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <div className="service-icon">{SERVICE_ICONS[service.id]}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-summary">{service.summary}</p>
                <ul className="check-list">
                  {service.deliverables.map((item) => (
                    <li key={item}>
                      <FaCheckCircle className="check-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
