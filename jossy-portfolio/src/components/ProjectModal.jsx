import { useEffect } from "react";
import { FaCheckCircle, FaTimes } from "react-icons/fa";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="project-badge">{project.badge}</span>
            <h3
              id="project-modal-title"
              style={{ fontSize: "1.6rem", marginTop: "10px" }}
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close project details"
          >
            <FaTimes />
          </button>
        </div>

        <p style={{ color: "var(--text-secondary)", lineHeight: 1.65 }}>
          {project.summary}
        </p>

        <div className="modal-section">
          <h4>The Challenge</h4>
          <p>{project.problem}</p>
        </div>

        <div className="modal-section">
          <h4>Engineering Approach</h4>
          <p>{project.solution}</p>
        </div>

        <div className="modal-section">
          <h4>Key Highlights</h4>
          <ul className="check-list" style={{ marginTop: "8px" }}>
            {project.highlights.map((item) => (
              <li key={item}>
                <FaCheckCircle className="check-icon" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4>Tech Stack</h4>
          <div className="stack-list" style={{ marginTop: "8px", marginBottom: 0 }}>
            {project.stack.map((tech) => (
              <span key={tech} className="stack-pill">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
