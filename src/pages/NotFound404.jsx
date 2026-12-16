import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260613_180732_a54afbf6-b30d-470e-861f-669871f09f67.mp4';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Specialties', to: '/' },
  { label: 'RCM Process', to: '/' },
  { label: 'About Us', to: '/' },
  { label: 'Contact', to: '/' },
];

const FOOTER_COLUMNS = [
  {
    title: 'DEPARTMENTS',
    links: [
      { label: 'Medical Billing & Coding', href: '/' },
      { label: 'Account Receivable (AR)', href: '/' },
      { label: 'Provider Credentialing', href: '/' },
      { label: 'Denial Management', href: '/' },
      { label: 'Compliance Audits', href: '/' },
    ],
  },
  {
    title: 'SPECIALTIES',
    links: [
      { label: 'Cardiology & Neurology', href: '/' },
      { label: 'Orthopedics & Urology', href: '/' },
      { label: 'Gynecology & Pulmonology', href: '/' },
      { label: 'Pathology & Labs', href: '/' },
    ],
  },
  {
    title: 'QUICK LINKS',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/' },
      { label: 'RCM Process', href: '/' },
      { label: 'FAQs', href: '/' },
      { label: 'Contact Us', href: '/' },
    ],
  },
  {
    title: 'CONTACTS',
    links: [
      { label: 'info@medglobehcs.com', href: 'mailto:info@medglobehcs.com' },
      { label: 'hr@medglobehcs.com', href: 'mailto:hr@medglobehcs.com' },
      { label: '+91-8130405907', href: 'tel:+918130405907' },
      { label: 'Ghaziabad, India (HQ)', href: '/' },
    ],
  },
];

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    path: (
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    ),
  },
  {
    name: 'Twitter',
    path: (
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    ),
  },
  {
    name: 'Dribbble',
    path: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
        <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
        <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
      </>
    ),
  },
  {
    name: 'YouTube',
    path: (
      <>
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3v6Z" />
      </>
    ),
  },
  {
    name: 'LinkedIn',
    path: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    name: 'Instagram',
    path: (
      <>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </>
    ),
  },
];

export default function NotFound404() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (mobileMenuOpen) {
      const frame = requestAnimationFrame(() => {
        setMenuVisible(true);
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [mobileMenuOpen]);

  const openMenu = () => {
    setMobileMenuOpen(true);
  };

  const closeMenu = () => {
    setMenuVisible(false);
    setTimeout(() => {
      setMobileMenuOpen(false);
    }, 500);
  };

  const toggleMenu = () => {
    if (mobileMenuOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setEmail('');
    }
  };

  return (
    <div
      className="relative min-h-screen flex flex-col bg-[#020617] overflow-hidden"
      style={{ fontFamily: '"Helvetica Now Var", Helvetica, Arial, sans-serif' }}
    >
      {/* Looping Earth-from-space background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        src={VIDEO_URL}
      />

      {/* Content Wrapper */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation Bar */}
        <header className="relative flex items-center justify-between px-6 md:px-12 lg:px-16 py-5">
          {/* Logo (left) */}
          <Link to="/" className="flex items-center z-[60]">
            <img
              src="/Medglobe-LOGO.png"
              alt="Med Globe Healthcare Solutions"
              className="h-9 w-auto object-contain block"
            />
          </Link>

          {/* Desktop Nav Links (center) */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="text-white/80 hover:text-white text-sm tracking-wide transition-colors duration-200"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA Button (right) */}
          <Link
            to="/"
            className="hidden lg:inline-flex items-center gap-2 bg-gradient-to-r from-emerald-400 to-cyan-500 text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:opacity-95 transition-opacity duration-200"
          >
            <span>GET STARTED</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={toggleMenu}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden relative z-[60] w-8 h-8 flex items-center justify-center text-white"
          >
            <Menu
              className={`absolute w-6 h-6 transition-all duration-300 ${
                mobileMenuOpen
                  ? 'opacity-0 rotate-90 scale-75'
                  : 'opacity-100 rotate-0 scale-100'
              }`}
            />
            <X
              className={`absolute w-6 h-6 transition-all duration-300 ${
                mobileMenuOpen
                  ? 'opacity-100 rotate-0 scale-100'
                  : 'opacity-0 -rotate-90 scale-75'
              }`}
            />
          </button>
        </header>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <div
              onClick={closeMenu}
              className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-md transition-opacity duration-400 lg:hidden ${
                menuVisible ? 'opacity-100' : 'opacity-0'
              }`}
            />

            {/* Menu Panel */}
            <div className="absolute left-0 right-0 top-[68px] z-50 px-6 pb-8 pt-4 lg:hidden">
              <div className="absolute inset-0 backdrop-blur-xl rounded-b-2xl" />
              <div className="relative z-10 flex flex-col items-center gap-4">
                {NAV_LINKS.map((item, index) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={closeMenu}
                    style={{
                      transitionDelay: menuVisible ? `${350 + index * 50}ms` : '0ms',
                    }}
                    className={`text-center text-lg sm:text-xl font-light tracking-[0.08em] text-white/80 hover:text-white transition-all duration-400 ease-out ${
                      menuVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}

                <Link
                  to="/"
                  onClick={closeMenu}
                  style={{
                    transitionDelay: menuVisible ? `${350 + NAV_LINKS.length * 50}ms` : '0ms',
                  }}
                  className={`mt-2 inline-flex items-center gap-2 bg-gradient-to-r from-emerald-400 to-cyan-500 text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-all duration-400 ease-out ${
                    menuVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                  }`}
                >
                  <span>GET STARTED</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </>
        )}

        {/* Hero / 404 Section */}
        <main className="flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 py-12 sm:py-16 md:py-0">
          <h1 className="text-white/80 text-lg xs:text-2xl sm:text-3xl md:text-5xl font-light leading-snug tracking-tight mb-1 sm:mb-2">
            This page seems to have
          </h1>
          <h1 className="text-white/80 text-lg xs:text-2xl sm:text-3xl md:text-5xl font-light leading-snug tracking-tight mb-8 sm:mb-12">
            slipped beyond our reach :/
          </h1>

          <div className="relative mb-8 sm:mb-12 w-full flex justify-center overflow-visible">
            <span className="four-oh-four text-[80px] xs:text-[100px] sm:text-[140px] md:text-[200px] lg:text-[260px] font-black text-white leading-none tracking-tighter select-none">
              404
            </span>
          </div>

          <Link
            to="/"
            className="liquid-glass text-white text-[10px] xs:text-xs sm:text-sm tracking-[0.15em] sm:tracking-[0.2em] font-medium px-6 sm:px-8 py-3 sm:py-3.5 rounded-full uppercase hover:bg-white/5 transition-colors duration-200"
          >
            Return to Main Page
          </Link>
        </main>

        {/* Footer with Premium Globe Atmospheric Backdrop */}
        <footer className="relative z-10 overflow-hidden px-4 sm:px-6 md:px-12 lg:px-16 pb-8 sm:pb-10 pt-10 sm:pt-16 border-t border-white/10">
          {/* Globe Horizon & Atmospheric Glow Layer */}
          <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(2, 8, 23, 0.25) 0%, rgba(4, 15, 38, 0.68) 45%, rgba(2, 6, 20, 0.90) 100%)',
              }}
            />
            <div
              className="absolute -bottom-[260px] sm:-bottom-[320px] left-1/2 -translate-x-1/2 w-[150%] sm:w-[125%] h-[360px] sm:h-[420px] rounded-[100%]"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 0%, rgba(56, 189, 248, 0.28) 0%, rgba(16, 185, 129, 0.14) 24%, rgba(14, 58, 128, 0.22) 52%, rgba(2, 6, 23, 0.88) 78%)',
                boxShadow:
                  '0 -2px 42px rgba(56, 189, 248, 0.22), inset 0 2px 24px rgba(186, 230, 253, 0.22)',
              }}
            />
          </div>

          <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 sm:gap-8 lg:gap-6">
            {/* 4 Link Columns */}
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h2 className="text-white text-[10px] sm:text-xs font-bold tracking-[0.15em] mb-3 sm:mb-4">
                  {col.title}
                </h2>
                <ul className="space-y-2 sm:space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith('/') ? (
                        <Link
                          to={link.href}
                          className="text-white/50 hover:text-white/80 text-[10px] sm:text-xs transition-colors duration-200"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          className="text-white/50 hover:text-white/80 text-[10px] sm:text-xs transition-colors duration-200"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Newsletter + Social Column */}
            <div className="col-span-2 lg:col-span-2">
              <h2 className="text-white text-[10px] sm:text-xs font-bold tracking-[0.15em] mb-3 sm:mb-4">
                JOIN FOR EXCLUSIVE DEALS
              </h2>
              <form onSubmit={handleNewsletterSubmit} className="flex max-w-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Type your email to sign up"
                  aria-label="Email address"
                  required
                  className="flex-1 min-w-0 bg-white text-slate-900 placeholder:text-slate-400 text-xs px-3.5 py-2.5 rounded-l-md outline-none"
                />
                <button
                  type="submit"
                  className="bg-gradient-to-r from-emerald-400 to-cyan-500 text-white text-[10px] sm:text-xs font-bold tracking-wider px-4 py-2.5 rounded-r-md hover:opacity-95 transition-opacity duration-200 shrink-0"
                >
                  SEND IT
                </button>
              </form>

              <h2 className="text-white text-[10px] sm:text-xs font-bold tracking-[0.15em] mt-5 sm:mt-6 mb-3">
                CONNECT
              </h2>
              <div className="flex items-center gap-3">
                {SOCIAL_LINKS.map(({ name, path }) => (
                  <a
                    key={name}
                    href={`#${name.toLowerCase()}`}
                    aria-label={name}
                    className="text-white/50 hover:text-white transition-colors duration-200"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-4 h-4"
                      aria-hidden="true"
                    >
                      {path}
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
