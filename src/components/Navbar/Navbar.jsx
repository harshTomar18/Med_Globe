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
       
      </div>
    </header>
  );
}
