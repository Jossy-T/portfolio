import { useState } from "react";
import { FaCheck, FaCopy, FaPaperPlane, FaPhone, FaTelegram } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { PROFILE } from "../data/portfolioData";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formState.name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Let&apos;s Collaborate</span>
          <h2 className="section-title">
            Ready to build something <span className="gradient-text">memorable</span>?
          </h2>
          <p className="section-subtitle">
            Whether you need a modern landing page, an interactive React web app, or a
            dedicated front-end developer for your team, I&apos;d love to hear from you.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-panel">
            <div>
              <h3 style={{ fontSize: "1.3rem", marginBottom: "8px" }}>
                Direct Contact Channels
              </h3>
              <p
                style={{
                  color: "var(--text-secondary)",
                  fontSize: "0.94rem",
                  lineHeight: 1.6,
                  marginBottom: "20px",
                }}
              >
                Reach out directly via email, phone, or Telegram for quick responses.
              </p>

              <div className="contact-methods">
                <div className="contact-method-card">
                  <div className="contact-method-info">
                    <span className="contact-method-icon">
                      <MdEmail />
                    </span>
                    <div>
                      <div className="contact-method-label">Email</div>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="contact-method-value"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                  >
                    {copied ? <FaCheck /> : <FaCopy />}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>

                <div className="contact-method-card">
                  <div className="contact-method-info">
                    <span className="contact-method-icon">
                      <FaPhone />
                    </span>
                    <div>
                      <div className="contact-method-label">Phone</div>
                      <a href={PROFILE.phoneHref} className="contact-method-value">
                        {PROFILE.phone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="contact-method-card">
                  <div className="contact-method-info">
                    <span className="contact-method-icon">
                      <FaTelegram />
                    </span>
                    <div>
                      <div className="contact-method-label">Telegram</div>
                      <a
                        href="https://t.me/y1o2s3e4"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-method-value"
                      >
                        @y1o2s3e4
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              style={{
                paddingTop: "16px",
                borderTop: "1px solid var(--border)",
                fontSize: "0.86rem",
                color: "var(--text-muted)",
              }}
            >
              {PROFILE.availability} &bull; {PROFILE.location}
            </div>
          </div>

          <div className="contact-panel">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3 style={{ fontSize: "1.3rem", marginBottom: "4px" }}>
                Send a Quick Message
              </h3>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Alex Morgan"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, name: e.target.value }))
                    }
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, email: e.target.value }))
                    }
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Project or Role Details</label>
                <textarea
                  id="contact-message"
                  rows="4"
                  required
                  placeholder="Tell me about your website, product idea, or front-end role..."
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, message: e.target.value }))
                  }
                />
              </div>

              {submitted && (
                <div className="form-status" role="status">
                  Your email client has been opened with a pre-filled draft to{" "}
                  {PROFILE.email}.
                </div>
              )}

              <button type="submit" className="btn btn-primary">
                <FaPaperPlane />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
