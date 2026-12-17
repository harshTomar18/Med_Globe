import React from 'react';
import ConsultationSection from '../components/ConsultationSection/ConsultationSection';
import Footer from '../components/Footer/Footer';
import './ContactPage.css';

const GLOBE_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260613_180732_a54afbf6-b30d-470e-861f-669871f09f67.mp4';

export default function ContactPage() {
  return (
    <div className="contact-page">
      <section className="contact-hero">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="contact-hero-video"
          src={GLOBE_VIDEO_URL}
          aria-hidden="true"
        />
        <div className="contact-hero-overlay" aria-hidden="true" />

        <div className="contact-hero-inner">
          <span className="contact-eyebrow">CONTACT US</span>
          <h1 className="contact-hero-title">
            Let&apos;s Connect &amp; <span>Book an Appointment</span>
          </h1>
          <p className="contact-hero-subtitle">
            Reach out to our medical billing and RCM specialists to schedule a free
            revenue cycle audit, select your medical department, and boost your practice&apos;s
            cash flow.
          </p>
        </div>
      </section>

      <section className="contact-info-band">
        <div className="contact-info-card">
          <h3>Operational Headquarters</h3>
          <p>Vaishali, Sector 1, Ghaziabad, Uttar Pradesh, India</p>
          <p>Supporting US Hospitals, Urgent Cares &amp; Private Practices</p>
        </div>

        <div className="contact-info-card">
          <h3>Email Inquiries</h3>
          <a href="mailto:info@medglobehcs.com">General: info@medglobehcs.com</a>
          <a href="mailto:hr@medglobehcs.com">Careers / HR: hr@medglobehcs.com</a>
        </div>

        <div className="contact-info-card">
          <h3>Support Hours</h3>
          <p>Mon – Sat · Dedicated RCM Support</p>
          <a href="mailto:info@medglobehcs.com">info@medglobehcs.com</a>
        </div>
      </section>

      <ConsultationSection />
      <Footer />
    </div>
  );
}
