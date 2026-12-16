import React, { useState } from 'react';
import flowImg from '../../assets/Flow 5 1.png';
import './EngagementModelsSection.css';

export default function EngagementModelsSection() {
  const [hoveredCol, setHoveredCol] = useState('teamExtension');

  const comparisonData = [
    {
      factor: 'Primary focus',
      teamExtension: 'End-to-end patient-to-payment',
      deliveryPods: 'Aging AR & denied claims',
      devCentres: 'ICD-10 / CPT & compliance',
    },
    {
      factor: 'Target providers',
      teamExtension: 'Private practices & clinics',
      deliveryPods: 'Hospitals & health systems',
      devCentres: 'Multi-specialty & ERs',
    },
    {
      factor: 'Compliance standard',
      teamExtension: 'HIPAA, Medicare & Medicaid',
      deliveryPods: 'Payer-specific appeal rules',
      devCentres: 'Internal control & coding',
    },
    {
      factor: 'Claim turnaround',
      teamExtension: '24–48 hour clean claim filing',
      deliveryPods: 'Rapid aging AR follow-up',
      devCentres: 'Same-day chart coding',
    },
    {
      factor: 'Core outcome',
      teamExtension: 'Higher cash flow & less admin',
      deliveryPods: 'Maximum revenue recovery',
      devCentres: 'Zero-error audit readiness',
    },
  ];

  return (
    <section className="engagement-models-section">
      <div className="engagement-models-container">
        {/* Title & Subtitle */}
        <div className="engagement-models-header-wrapper">
          <h2 className="engagement-models-title">
            Which Medical Billing Solution Fits Your Practice?
          </h2>
          <p className="engagement-models-subtitle">
            Every healthcare facility has unique revenue cycle challenges. Use this comparison to choose the RCM solution that best matches your practice goals.
          </p>
        </div>

        {/* Comparison Table Wrapper */}
        <div className="comparison-table-card-wrapper">
          <table className="comparison-table">
            <thead>
              <tr>
                <th
                  className={`th-factor ${hoveredCol === 'factor' ? 'highlighted-col' : ''}`}
                  onMouseEnter={() => setHoveredCol('factor')}
                >
                  FACTOR
                </th>
                <th
                  className={`th-team-extension ${hoveredCol === 'teamExtension' ? 'highlighted-col' : ''}`}
                  onMouseEnter={() => setHoveredCol('teamExtension')}
                >
                  FULL-SERVICE RCM
                </th>
                <th
                  className={`th-delivery-pods ${hoveredCol === 'deliveryPods' ? 'highlighted-col' : ''}`}
                  onMouseEnter={() => setHoveredCol('deliveryPods')}
                >
                  AR &amp; DENIAL RECOVERY
                </th>
                <th
                  className={`th-dev-centres ${hoveredCol === 'devCentres' ? 'highlighted-col' : ''}`}
                  onMouseEnter={() => setHoveredCol('devCentres')}
                >
                  CODING &amp; AUDITS
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((row, index) => (
                <tr key={index} className={`tr-row row-${index}`}>
                  <td
                    className={`td-factor ${hoveredCol === 'factor' ? 'highlighted-col' : ''}`}
                    onMouseEnter={() => setHoveredCol('factor')}
                  >
                    {row.factor}
                  </td>
                  <td
                    className={`td-team-extension relative-cell ${hoveredCol === 'teamExtension' ? 'highlighted-col' : ''}`}
                    onMouseEnter={() => setHoveredCol('teamExtension')}
                  >
                    {row.teamExtension}
                    {index === 3 && (
                      <div className="column-badge-arrow" aria-hidden="true">
                        <div className="svg-badge-circle">
                          <svg className="inner-anim-chevron-svg" width="20" height="20" viewBox="0 0 24 24" fill="none">
                            <path className="chevron-arrow chevron-1" d="M5 7l7 7 7-7" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                            <path className="chevron-arrow chevron-2" d="M5 13l7 7 7-7" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>
                    )}
                  </td>
                  <td
                    className={`td-delivery-pods ${hoveredCol === 'deliveryPods' ? 'highlighted-col' : ''}`}
                    onMouseEnter={() => setHoveredCol('deliveryPods')}
                  >
                    {row.deliveryPods}
                  </td>
                  <td
                    className={`td-dev-centres ${hoveredCol === 'devCentres' ? 'highlighted-col' : ''}`}
                    onMouseEnter={() => setHoveredCol('devCentres')}
                  >
                    {row.devCentres}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
