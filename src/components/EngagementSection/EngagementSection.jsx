import React from 'react';
import './EngagementSection.css';

export default function EngagementSection() {
  return (
    <section className="engagement-section">
      <div className="engagement-main-container">
        {/* Engagement Content Row */}
        <div className="engagement-content-row-wrapper">
          {/* Left Column */}
          <div className="engagement-left-column-wrapper">
            <div className="engagement-label-badge-wrapper">
              <span className="engagement-label-span">ABOUT MED GLOBE</span>
            </div>

            <div className="engagement-headline-wrapper">
              <h2 className="engagement-main-title">
                Custom-tailored medical billing from patient walk-in to final payment.
              </h2>
            </div>

            <div className="engagement-description-wrapper">
              <p className="engagement-description-paragraph">
                Med Globe Healthcare Solutions targets problem areas in your practice&apos;s
                revenue cycle to boost financial growth. We serve hospitals, emergency rooms,
                urgent cares, healthcare systems, and private practices with meticulous RCM
                infrastructure—so your clinical team can focus on direct patient care.
              </p>
            </div>
          </div>

          {/* Right Column (Why Choose Us Card) */}
          <div className="engagement-right-column-wrapper">
            <div className="augmentation-card-container">
              <div className="augmentation-card-header-wrapper">
                <span className="augmentation-card-title">WHY CHOOSE OUR BILLING SERVICES?</span>
              </div>

              <div className="augmentation-card-body-wrapper">
                <p className="augmentation-card-text">
                  If you succeed, we succeed. Our dedicated specialists reduce administrative
                  duties and costly billing errors, accelerate insurance claim processing,
                  and enhance cash flow—while ensuring strict HIPAA, Medicare, and Medicaid
                  compliance and secured patient data across every specialty.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
