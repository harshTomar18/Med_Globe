import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const GLOBE_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260613_180732_a54afbf6-b30d-470e-861f-669871f09f67.mp4';

export default function Footer() {
  return (
    <footer className="footer-section">
      {/* Globe Looping Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="footer-globe-video"
        src={GLOBE_VIDEO_URL}
        aria-hidden="true"
      />
      <div className="footer-globe-overlay" aria-hidden="true" />

      <div className="footer-container">
        <div className="footer-main-content">
          <div className="footer-medglobe-grid">
            {/* Column 1: Brand Logo + Description */}
            <div className="footer-col footer-brand-col">
              <div className="footer-medglobe-logo-card">
                <img
                  src="/Medglobe-LOGO.png"
                  alt="Med Globe Healthcare Solutions"
                  style={{
                    height: '42px',
                    width: 'auto',
                    objectFit: 'contain',
                    display: 'block',
                  }}
                />
              </div>

              <p className="footer-brand-desc">
                Right Medical Billing will not only take care of your financial burdens,
                but we, as a company, will strive to improve your overall RCM operations.
              </p>
            </div>

            {/* Column 2: Departments */}
            <div className="footer-col">
              <h5 className="footer-col-title">Departments</h5>
              <ul className="footer-link-list">
                <li>
                  <Link to="/medical-billing-and-coding">
                    <span className="footer-chevron">›</span> Medical-Billing-And-Coding
                  </Link>
                </li>
                <li>
                  <Link to="/account-receivable-services">
                    <span className="footer-chevron">›</span> Account-Receivable-Services
                  </Link>
                </li>
                <li>
                  <Link to="/credentialing">
                    <span className="footer-chevron">›</span> Credentialing
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Quick Links */}
            <div className="footer-col">
              <h5 className="footer-col-title">Quick Links</h5>
              <ul className="footer-link-list">
                <li>
                  <Link to="/">
                    <span className="footer-chevron">›</span> Home
                  </Link>
                </li>
                <li>
                  <Link to="/about-us">
                    <span className="footer-chevron">›</span> About Us
                  </Link>
                </li>
                <li>
                  <Link to="/contact-us">
                    <span className="footer-chevron">›</span> Contact us
                  </Link>
                </li>
                <li>
                  <Link to="/admin/login">
                    <span className="footer-chevron">›</span> Admin Portal
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Contacts */}
            <div className="footer-col">
              <h5 className="footer-col-title">Contacts</h5>
              <Link to="/contact-us" className="footer-directions-btn">
                DIRECTIONS
              </Link>

              <div className="footer-contact-meta">
                <a href="mailto:info@medglobehcs.com" className="footer-meta-link">
                  info@medglobehcs.com
                </a>
                <a href="mailto:hr@medglobehcs.com" className="footer-meta-link">
                  hr@medglobehcs.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="footer-copyright-bar">
        <p className="copyright-text">
          Copyright © 2026 Med Globe Healthcare Solutions. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
