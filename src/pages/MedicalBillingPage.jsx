import React from 'react';
import { Link } from 'react-router-dom';
import mbCoding3d from '../assets/mb-coding-3d.jpg';
import Footer from '../components/Footer/Footer';
import './MedicalBillingPage.css';

const GLOBE_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260613_180732_a54afbf6-b30d-470e-861f-669871f09f67.mp4';

const BILLING_STEPS = [
  {
    num: '01',
    title: 'Patient Demographic & Schedule Entry',
    desc: 'Accurate collection, verification, and entry of patient demographics and scheduling details right from check-in to ensure clean claim generation.',
  },
  {
    num: '02',
    title: 'Certified Medical Coding (CPC & CIC)',
    desc: 'Skilled Certified Professional Coders (CPCs) and Certified Inpatient Coders translate clinical documentation into accurate ICD-10-CM, CPT, HCPCS, and Evaluation & Management (E/M) codes.',
  },
  {
    num: '03',
    title: 'Electronic & Paper Claims Submission',
    desc: 'Multi-layer claim scrubbing and prompt electronic (EDI) or paper claim submissions to commercial payers, Medicare, and Medicaid.',
  },
  {
    num: '04',
    title: 'ERA & Manual Payment Posting',
    desc: 'Timely posting of Electronic Remittance Advice (ERA) and manual checks/EOBs so your practice ledgers remain accurate and reconciled.',
  },
  {
    num: '05',
    title: 'Denial Management & Appeals',
    desc: 'Proactive root-cause analysis of denied or underpaid claims coupled with structured appeals processing to recover lost revenue.',
  },
  {
    num: '06',
    title: 'Compliance & Revenue Cycle Audits',
    desc: 'Routine internal control and coding compliance audits aligned with HIPAA regulations, Medicare, and Medicaid billing guidelines.',
  },
];

const OUTSOURCE_ADVANTAGES = [
  'HIPAA compliant (Complete Data and Document Security).',
  'Save up to 40% on operating costs per employee.',
  '100+ highly skilled support personnel are available.',
  'Reports are available in real-time.',
  'Innovative systems and software.',
  'Access to Certified Experts.',
  'Timely filed claims.',
  'Strict quality control and information security policies are in place.',
  'Reduce turnaround time.',
  'Provide correct coding across specialties consistently.',
  '100% transparency with data and processing.',
  'Secure information and data flow made possible by dependable networking software and infrastructure.',
];

const SPECIALTIES = [
  { name: 'Cardiology', desc: 'Diagnostic, interventional, and electrophysiology coding.' },
  { name: 'Gynecology', desc: 'OB/GYN outpatient, surgical, and preventive care billing.' },
  { name: 'Neurology', desc: 'Complex neurological testing, EEG/EMG, and consult coding.' },
  { name: 'Orthopedics', desc: 'Fracture care, joint procedures, and DME billing accuracy.' },
  { name: 'Pulmonology', desc: 'Respiratory therapy, sleep studies, and critical care coding.' },
  { name: 'Gastroenterology', desc: 'Endoscopy, colonoscopy, and GI clinic claim management.' },
  { name: 'Urology', desc: 'In-office procedures, surgical coding, and payer follow-up.' },
  { name: 'Emergency Medicine', desc: 'High-acuity ER, urgent care, and trauma coding precision.' },
  { name: 'Pathology & Labs', desc: 'High-volume diagnostic lab billing and modifier precision.' },
];

const CODING_SYSTEMS = [
  'Certified Professional Coders (CPCs)',
  'Certified Inpatient Coders',
  'ICD-10-CM Diagnosis Coding',
  'CPT Procedural Coding',
  'HCPCS Level II',
  'Evaluation & Management (E/M)',
];

const AUDIT_TYPES = [
  {
    title: 'Compliance Audits',
    desc: 'Ensure strict adherence to HIPAA privacy rules, Medicare, and Medicaid documentation standards across every claim.',
  },
  {
    title: 'Revenue Cycle Audits',
    desc: 'Identify underpayments, coding leakage, and workflow bottlenecks to maximize practice reimbursements.',
  },
  {
    title: 'Internal Control Audits',
    desc: 'Validate charge capture, payment posting, and reconciliation controls to minimize billing errors.',
  },
];

export default function MedicalBillingPage() {
  return (
    <div className="mb-page">
      <section className="mb-hero">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="mb-hero-video"
          src={GLOBE_VIDEO_URL}
          aria-hidden="true"
        />
        <div className="mb-hero-overlay" aria-hidden="true" />

        <div className="mb-hero-inner">
          <span className="mb-eyebrow">MEDICAL BILLING &amp; CODING</span>
          <h1 className="mb-hero-title">
            Precision Coding &amp; <span>Clean Claim Submissions</span>
          </h1>
          <p className="mb-hero-subtitle">
            We offer cutting-edge medical billing and coding services to medical offices and
            facilities of all sizes—routinely boosting our clients&apos; revenue by at least
            10% while making the billing process efficient, compliant, and stress-free.
          </p>
          <Link to="/contact-us" className="mb-cta-btn">
            Request a Free Billing Audit →
          </Link>
        </div>
      </section>

      <section className="mb-section">
        <div className="mb-intro-split">
          <div className="mb-section-header">
            <span className="mb-label">WHO WE OFFER MEDICAL BILLING AND CODING SERVICES</span>
            <h2 className="mb-heading">
              Transforming Healthcare Services Into Maximum Revenue
            </h2>
            <p className="mb-subtext" style={{ marginBottom: '16px' }}>
              We provide a comprehensive range of medical billing and coding services to
              hospitals, emergency rooms, urgent cares, and physicians of different
              specialties. Our tried-and-true approach ensures accurate coding and maximum
              reimbursement, while our skilled team of medical billers and coders assures
              quick and accurate claim preparation in the shortest amount of time.
            </p>
            <p className="mb-subtext">
              We provide you with the proven knowledge of a vast network of experienced and
              skilled Certified Professional Coders (CPC) and Certified Inpatient Coders
              with significant coding exposure across specialty clinics, emergency rooms,
              urgent cares, hospitals, and healthcare systems. Our coding expertise
              encompasses ICD-10-CM, Evaluation and Management (E/M) codes, and CPT coding
              systems—alongside routine claim submissions, accounts receivable management,
              follow-ups, denials, and appeals.
            </p>
          </div>

          <div className="mb-intro-visual">
            <img
              src={mbCoding3d}
              alt="3D Medical Billing and Coding Illustration"
            />
          </div>
        </div>

        <div className="mb-workflow-grid">
          {BILLING_STEPS.map((step) => (
            <div key={step.num} className="mb-step-card">
              <div className="mb-step-num">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mb-specialties-band">
        <section className="mb-section">
          <div className="mb-section-header">
            <span className="mb-label">WHY OUTSOURCE TO MED GLOBE</span>
            <h2 className="mb-heading">
              Advantages of Outsourcing Medical Billing &amp; Coding Services
            </h2>
            <p className="mb-subtext">
              Med Globe Healthcare Solutions is a one-stop-shop offering complete revenue
              cycle management services across all areas of medical billing and coding.
            </p>
          </div>

          <div className="mb-advantages-grid">
            {OUTSOURCE_ADVANTAGES.map((adv) => (
              <div key={adv} className="mb-advantage-item">
                <span className="mb-advantage-check">✓</span>
                <p>{adv}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="mb-section">
        <div className="mb-section-header">
          <span className="mb-label">MULTI-SPECIALTY EXPERTISE</span>
          <h2 className="mb-heading">Specialties We Support</h2>
          <p className="mb-subtext">
            Trained coding and billing teams tailored to the unique payer rules of
            medical departments across the United States.
          </p>
        </div>

        <div className="mb-specialties-grid">
          {SPECIALTIES.map((spec) => (
            <div key={spec.name} className="mb-specialty-item">
              <h4>{spec.name}</h4>
              <p>{spec.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-coding-band">
        <div className="mb-coding-inner">
          <div>
            <span className="mb-coding-label">CODING &amp; AUDIT PRECISION</span>
            <h2 className="mb-coding-heading">
              Certified Coders &amp; Comprehensive RCM Audits
            </h2>
            <p className="mb-coding-desc">
              Our Certified Professional Coders (CPCs) and Certified Inpatient Coders
              specialize in ICD-10-CM, CPT, HCPCS, and Evaluation &amp; Management (E/M)
              coding—paired with routine compliance, revenue cycle, and internal control
              audits aligned with HIPAA, Medicare, and Medicaid guidelines.
            </p>
            <div className="mb-coding-badges">
              {CODING_SYSTEMS.map((item) => (
                <span key={item} className="mb-coding-badge">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-audit-grid">
            {AUDIT_TYPES.map((audit) => (
              <div key={audit.title} className="mb-audit-card">
                <h4>{audit.title}</h4>
                <p>{audit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
