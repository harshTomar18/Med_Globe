import React from 'react';
import proofRcm3d from '../../assets/proof-ar-specialist.jpg';
import proofHipaa3d from '../../assets/proof-hipaa-team.jpg';
import './ProofSection.css';

export default function ProofSection() {
  const caseStudies = [
    {
      id: 1,
      category: 'CARDIOLOGY & MULTI-SPECIALTY',
      title: 'Accelerated Claim Reimbursements & Cleared 90+ Day Aging AR Backlog',
      desc: 'By deploying dedicated demographic entry, certified ICD-10/CPT coding, and aggressive AR follow-up teams, we eliminated chronic payer rejections and boosted monthly cash flow.',
      metrics: [
        { value: '98.4%', label: 'Clean claim acceptance' },
        { value: '38%', label: 'Faster AR collection cycle' },
        { value: '8+', label: 'Specialties supported' },
      ],
      highlighted: true,
    },
    {
      id: 2,
      category: 'HOSPITALS & URGENT CARE',
      title: 'Streamlined ICD-10 Coding & Achieved 100% HIPAA & Medicare Audit Readiness',
      desc: 'Comprehensive insurance verification, prior authorizations, and internal control compliance audits empowered clinical staff to focus entirely on direct patient care.',
      metrics: [
        { value: '48 hrs', label: 'Average claim turnaround' },
        { value: '42%', label: 'Reduction in claim denials' },
        { value: '100%', label: 'HIPAA & payer compliance' },
      ],
      highlighted: false,
    },
  ];

  return (
    <section className="proof-section">
      <div className="proof-container">
        {/* Header Row */}
        <div className="proof-header-wrapper">
          <div className="proof-left-header">
            <span className="proof-badge-span">SPECIALTIES &amp; IMPACT</span>
            <h2 className="proof-main-title">
              Proven revenue cycle results across healthcare specialties
            </h2>
          </div>
          <div className="proof-right-header">
            <p className="proof-header-paragraph">
              Representative RCM engagements showing how Med Globe Healthcare Solutions accelerates reimbursements and maintains zero-error compliance.
            </p>
          </div>
        </div>

        {/* 2 Case Studies Grid */}
        <div className="proof-cards-grid">
          {caseStudies.map((card) => (
            <div
              key={card.id}
              className={`case-study-card ${card.highlighted ? 'card-highlighted' : ''}`}
            >
              {/* Card Banner Image */}
              <div className={`case-card-banner banner-${card.id}`}>
                <img
                  src={card.id === 1 ? proofRcm3d : proofHipaa3d}
                  alt={card.id === 1 ? '3D Medical Billing Analytics & Claim Recovery' : '3D HIPAA Compliance & Medical Coding'}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: '20px',
                    display: 'block',
                  }}
                />
              </div>

              {/* Card Body Content */}
              <div className="case-card-body">
                <div className="case-card-text-group">
                  <span className="case-category-badge">{card.category}</span>
                  <h3 className="case-card-title">{card.title}</h3>
                  <p className="case-card-desc">{card.desc}</p>
                </div>

                {/* Metrics Row */}
                <div className="case-metrics-row">
                  {card.metrics.map((m, idx) => (
                    <div key={idx} className="metric-col">
                      <span className="metric-value">{m.value}</span>
                      <span className="metric-label">{m.label}</span>
                    </div>
                  ))}
                </div>

                {/* Request Audit Link */}
                <a
                  href="#consultation-form-section"
                  className="case-study-link"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('consultation-form-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Request a free RCM audit</span>
                  <span className="link-arrow">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
