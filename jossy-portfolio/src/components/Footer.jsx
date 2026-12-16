import { Link } from "react-router-dom";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaPhone,
  FaTelegram,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { PROFILE } from "../data/portfolioData";

const SOCIAL_ICONS = {
  Telegram: <FaTelegram />,
  GitHub: <FaGithub />,
  LinkedIn: <FaLinkedin />,
  Instagram: <FaInstagram />,
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-link">
              <span className="brand-mark">{PROFILE.shortBrand}</span>
              <span>{PROFILE.name}</span>
            </Link>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "0.9rem",
                marginTop: "10px",
                maxWidth: "360px",
                lineHeight: 1.6,
              }}
            >
              Front-End Web Developer crafting responsive, accessible, and
              interactive React applications.
            </p>
          </div>

          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/aboutme">About</Link>
            <a href={`mailto:${PROFILE.email}`}>
              <MdEmail style={{ verticalAlign: "middle", marginRight: "6px" }} />
              Email
            </a>
            <a href={PROFILE.phoneHref}>
              <FaPhone style={{ verticalAlign: "middle", marginRight: "6px" }} />
              {PROFILE.phone}
            </a>
          </div>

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
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {year} {PROFILE.name}. All rights reserved.
          </span>
          <span>Built with React &amp; Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
