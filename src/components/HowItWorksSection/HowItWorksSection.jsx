import React, { useState } from 'react';
import './HowItWorksSection.css';

const GLOBE_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260613_180732_a54afbf6-b30d-470e-861f-669871f09f67.mp4';

export default function HowItWorksSection() {
  const [openIndex, setOpenIndex] = useState(0); // Team Composition open by default

  const accordionItems = [
    {
      id: 'team-composition',
      title: 'Medical Billing & Coding',
      content: (
        <span>
          Certified specialists assign accurate{' '}
          <span className="tech-stack-highlight-span">ICD-10-CM</span>,{' '}
          <span className="tech-stack-highlight-span">CPT</span>, and{' '}
          <span className="tech-stack-highlight-span">HCPCS</span> codes across{' '}
          <span className="tech-stack-highlight-span">Cardiology</span>,{' '}
          <span className="tech-stack-highlight-span">Orthopedics</span>,{' '}
          Neurology, Gynecology, Pulmonology, Gastroenterology, Urology, and
          Pathology Labs for maximum compliant reimbursement.
        </span>
      ),
    },
    {
      id: 'governance',
      title: 'Claims & Payment Posting',
      content: (
        <span>
          Seamless electronic (EDI) and paper claim scrubbing and submission, paired with
          prompt Electronic Remittance Advice (ERA) and manual payment posting to keep your
          practice ledgers accurate and up to date.
        </span>
      ),
    },
    {
      id: 'billing',
      title: 'AR & Denial Management',
      content: (
        <span>
          Diligent follow-ups on aging Accounts Receivable (AR), proactive root-cause
          denial analysis, and structured appeals processing to recover lost revenue and
          accelerate your cash flow.
        </span>
      ),
    },
    {
      id: 'ramp-speed',
      title: 'Credentialing & Audits',
      content: (
        <span>
          End-to-end provider credentialing, insurance verification, prior authorizations,
          and routine revenue cycle & internal control audits aligned with HIPAA, Medicare,
          and Medicaid guidelines.
        </span>
      ),
    },
  ];

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="how-it-works-section">
      {/* Globe Looping Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="how-it-works-globe-video"
        src={GLOBE_VIDEO_URL}
        aria-hidden="true"
      />
      <div className="how-it-works-globe-overlay" aria-hidden="true" />

      {/* Background Radial Glow Circle (1077px x 1077px) */}
      <div className="how-it-works-radial-glow" aria-hidden="true"></div>

      <div className="how-it-works-main-container">
        {/* Left Column Content Area */}
        <div className="how-it-works-left-wrapper">
          <div className="how-it-works-badge-wrapper">
            <span className="how-it-works-badge-span">CORE RCM SERVICES</span>
          </div>

          <div className="how-it-works-title-wrapper">
            <h2 className="how-it-works-headline">
              End-to-end medical billing &amp; coding – tailored to your practice
            </h2>
          </div>

          <div className="how-it-works-description-wrapper">
            <p className="how-it-works-description-text">
              From the moment a patient walks in until every claim is fully settled,
              we manage your revenue cycle with precision. You focus on patient care
              while we handle coding, claims, AR follow-up, and compliance.
            </p>
          </div>
        </div>

        {/* Right Column Accordion Area */}
        <div className="how-it-works-right-wrapper">
          {accordionItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.id} className={`accordion-item-container item-${item.id} ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="accordion-header-button"
                  onClick={() => handleToggle(index)}
                  aria-expanded={isOpen}
                >
                  <span className="accordion-title-span">{item.title}</span>
                  {!isOpen && (
                    <span className="accordion-chevron-box">
                      <svg width="20.4" height="12.6" viewBox="0 0 21 13" fill="none">
                        <path
                          d="M2 2L10.5 10.5L19 2"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  )}
                </button>

                {isOpen && (
                  <div className="accordion-body-wrapper">
                    <p className="accordion-body-text">{item.content}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
