'use client'

export default function Footer() {
  return (
    <footer className="footer" id="cta">
      <div className="container footer-content">
        <div className="footer-logo">Vidyabhumi</div>
        <p className="footer-tagline">Transforming Education Through Passion & Innovation</p>

        <div className="social-links">
          <a href="#" className="social-link" aria-label="YouTube">▶</a>
          <a href="#" className="social-link" aria-label="Instagram">◉</a>
          <a href="#" className="social-link" aria-label="Telegram">✈</a>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Vidyabhumi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
