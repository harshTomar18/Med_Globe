import React from 'react';
import './OnboardingSection.css';

export default function OnboardingSection() {
  const stepsData = [
    {
      stepNum: '01',
      timeTag: 'STEP 01',
      title: 'Patient Demographics',
      desc: 'Accurate collection, verification, and entry of patient demographics and scheduling data right from the initial visit to ensure clean claim generation.',
    },
    {
      stepNum: '02',
      timeTag: 'STEP 02',
      title: 'Insurance Verification',
      desc: 'Real-time eligibility checks, benefit verification, and prior authorizations before medical services are delivered to prevent avoidable claim rejections.',
    },
    {
      stepNum: '03',
      timeTag: 'STEP 03',
      title: 'Coding & Charge Entry',
      desc: 'Certified coding specialists review clinical documentation and assign accurate ICD-10-CM, CPT, and HCPCS codes for maximum allowable reimbursement.',
    },
    {
      stepNum: '04',
      timeTag: 'STEP 04',
      title: 'Clean Claim Submission',
      desc: 'Multi-layer claim scrubbing and timely electronic (EDI) or paper claim submission to commercial insurance payers, Medicare, and Medicaid.',
    },
    {
      stepNum: '05',
      timeTag: 'STEP 05',
      title: 'Payment Posting & AR',
      desc: 'Prompt posting of Electronic Remittance Advice (ERA) and manual payments combined with diligent Accounts Receivable follow-ups to accelerate cash flow.',
    },
    {
      stepNum: '06',
      timeTag: 'STEP 06',
      title: 'Denial Management & Audits',
      desc: 'Proactive root-cause analysis of denied claims, structured appeals processing, and routine HIPAA & internal control compliance audits.',
    },
  ];

  return (
    <section className="onboarding-section">
      <div className="onboarding-container">
        {/* Header Row */}
        <div className="onboarding-header-wrapper">
          <div className="onboarding-left-header">
            <span className="onboarding-badge-span">OUR RCM PROCESS</span>
            <h2 className="onboarding-main-title">
              From patient intake to final reimbursement in six seamless steps
            </h2>
          </div>
          <div className="onboarding-right-header">
            <p className="onboarding-header-paragraph">
              Our revenue cycle workflow is built around one promise: if you succeed, we succeed. We eliminate billing errors so you can focus on patient care.
            </p>
          </div>
        </div>

        {/* 6 Steps Grid */}
        <div className="onboarding-steps-grid-wrapper">
          {/* Row 1 Dotted Connector Line */}
          <div className="dotted-line-connector row-1-connector" aria-hidden="true"></div>
          {/* Row 2 Dotted Connector Line */}
          <div className="dotted-line-connector row-2-connector" aria-hidden="true"></div>

          {stepsData.map((step, idx) => (
            <div key={step.stepNum} className={`onboarding-step-card step-${idx + 1}`}>
              <div className="step-top-tag-wrapper">
                <span className="step-time-tag">{step.timeTag}</span>
              </div>
              <div className="step-number-badge-wrapper">
                <div className="step-number-pill">{step.stepNum}</div>
              </div>
              <div className="step-content-wrapper">
                <h3 className="step-card-title">{step.title}</h3>
                <p className="step-card-desc">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
