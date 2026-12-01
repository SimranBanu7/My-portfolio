import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-heading">
        <span className="contact-subtitle">LET'S CONNECT</span>

        <h2>
          Contact <span>Me</span>
        </h2>

        <p>
          I'm always open to new opportunities and meaningful
          collaborations.
        </p>
      </div>

      <div className="contact-card">
        <div className="contact-item">
          <div className="contact-icon">✉</div>
          <div>
            <span>Email</span>
            <a href="mailto:simranbanus107@gmail.com">
              simranbanus107@gmail.com
            </a>
          </div>
        </div>

        <div className="contact-item">
          <div className="contact-icon">⌖</div>
          <div>
            <span>Location</span>
            <p>Bengaluru,Karnataka, India</p>
          </div>
        </div>

        <div className="contact-socials">
          <a
            href="https://github.com/SimranBanu7"
            target="_blank"
            rel="noreferrer"
            className="social-url"
          >
            <svg
              viewBox="0 0 24 24"
              width="25"
              height="25"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.15a10.65 10.65 0 0 1 5.57 0c2.12-1.45 3.06-1.15 3.06-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.03.76 2.08v3.07c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
            </svg>
            <span> github.com/SimranBanu7</span>
          </a>

          {/* <a
            href="YOUR_LINKEDIN_URL"
            target="_blank"
            rel="noreferrer"
            className="social-url"
          >
            <svg
              viewBox="0 0 24 24"
              width="25"
              height="25"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.44H4.97V9h2.96v9.44ZM6.45 7.71a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12 10.73h-2.95v-4.59c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.77 1.19-1.77 2.43v4.67H9.25V9h2.83v1.29h.04c.39-.74 1.36-1.53 2.8-1.53 2.99 0 3.54 1.97 3.54 4.53v5.15Z" />
            </svg>
            <span>LinkedIn Profile</span>
          </a> */}
        </div>
      </div>

      <footer className="contact-footer">
        <p>Thank you for visiting my portfolio.</p>
        <span>© 2026 My Portfolio. All rights reserved.</span>
      </footer>
    </section>
  );
}

export default Contact;