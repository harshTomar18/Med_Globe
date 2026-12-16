import React from 'react';
import ellipseGlowImg from '../../assets/Ellipse 34933.png';
import cLinkImg from '../../assets/CLink.png';
import gLinkImg from '../../assets/GLink.png';
import thirdLinkImg from '../../assets/3rdLink.png';
import fourthLinkImg from '../../assets/4thLink.png';
import './CtaBannerSection.css';

const GLOBE_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260613_180732_a54afbf6-b30d-470e-861f-669871f09f67.mp4';

export default function CtaBannerSection() {
  return (
    <section className="cta-banner-section">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="cta-globe-video"
        src={GLOBE_VIDEO_URL}
        aria-hidden="true"
      />
      <div className="cta-globe-overlay" aria-hidden="true" />

      <div className="cta-banner-container">

        {/* Left Content Area */}
        <div className="cta-left-wrapper">
          <h2 className="cta-headline">
            Maximize Reimbursements, Minimize Denials.
          </h2>
          <p className="cta-subtitle">
            Full-suite Medical Billing, Coding, AR Recovery &amp; Credentialing across 8+ specialties.
          </p>

          <div className="cta-buttons-wrapper">
            <button
              className="cta-btn-talk"
              onClick={() =>
                document.getElementById('consultation-form-section')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              <span>Talk to Us</span>
              <span className="cta-arrow-circle">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3.333 8h9.334M8 3.333L12.667 8 8 12.667"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>

            <button
              className="cta-btn-book"
              onClick={() =>
                document.getElementById('consultation-form-section')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              <span>Book a Call</span>
              <span className="cta-arrow-circle">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3.333 8h9.334M8 3.333L12.667 8 8 12.667"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>
          </div>
        </div>

        {/* Right Cards Area */}
        <div className="cta-right-wrapper">
          {/* Radial Glow Circle Asset (Ellipse 34933.png) */}
          <div className="cta-cards-glow-wrapper" aria-hidden="true">
            <img src={ellipseGlowImg} alt="" className="cta-cards-glow-img" />
          </div>

          <div className="cta-stats-grid">
            {/* Top Stat 1 */}
            <div className="cta-stat-card card-projects">
              <span className="stat-number">98%+</span>
              <span className="stat-label">Clean claim submission accuracy</span>
            </div>

            {/* Top Stat 2 */}
            <div className="cta-stat-card card-time">
              <span className="stat-number">100%</span>
              <span className="stat-label">HIPAA, Medicare &amp; Medicaid compliant</span>
            </div>

            {/* Bottom Rating Card */}
            <div className="cta-stat-card card-rating-full">
              <div className="rating-badges-grid">
                <img src={cLinkImg} alt="HIPAA Compliant" className="rating-badge-img clink-img" />
                <img src={gLinkImg} alt="Medicare & Medicaid" className="rating-badge-img glink-img" />
                <img src={thirdLinkImg} alt="ICD-10 Certified" className="rating-badge-img third-img" />
                <img src={fourthLinkImg} alt="24/7 RCM Support" className="rating-badge-img fourth-img" />
              </div>
              <div className="rating-score-wrapper">
                <div className="rating-score-row">
                  <span className="rating-score-text">8+</span>
                  <span className="rating-star">★</span>
                </div>
                <span className="rating-score-label">Medical Specialties Covered</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
