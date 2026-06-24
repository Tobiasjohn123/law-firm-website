// component/Footer.jsx
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaGavel, 
  FaLinkedin, 
  FaTwitter, 
  FaFacebook, 
  FaInstagram,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaArrowRight
} from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const practiceAreas = [
    'Corporate Mergers',
    'International Dispute',
    'Intellectual Asset Mgmt',
    'Private Equity Law',
    'Regulatory Strategy'
  ];

  const firmLinks = [
    { name: 'Our Pedigree', path: '/about' },
    { name: 'The Partners', path: '/attorneys' },
    { name: 'Global Reach', path: '/practice-areas' },
    { name: 'Careers', path: '/careers' },
    { name: 'Insights', path: '/insights' }
  ];

  return (
    <footer className="footer" ref={footerRef}>
      {/* Background Layer */}
      <div className="footer-bg">
        <div className="footer-bg-gradient" />
        <div className="footer-bg-overlay" />
      </div>

      {/* Main Footer Content */}
      <div className="footer-container">

        {/* Newsletter Bar */}
        <div className="newsletter-bar reveal-up">
          <div className="newsletter-glass">
            <div className="newsletter-content">
              <h3 className="newsletter-title">Lex Insights</h3>
              <p className="newsletter-description">
                Exclusive legal briefings delivered to your inbox monthly.
              </p>
            </div>
            <div className="newsletter-form">
              <div className="newsletter-input-wrapper">
                <input 
                  type="email" 
                  placeholder="Professional Email" 
                  className="newsletter-input"
                />
                <span className="newsletter-input-icon">
                  <FaEnvelope />
                </span>
              </div>
              <button className="newsletter-button">
                Subscribe
                <FaArrowRight />
              </button>
            </div>
          </div>
        </div>

        {/* Footer Grid */}
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand reveal-up" style={{ transitionDelay: '100ms' }}>
            <div className="footer-logo">
              <FaGavel className="footer-logo-icon" />
              <h2 className="footer-logo-text">
                Vanguard <span className="gold">Juris</span>
              </h2>
            </div>
            <p className="footer-tagline">
              "Trusted Counsel. <br />Proven Results."
            </p>
            <div className="footer-social">
              <a href="#" className="social-link" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="#" className="social-link" aria-label="Facebook">
                <FaFacebook />
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <FaInstagram />
              </a>
            </div>
          </div>

          {/* Practice Areas */}
          <div className="footer-column reveal-up" style={{ transitionDelay: '200ms' }}>
            <h4 className="footer-column-title">Practice Areas</h4>
            <ul className="footer-links">
              {practiceAreas.map((area, index) => (
                <li key={index}>
                  <a href="#" className="footer-link">{area}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* The Firm */}
          <div className="footer-column reveal-up" style={{ transitionDelay: '300ms' }}>
            <h4 className="footer-column-title">The Firm</h4>
            <ul className="footer-links">
              {firmLinks.map((link, index) => (
                <li key={index}>
                  <Link to={link.path} className="footer-link">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="footer-column reveal-up" style={{ transitionDelay: '400ms' }}>
            <h4 className="footer-column-title">Connect</h4>
            <div className="footer-contact">
              <div className="contact-item">
                <FaMapMarkerAlt className="contact-icon" />
                <p>77 Park Avenue, Elite Row<br />Manhattan, NY 10016</p>
              </div>
              <div className="contact-item">
                <FaPhone className="contact-icon" />
                <p>+1 (212) 555-0199</p>
              </div>
              <div className="contact-item">
                <FaEnvelope className="contact-icon" />
                <p>concierge@vanguardjuris.law</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom reveal-up" style={{ transitionDelay: '500ms' }}>
          <p className="footer-copyright">
            © 2024 Vanguard Juris Advisory. All Rights Reserved.
          </p>
          <div className="footer-legal">
            <a href="#" className="legal-link">Privacy Policy</a>
            <span className="legal-divider">·</span>
            <a href="#" className="legal-link">Legal Notice</a>
            <span className="legal-divider">·</span>
            <a href="#" className="legal-link">Cookie Preferences</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;