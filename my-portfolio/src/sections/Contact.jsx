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
            <p>Davangere,Karnataka, India</p>
          </div>
        </div>

        <div className="contact-socials">
          <a
            href="https://github.com/SimranBanu7"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="social-link"
          >
            GH
           
          </a>
          
           https://github.com/SimranBanu7
{/* 
          <a
            href="YOUR_LINKEDIN_URL"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="social-link linkedin-icon"
          >
            in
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