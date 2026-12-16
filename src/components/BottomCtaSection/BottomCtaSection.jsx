import React from 'react';
import './BottomCtaSection.css';

const GLOBE_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260613_180732_a54afbf6-b30d-470e-861f-669871f09f67.mp4';

export default function BottomCtaSection() {
  return (
    <section className="bottom-cta-section">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="bottom-cta-globe-video"
        src={GLOBE_VIDEO_URL}
        aria-hidden="true"
      />
      <div className="bottom-cta-globe-overlay" aria-hidden="true" />

      <div className="bottom-cta-container">

        {/* Centered Content Area */}
        <div className="bottom-cta-content">
          <h2 className="bottom-cta-title">
            Focus on patient care. We&apos;ll handle your revenue cycle.
          </h2>
          <p className="bottom-cta-subtitle">
            Reduce billing errors, accelerate claim approvals, and strengthen cash flow with Med Globe Healthcare Solutions.
          </p>

          {/* CTA Buttons Row */}
          <div className="bottom-cta-buttons">
            <button className="btn-talk-us" onClick={() => document.getElementById('consultation-form-section')?.scrollIntoView({ behavior: 'smooth' })}>
              <span>Let&apos;s Connect</span>
              <span className="btn-arrow">→</span>
            </button>

            <button className="btn-book-call" onClick={() => document.getElementById('consultation-form-section')?.scrollIntoView({ behavior: 'smooth' })}>
              <span>Book Appointment</span>
              <span className="btn-arrow">→</span>
            </button>
          </div>

          {/* Bottom Note */}
          <span className="bottom-cta-note">
            Free revenue cycle &amp; compliance consultation. No obligation.
          </span>
        </div>
      </div>
    </section>
  );
}
