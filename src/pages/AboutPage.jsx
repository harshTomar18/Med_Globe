import React from 'react';
import { Link } from 'react-router-dom';
import TestimonialsSection from '../components/TestimonialsSection/TestimonialsSection';
import Footer from '../components/Footer/Footer';
import './AboutPage.css';

const GLOBE_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260613_180732_a54afbf6-b30d-470e-861f-669871f09f67.mp4';

const WHY_CHOOSE_ITEMS = [
  {
    title: 'More Focus on Patient Care',
    desc: 'We eliminate administrative billing headaches so physicians, nurses, and practice staff can dedicate their full attention to direct patient care.',
  },
  {
    title: 'Reduced Billing Errors',
    desc: 'Multi-level claim scrubbing and certified ICD-10-CM, CPT, and HCPCS coding prevent costly rejections before claims ever reach payers.',
  },
  {
    title: 'Enhanced Cash Flow',
    desc: 'Optimized claim submission cycles and aggressive AR follow-up shorten collection timeframes and stabilize practice revenue.',
  },
  {
    title: 'Improved Patient Satisfaction',
    desc: 'Accurate insurance verification, transparent statements, and timely billing workflows elevate the overall patient experience.',
  },
  {
    title: 'Secured Patient Data & Compliance',
    desc: 'Strict adherence to HIPAA regulations, Medicare, and Medicaid mandates with routine internal control and compliance audits.',
  },
  {
    title: 'Meticulous RCM Infrastructure',
    desc: 'Dedicated teams specializing in demographic entry, AR calling, denial coding, credentialing, and ERA payment posting.',
  },
];

const FACILITIES = [
  'Hospitals',
  'Emergency Rooms',
  'Urgent Care Centers',
  'Healthcare Systems',
  'Independent Private Practices',
  'Multi-Specialty Clinics',
  'Pathology & Laboratories',
];

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="about-hero-video"
          src={GLOBE_VIDEO_URL}
          aria-hidden="true"
        />
        <div className="about-hero-overlay" aria-hidden="true" />

        <div className="about-hero-inner">
          <span className="about-eyebrow">ABOUT MED GLOBE HEALTHCARE SOLUTIONS</span>
          <h1 className="about-hero-title">
            Custom-Tailored Medical Billing <span>Built Around Your Success</span>
          </h1>
          <p className="about-hero-subtitle">
            We support healthcare providers from the moment a patient walks in until every
            payment is rendered—identifying problem areas in your revenue cycle to boost
            financial growth and operational efficiency.
          </p>
          <div className="about-hero-actions">
            <Link to="/contact-us" className="about-btn-primary">
              Book Free Consultation →
            </Link>
            <Link to="/medical-billing-and-coding" className="about-btn-secondary">
              Explore Our Services →
            </Link>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="about-grid-two">
          <div>
            <span className="about-section-label">OUR MISSION &amp; APPROACH</span>
            <h2 className="about-section-heading">
              If You Succeed, We Succeed.
            </h2>
            <p className="about-body-text">
              Med Globe Healthcare Solutions is a custom-tailored medical billing and
              Revenue Cycle Management (RCM) company serving healthcare providers across
              the United States. Right medical billing does more than manage claims—it
              strengthens your entire financial foundation.
            </p>
            <p className="about-body-text">
              From patient demographic entry and real-time insurance verification to
              certified medical coding, electronic claim submission, AR recovery, and
              credentialing, our specialists act as an extension of your practice.
            </p>

            <div className="about-facilities-grid">
              {FACILITIES.map((item) => (
                <span key={item} className="about-facility-pill">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="about-highlight-box">
            <h3>End-to-End Revenue Cycle Excellence</h3>
            <p>
              Our operational delivery center in Vaishali, Sector 1, Ghaziabad supports
              US healthcare systems with structured teams dedicated to AR calling,
              demographic processing, compliance auditing, and denial resolution.
            </p>
            <div className="about-stats-row">
              <div>
                <span className="about-stat-val">98%+</span>
                <span className="about-stat-lbl">Clean Claim Rate</span>
              </div>
              <div>
                <span className="about-stat-val">8+</span>
                <span className="about-stat-lbl">Core Specialties</span>
              </div>
              <div>
                <span className="about-stat-val">100%</span>
                <span className="about-stat-lbl">HIPAA Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="about-section-alt">
        <section className="about-section">
          <span className="about-section-label">WHY CHOOSE US</span>
          <h2 className="about-section-heading">
            Benefits of Choosing Med Globe Medical Billing Services
          </h2>

          <div className="about-cards-grid">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div key={item.title} className="about-card">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <TestimonialsSection />

      <Footer />
    </div>
  );
}
