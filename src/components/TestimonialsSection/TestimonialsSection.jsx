import React from 'react';
import './TestimonialsSection.css';

const TESTIMONIALS = [
  {
    initials: 'RK',
    name: 'Dr. Rajesh Kulkarni',
    role: 'Managing Partner, HeartCare Clinic',
    quote:
      'Before switching, our front desk was spending hours every week chasing denied claims. Within two months, Med Globe cleaned up our 90-day AR backlog and got our reimbursements coming in on time.',
  },
  {
    initials: 'SM',
    name: 'Sarah Mitchell',
    role: 'Practice Administrator, Valley Urgent Care',
    quote:
      'What stood out to me was how straightforward their team is. Every ERA is posted promptly, our coding rejections dropped noticeably, and we always get a straight answer whenever we call about an account.',
  },
  {
    initials: 'AP',
    name: 'Dr. Anita Patel',
    role: 'Director, Midwest Multi-Specialty Group',
    quote:
      'Credentialing two new physicians used to drag on for months. They handled the CAQH updates and payer follow-ups from start to finish so our doctors could start seeing insured patients right away.',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        <div className="testimonials-header">
          <div>
            <span className="testimonials-label">CLIENT FEEDBACK</span>
            <h2 className="testimonials-title">
              What healthcare practices say about working with us
            </h2>
          </div>
          <p className="testimonials-subtext">
            Feedback from clinic administrators and physicians who rely on our billing,
            coding, and AR teams every day.
          </p>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((item) => (
            <article key={item.name} className="testimonial-card">
              <div>
                <div className="testimonial-stars" aria-label="5 out of 5 stars">
                  ★★★★★
                </div>
                <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
              </div>

              <div className="testimonial-author">
                <div className="testimonial-avatar" aria-hidden="true">
                  {item.initials}
                </div>
                <div>
                  <span className="testimonial-name">{item.name}</span>
                  <span className="testimonial-role">{item.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
