import React, { useState } from 'react';
import shapesImg from '../../assets/shapes.png';
import './FaqSection.css';

export default function FaqSection() {
  // State to track open FAQ item (default to index 2: "How does billing work for Team Extension?")
  const [openIndex, setOpenIndex] = useState(2);

  const faqData = [
    {
      question: 'What services does Med Globe Healthcare Solutions provide?',
      answer:
        'We provide full-suite Revenue Cycle Management (RCM), including patient demographic & schedule entry, insurance verification, ICD-10/CPT/HCPCS medical coding, electronic & paper claim submission, ERA payment posting, AR follow-up, denial management, provider credentialing, and compliance audits.',
    },
    {
      question: 'What types of healthcare providers do you serve?',
      answer:
        'We partner with hospitals, emergency rooms, urgent care centers, healthcare systems, pathology laboratories, and independent private practices across the United States.',
    },
    {
      question: 'Which medical specialties do your billing teams support?',
      answer:
        'Our certified billing and coding specialists support 8+ core medical departments—including Cardiology, Gynecology, Neurology, Orthopedics, Pulmonology, Gastroenterology, Urology, and Pathology Laboratories—tailoring workflows to each specialty’s payer rules.',
    },
    {
      question: 'How do you ensure patient data security and billing compliance?',
      answer:
        'We adhere strictly to HIPAA data privacy regulations as well as Medicare and Medicaid billing guidelines, backed by routine revenue cycle and internal control compliance audits.',
    },
    {
      question: 'How do you handle denied claims and aging Accounts Receivable (AR)?',
      answer:
        'Our dedicated AR calling and denial coding teams perform root-cause analysis on every rejected or denied claim, submit structured appeals, and conduct diligent payer follow-ups to recover lost revenue and shorten collection cycles.',
    },
    {
      question: 'How can our practice request a free billing audit or appointment?',
      answer:
        'You can book an appointment directly using our consultation form below or reach out to our team at info@medglobehcs.com or +91-8130405907.',
    },
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="faq-container">
        {/* Background Left Shapes Graphic */}
        <div className="faq-bg-shapes" aria-hidden="true">
          <img src={shapesImg} alt="" className="faq-shapes-img" />
        </div>

        {/* Left Header Column */}
        <div className="faq-left-column">
          <h2 className="faq-main-title">
            Frequently Asked <span className="faq-title-blue">Questions</span>
          </h2>
          <p className="faq-subtitle">
            Answers to common questions from hospitals, clinics, and private practices about our medical billing, coding, and RCM workflows.
          </p>
        </div>

        {/* Right Accordion Column */}
        <div className="faq-right-column">
          <div className="faq-accordion-list">
            {faqData.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className={`faq-accordion-item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    className="faq-accordion-header"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                  >
                    <span className="faq-question-text">{item.question}</span>
                    <span className="faq-chevron-icon">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points={isOpen ? '18 15 12 9 6 15' : '6 9 12 15 18 9'} />
                      </svg>
                    </span>
                  </button>

                  {isOpen && (
                    <div className="faq-accordion-body">
                      <p className="faq-answer-text">{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
