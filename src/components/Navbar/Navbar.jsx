import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import Logo from './Logo';
import './Navbar.css';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/', hasDropdown: false },
    { name: 'About Us', path: '/about-us', hasDropdown: false },
    { name: 'Billing & Coding', path: '/medical-billing-and-coding', hasDropdown: false },
    { name: 'AR Services', path: '/account-receivable-services', hasDropdown: false },
    { name: 'Credentialing', path: '/credentialing', hasDropdown: false },
    { name: 'Contact Us', path: '/contact-us', hasDropdown: false },
  ];

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        {/* Left: Med Globe Logo Container */}
        <div className="navbar-logo-section">
          <Link to="/" className="navbar-brand-link" aria-label="Med Globe Healthcare Solutions Home">
            <Logo width={220} height={45.1} angle={0} opacity={1} />
          </Link>
        </div>

        {/* Right/Center: Navigation Links Section */}
        <div className="navbar-menu-section">
          <nav className="navbar-nav-element" aria-label="Main Navigation">
            <ul className={`navbar-menu-list ${mobileMenuOpen ? 'mobile-open' : ''}`}>
              {navLinks.map((item) => (
                <li key={item.name} className="navbar-menu-item">
                  <NavLink
                    to={item.path}
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span className="nav-link-text">{item.name}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Right: Direct Dial Call Button + Mobile Toggle */}
        <div className="navbar-actions-section">
          <a
            href="tel:+918130405907"
            className="navbar-call-btn"
            aria-label="Call Med Globe Healthcare Solutions at +91-8130405907"
          >
            <span className="call-icon-box" aria-hidden="true">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </span>
            <span className="call-meta-stack">
              <span className="call-meta-label">
                <span className="call-live-dot" aria-hidden="true" />
                DIRECT RCM LINE
              </span>
              <span className="navbar-call-text">+91-8130405907</span>
            </span>
          </a>

          <div className="mobile-toggle-wrapper">
            <button
              className="mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                {mobileMenuOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
