import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaBolt,
  FaCss3Alt,
  FaHtml5,
  FaJs,
  FaLayerGroup,
  FaMobileAlt,
  FaReact,
  FaRoute,
} from "react-icons/fa";
import portrait from "../images/photo_2024-06-13_23-23-07.jpg";
import { PROFILE, PROJECTS, SKILLS } from "../data/portfolioData";
import ContactSection from "../components/ContactSection";

const SKILL_ICONS = {
  HTML5: <FaHtml5 />,
  CSS3: <FaCss3Alt />,
  "JavaScript (ES6+)": <FaJs />,
  React: <FaReact />,
  Redux: <FaLayerGroup />,
  "React Router": <FaRoute />,
  "Framer Motion": <FaBolt />,
  "Responsive Design": <FaMobileAlt />,
};

export default function Aboutme() {
  return (
    <div>
      {/* ABOUT HERO */}
      <section className="section-compact" style={{ paddingTop: "48px" }}>
        <div className="container">
          <motion.div
            className="about-hero-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <img
              src={portrait}
              alt="Yosef Tanu"
              className="about-avatar"
            />
            <div>
              <span className="section-eyebrow">About Me</span>
              <h1 className="section-title" style={{ marginBottom: "6px" }}>
                Turning ideas into{" "}
                <span className="gradient-text">engaging interfaces</span>
              </h1>
              <p className="about-lead">
                Hi, I&apos;m <strong>{PROFILE.name}</strong>, a passionate{" "}
                <strong>front-end developer</strong> who loves transforming concepts
                into clean, responsive, and user-friendly websites. I enjoy writing
                maintainable code and bringing designs to life with thoughtful,
                interactive features that elevate the user experience.
              </p>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "12px",
                  marginTop: "22px",
                }}
              >
                <a href="#contact" className="btn btn-primary">
                  <span>Let&apos;s Work Together</span>
                  <FaArrowRight />
                </a>
                <Link to="/#projects" className="btn btn-secondary">
                  <span>View Featured Projects</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SKILLS BENTO */}
      <section className="section-compact">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Tech Stack</span>
            <h2 className="section-title">
              Skills &amp; <span className="gradient-text">Capabilities</span>
            </h2>
            <p className="section-subtitle">
              Focused on modern front-end fundamentals, scalable React architecture,
              and polished visual motion.
            </p>
          </div>

          <div className="skills-bento">
            {SKILLS.map((group) => (
              <motion.div
                key={group.category}
                className="bento-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
              >
                <h3 className="bento-card-title">{group.category}</h3>
                <div className="skill-items-grid">
                  {group.items.map((skill) => (
                    <div key={skill.name} className="skill-tile">
                      <span className="skill-tile-icon">
                        {SKILL_ICONS[skill.name]}
                      </span>
                      <div>
                        <div className="skill-tile-name">{skill.name}</div>
                        <div className="skill-tile-level">{skill.level}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STORY & PROJECT HIGHLIGHTS */}
      <section className="section-compact">
        <div className="container">
          <div className="bio-projects-grid">
            <motion.div
              className="bento-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
            >
              <span className="section-eyebrow">My Journey</span>
              <h3 className="bento-card-title" style={{ marginTop: "6px" }}>
                How did I get into coding &amp; design?
              </h3>
              <p className="story-text">
                I started coding out of a genuine passion for problem solving and
                curiosity about how modern web products work under the hood.
              </p>
              <p className="story-text" style={{ marginBottom: 0 }}>
                Today, I focus on building user-friendly React applications—combining
                structured state management, responsive CSS layouts, and smooth
                animations so every visitor enjoys an intuitive experience.
              </p>
            </motion.div>

            <motion.div
              className="bento-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
            >
              <span className="section-eyebrow">Project Highlights</span>
              <h3 className="bento-card-title" style={{ marginTop: "6px" }}>
                What I&apos;ve Built
              </h3>
              {PROJECTS.map((project) => (
                <div key={project.id} className="highlight-item">
                  <div className="highlight-item-title">{project.title}</div>
                  <div className="highlight-item-desc">{project.summary}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
