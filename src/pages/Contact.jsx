export default function Contact() {
  return (
    <article className="page">
      <p className="kicker">Reach me</p>
      <h1>Contact</h1>
      <p className="lede">
        Interested in hardware design, RTL, ASIC, or design verification
        internships. Email is the best way to reach me.
      </p>

      <section className="contact-card" aria-labelledby="contact-email">
        <div className="contact-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M3.5 6.5h17v11h-17z" />
            <path d="m4 7 8 6 8-6" />
          </svg>
        </div>
        <div className="contact-copy">
          <p>Preferred contact</p>
          <h2 id="contact-email">
            <a href="mailto:Miguel.Hurtad1999@gmail.com">
              Miguel.Hurtad1999@gmail.com
            </a>
          </h2>
        </div>
      </section>

      <div className="contact-details">
        <section>
          <p className="detail-label">LinkedIn</p>
          <h2>
            <a
              href="https://www.linkedin.com/in/miguel-hurtado1/"
              target="_blank"
              rel="noreferrer"
            >
              miguel-hurtado1
            </a>
          </h2>
          <p>Background and professional updates.</p>
        </section>
        <section>
          <p className="detail-label">Code</p>
          <h2>
            <a
              href="https://github.com/Miguel-Hurtado-EE"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </h2>
          <p>Hardware portfolio and repositories.</p>
        </section>
        <section>
          <p className="detail-label">Phone</p>
          <h2>
            <a href="tel:+13478761556">347-876-1556</a>
          </h2>
          <p>Staten Island, New York.</p>
        </section>
      </div>
    </article>
  )
}
