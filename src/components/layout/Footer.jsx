import { memo } from 'react';
import { useBooking } from '../../context/BookingContext';

function Footer() {
  const { openBooking } = useBooking();

  return (
    <footer>
      <div className="footer-top">
        <div>
          <div className="footer-brand-name">CYBERFRONT</div>
          <p className="footer-brand-text">
            Full-service cybersecurity built by a Certified Ethical Hacker with 6+ years of experience.
            VAPT, SOC, consulting, and training — all under one command. Startup-first. No jargon. No
            scare tactics.
          </p>
          <div className="footer-social">
            <button type="button" className="social-btn" title="LinkedIn" aria-label="LinkedIn">
              in
            </button>
            <button type="button" className="social-btn" title="YouTube" aria-label="YouTube">
              ▶
            </button>
            <button type="button" className="social-btn" title="Twitter / X" aria-label="Twitter">
              𝕏
            </button>
          </div>
        </div>
        <div>
          <div className="footer-col-title">Services</div>
          <ul className="footer-links">
            <li>
              <a href="#vapt">VAPT</a>
            </li>
            <li>
              <a href="#services">SOC</a>
            </li>
            <li>
              <a href="#services">Consulting</a>
            </li>
            <li>
              <a href="#services">Training</a>
            </li>
            <li>
              <a href="#vapt">Red Teaming</a>
            </li>
          </ul>
        </div>
        <div>
          <div className="footer-col-title">Company</div>
          <ul className="footer-links">
            <li>
              <a href="#why">About</a>
            </li>
            <li>
              <a href="#process">Process</a>
            </li>
            <li>
              <a href="#findings">Case Studies</a>
            </li>
            <li>
              <a href="#pricing">Pricing</a>
            </li>
            <li>
              <a href="#faq">FAQ</a>
            </li>
          </ul>
        </div>
        <div>
          <div className="footer-col-title">Contact</div>
          <ul className="footer-links">
            <li>
              <a href="mailto:hello@cyberfront.io">hello@cyberfront.io</a>
            </li>
            <li>
              <button type="button" className="footer-link-btn" onClick={openBooking}>
                Book Free Call
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn footer-link-placeholder">
                LinkedIn
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn footer-link-placeholder">
                YouTube
              </button>
            </li>
            <li>
              <button type="button" className="footer-link-btn footer-link-placeholder">
                Twitter / X
              </button>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="footer-copy">© 2025 CyberFront. All rights reserved.</span>
        <span className="footer-tagline">&quot;We hold the line.&quot;</span>
      </div>
    </footer>
  );
}

export default memo(Footer);
