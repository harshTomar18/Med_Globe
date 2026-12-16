import React from 'react';
import heroSectionImg from '../../assets/newheroimage.png';
import './Hero.css';

const GLOBE_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260613_180732_a54afbf6-b30d-470e-861f-669871f09f67.mp4';

export default function Hero() {
  const tickerItems = [
    'HIPAA COMPLIANT RCM',
    '98%+ CLEAN CLAIM RATE',
    'ICD-10 & CPT CERTIFIED CODERS',
    '24-48 HR CLAIM SUBMISSION',
    '80+ MEDICAL SPECIALTIES',
    'MEDICARE & MEDICAID COMPLIANT',
    'END-TO-END AR & DENIAL RECOVERY',
  ];

  return (
    <section className="hero-section">
      {/* Globe Looping Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="hero-globe-video"
        src={GLOBE_VIDEO_URL}
        aria-hidden="true"
      />
      <div className="hero-globe-overlay" aria-hidden="true" />

      <div className="hero-main-container">
        {/* Left Content Area */}
        <div className="hero-left-content-wrapper">
          
          {/* Main Headline */}
          <div className="hero-title-container">
            <h1 className="hero-main-headline">
              Medical Billing <br />
              Built for <span className="headline-highlight-span">Your Practice</span>
            </h1>
          </div>

          {/* Description Paragraph */}
          <div className="hero-description-container">
            <p className="hero-description-text">
              Custom-tailored medical billing and Revenue Cycle Management (RCM) from the
              moment a patient walks in until every payment is rendered. Reduce administrative
              burdens, eliminate billing errors, and accelerate cash flow across hospitals,
              urgent cares, and private practices.
            </p>
          </div>

          {/* CTA Buttons Row */}
          <div className="hero-cta-buttons-wrapper">
            <div className="btn-talk-wrapper">
              <button
                className="hero-btn-talk"
                onClick={() =>
                  document.getElementById('consultation-form-section')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                <span className="btn-talk-text">Let&apos;s Connect</span>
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

            <div className="btn-book-wrapper">
              <button
                className="hero-btn-book"
                onClick={() =>
                  document.getElementById('consultation-form-section')?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                <span className="btn-book-text">Book Appointment</span>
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
        </div>

        {/* Right Visual Area: Hero Section Image */}
        <div className="hero-right-graphic-wrapper">
          <div className="hero-image-frame">
            <img
              src={heroSectionImg}
              alt="Med Globe Healthcare Solutions Medical Billing"
              className="hero-section-img"
            />
          </div>
        </div>
      </div>

      {/* Bottom Marquee Ticker Banner */}
      <div className="hero-ticker-section">
        <div className="ticker-track-container">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <div key={idx} className="ticker-item-wrapper">
              <span className="ticker-text-span">{item}</span>
              <span className="ticker-bullet-dot">•</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
