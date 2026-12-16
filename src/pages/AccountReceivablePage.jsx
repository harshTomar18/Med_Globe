import React from 'react';
import { Link } from 'react-router-dom';
import arRecovery3d from '../assets/ar-recovery-3d.jpg';
import Footer from '../components/Footer/Footer';
import './AccountReceivablePage.css';

const GLOBE_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260613_180732_a54afbf6-b30d-470e-861f-669871f09f67.mp4';

const AR_PILLARS = [
  {
    title: 'Aging Claims & AR Follow-Up',
    desc: 'Dedicated AR calling teams systematically track and follow up on unpaid and aging claims (30, 60, 90, and 120+ days) to minimize collection timeframes.',
  },
  {
    title: 'Root-Cause Denial Management',
    desc: 'We categorize every payer denial, identify recurring documentation or coding gaps, and resubmit corrected claims with supporting clinical records.',
  },
  {
    title: 'Structured Appeals Processing',
    desc: 'Timely, payer-specific appeal letters and contract underpayment reviews to recover revenue that would otherwise be written off.',
  },
  {
    title: 'Transparent Reporting & Reconciliation',
    desc: 'Clear aging summaries, payer turnaround tracking, and daily ERA/manual payment reconciliation so you always have full visibility into your cash flow.',
  },
];

export default function AccountReceivablePage() {
  return (
    <div className="ar-page">
      <section className="ar-hero">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="ar-hero-video"
          src={GLOBE_VIDEO_URL}
          aria-hidden="true"
        />
        <div className="ar-hero-overlay" aria-hidden="true" />

        <div className="ar-hero-inner">
          <span className="ar-eyebrow">ACCOUNT RECEIVABLE (A/R) SERVICES</span>
          <h1 className="ar-hero-title">
            Accelerate Cash Flow &amp; <span>Recover Aging Claims</span>
          </h1>
          <p className="ar-hero-subtitle">
            The Accounts Receivables process ensures that practices receive their payments
            within a defined timeframe, enhance collection rates, and process invoices
            more quickly—maximizing cash flow by reducing collection timeframes and
            associated expenditures.
          </p>
          <Link to="/contact-us" className="ar-cta-btn">
            Schedule an AR Recovery Review →
          </Link>
        </div>
      </section>

      <section className="ar-section">
        <div className="ar-intro-split">
          <div>
            <span className="ar-label">ACCOUNTS RECEIVABLES PROCESS</span>
            <h2 className="ar-heading">Maximize Cash Flow &amp; Reduce Collection Timeframes</h2>
            <p className="ar-subtext" style={{ marginBottom: '18px' }}>
              Our Accounts Receivables process ensures that healthcare organizations receive
              their payments within a particular timeframe, enhance their collection rates, and
              process invoices more quickly—contributing directly to practice income. It also
              includes a thorough examination of insurance contracts to ensure healthcare
              providers are adequately reimbursed.
            </p>
            <p className="ar-subtext" style={{ marginBottom: 0 }}>
              A successful insurance model enables healthcare companies to quickly recover
              past-due payments from insurance carriers through dedicated accounts receivable
              (A/R) follow-ups. For busy hospitals, clinics, and healthcare offices, our
              accounts receivable services ensure owing cash is reimbursed as soon as
              possible while keeping your forms and billing systems running smoothly.
            </p>
          </div>

          <div className="ar-intro-visual">
            <img
              src={arRecovery3d}
              alt="3D Accounts Receivable Cash Flow Recovery Illustration"
            />
          </div>
        </div>

        <div className="ar-cards-grid">
          {AR_PILLARS.map((item) => (
            <div key={item.title} className="ar-card">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ar-metrics-band">
        <div className="ar-metrics-inner">
          <div>
            <span className="ar-metric-value">38%</span>
            <span className="ar-metric-label">Faster AR Collection Cycles</span>
          </div>
          <div>
            <span className="ar-metric-value">42%</span>
            <span className="ar-metric-label">Reduction in Claim Denials</span>
          </div>
          <div>
            <span className="ar-metric-value">98.4%</span>
            <span className="ar-metric-label">Clean Claim Acceptance Rate</span>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
