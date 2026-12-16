import React from 'react';
import { Link } from 'react-router-dom';
import credNetwork3d from '../assets/cred-network-3d.jpg';
import Footer from '../components/Footer/Footer';
import './CredentialingPage.css';

const GLOBE_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260613_180732_a54afbf6-b30d-470e-861f-669871f09f67.mp4';

const CREDENTIALING_SERVICES = [
  {
    title: 'Provider Enrollment & Contracting',
    desc: 'Complete enrollment applications with Medicare, Medicaid, and commercial insurance networks so new providers can start billing without delay.',
  },
  {
    title: 'CAQH Profile Setup & Attestation',
    desc: 'Accurate setup, quarterly attestation, and ongoing maintenance of CAQH ProView profiles to keep payer directories aligned.',
  },
  {
    title: 'Re-Credentialing & License Tracking',
    desc: 'Proactive tracking of DEA, state medical licenses, malpractice insurance, and board certifications to prevent unexpected network terminations.',
  },
  {
    title: 'Insurance Verification & Eligibility',
    desc: 'Real-time patient coverage checks and benefit verification prior to appointments to reduce front-end claim rejections.',
  },
  {
    title: 'Prior Authorizations',
    desc: 'Timely submission and follow-up of prior authorization requests for specialized procedures, imaging, and surgical services.',
  },
  {
    title: 'Regulatory & Payer Compliance',
    desc: 'Strict alignment with federal, state, HIPAA, and payer-specific enrollment regulations across all medical specialties.',
  },
];

export default function CredentialingPage() {
  return (
    <div className="cred-page">
      <section className="cred-hero">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="cred-hero-video"
          src={GLOBE_VIDEO_URL}
          aria-hidden="true"
        />
        <div className="cred-hero-overlay" aria-hidden="true" />

        <div className="cred-hero-inner">
          <span className="cred-eyebrow">PROVIDER CREDENTIALING SERVICES</span>
          <h1 className="cred-hero-title">
            Seamless Payer Enrollment &amp; <span>Network Compliance</span>
          </h1>
          <p className="cred-hero-subtitle">
            Credentialing and Contracting are the basis of starting a clinic or healthcare
            facility—laying the foundation for your relationships with insurance companies
            and patients so you can join preferred provider networks with beneficial
            contracts.
          </p>
          <Link to="/contact-us" className="cred-cta-btn">
            Start Provider Credentialing →
          </Link>
        </div>
      </section>

      <section className="cred-section">
        <div className="cred-intro-split">
          <div>
            <span className="cred-label">IMPORTANCE OF INSURANCE CREDENTIALING</span>
            <h2 className="cred-heading">Serve a Larger Pool of Patients &amp; Grow Revenue</h2>
            <p className="cred-subtext" style={{ marginBottom: '18px' }}>
              Credentialing and Contracting are the basis of starting a clinic or healthcare
              facility. They lay the root for your relationships with insurance companies as
              well as patients, and are an essential part of enrolling in an insurance
              company&apos;s preferred provider network.
            </p>
            <p className="cred-subtext" style={{ marginBottom: 0 }}>
              With our credentialing services, your facility joins preferred payer networks
              with contracts that benefit you—increasing patient care, patient satisfaction,
              and overall practice revenue while enabling your facility to serve a larger
              pool of patients.
            </p>
          </div>

          <div className="cred-intro-visual">
            <img
              src={credNetwork3d}
              alt="3D Provider Credentialing and Payer Network Illustration"
            />
          </div>
        </div>

        <div className="cred-grid">
          {CREDENTIALING_SERVICES.map((item) => (
            <div key={item.title} className="cred-card">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
