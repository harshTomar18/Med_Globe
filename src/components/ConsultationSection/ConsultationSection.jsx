import React, { useState, useRef, useEffect } from 'react';
import './ConsultationSection.css';

const PENDING_KEY = 'medglobe_pending_consultations';

export default function ConsultationSection() {
  const fileInputRef = useRef(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    country: '',
    requirements: '',
    captchaInput: '',
  });
  const [attachedFileObj, setAttachedFileObj] = useState(null);
  const [attachedFile, setAttachedFile] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [popupState, setPopupState] = useState(null); // { type: 'success' | 'error', title: string, text: string }
  const [fieldErrors, setFieldErrors] = useState({});

  // Retry any locally queued enquiries if a previous submission hit a network/server outage
  useEffect(() => {
    async function flushPendingEnquiries() {
      let pending = [];
      try {
        pending = JSON.parse(localStorage.getItem(PENDING_KEY) || '[]');
      } catch {
        pending = [];
      }
      if (!Array.isArray(pending) || pending.length === 0) return;

      const apiBase = import.meta.env.VITE_API_URL || '';
      const remaining = [];
      for (const item of pending) {
        try {
          const payload = new FormData();
          payload.append('fullName', item.fullName || '');
          payload.append('email', item.email || '');
          payload.append('phone', item.phone || '');
          payload.append('subject', item.subject || '');
          payload.append('requirements', item.requirements || '');
          const res = await fetch(`${apiBase}/api/medglobe/consultations`, {
            method: 'POST',
            body: payload,
          });
          if (!res.ok) remaining.push(item);
        } catch {
          remaining.push(item);
        }
      }
      localStorage.setItem(PENDING_KEY, JSON.stringify(remaining));
    }
    flushPendingEnquiries();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      const digitsOnly = value.replace(/\D/g, '').slice(0, 10);
      setFormData((prev) => ({ ...prev, phone: digitsOnly }));
      setFieldErrors((prev) => ({ ...prev, phone: '' }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    const emailTrimmed = formData.email.trim();
    const phoneTrimmed = formData.phone.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailTrimmed)) {
      errors.email = 'Please enter a valid email address (e.g. name@company.com).';
    }
    if (!/^\d{10}$/.test(phoneTrimmed)) {
      errors.phone = 'Please enter a valid 10-digit phone number.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setSubmitting(true);
    setPopupState(null);
    try {
      const apiBase = import.meta.env.VITE_API_URL || '';
      const payload = new FormData();
      payload.append('fullName', formData.fullName);
      payload.append('email', formData.email);
      payload.append('phone', formData.phone);
      payload.append('subject', formData.country);
      payload.append('requirements', formData.requirements);
      if (attachedFileObj) {
        payload.append('attachment', attachedFileObj);
      }

      const res = await fetch(`${apiBase}/api/medglobe/consultations`, {
        method: 'POST',
        body: payload,
      });
      const text = await res.text();
      let data = {};
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        throw new Error('Server returned an unexpected response.');
      }
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Submission failed.');
      }

      setPopupState({
        type: 'success',
        title: 'Enquiry Submitted!',
        text: 'Thank you! Your appointment request has been saved. Our RCM team will contact you shortly.',
      });
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        country: '',
        requirements: '',
        captchaInput: '',
      });
      setAttachedFileObj(null);
      setAttachedFile('');
    } catch (err) {
      // Client-side fallback queue so the enquiry is retried automatically when server recovers
      try {
        const existing = JSON.parse(localStorage.getItem(PENDING_KEY) || '[]');
        existing.push({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          subject: formData.country,
          requirements: formData.requirements,
          queuedAt: new Date().toISOString(),
        });
        localStorage.setItem(PENDING_KEY, JSON.stringify(existing));
      } catch {
        // Ignore storage quota errors
      }
      setPopupState({
        type: 'error',
        title: 'Temporary Connection Issue',
        text:
          err.message ||
          'Could not reach the server right now. Your enquiry has been queued for automatic retry, or you can email info@medglobehcs.com.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="consultation-form-section" className="consultation-section">
      <div className="consultation-container">
        {/* Left Sidebar Info Column */}
        <div className="consultation-sidebar">
          {/* Quick Contact Links */}
          <div className="sidebar-quick-links">
            <a href="tel:+918130405907" className="quick-link-pill">
              <svg className="link-svg-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>Book A Call</span>
            </a>
            <a href="https://wa.me/918130405907" className="quick-link-pill" target="_blank" rel="noreferrer">
              <svg className="link-svg-icon whatsapp-svg" width="15" height="15" viewBox="0 0 24 24" fill="#25D366">
                <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.333 4.993L2 22l5.233-1.337a9.96 9.96 0 0 0 4.779 1.217h.004c5.506 0 9.989-4.478 9.99-9.985A9.986 9.986 0 0 0 12.012 2zm5.835 14.156c-.244.685-1.42 1.306-1.956 1.365-.505.056-1.157.08-1.859-.143a15.7 15.7 0 0 1-4.221-2.126 16.29 16.29 0 0 1-3.136-3.882c-.419-.699-.044-1.077.305-1.425.314-.314.685-.815 1.026-1.22.34-.405.453-.699.68-.1.227-.405 1.493-2.15 1.833-2.639.34-.488.68-.405 1.026-.405s.699.034 1.026.034c.34 0 .816-.128 1.25.908.435 1.036 1.492 3.638 1.628 3.91.136.272.227.59.045.952-.181.363-.272.59-.544.908-.272.318-.571.71-.816.953-.272.272-.556.568-.238 1.114.318.545 1.411 2.327 3.033 3.77 2.083 1.852 3.842 2.427 4.387 2.699.545.272.863.227 1.181-.136.318-.363 1.363-1.59 1.726-2.136.363-.545.726-.454 1.226-.272.5.182 3.18 1.5 3.725 1.772.545.272.909.409 1.045.636.136.227.136 1.318-.108 2.003z" />
              </svg>
              <span>WhatsApp</span>
            </a>
            <a href="mailto:info@medglobehcs.com" className="quick-link-pill">
              <svg className="link-svg-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>Email us</span>
            </a>
          </div>

          {/* Headline */}
          <h3 className="sidebar-title">Hospitals, Clinics &amp; Healthcare Systems</h3>

          {/* Key Feature List */}
          <div className="sidebar-features-list">
            <div className="sidebar-feature-card">
              <div className="feature-icon-badge">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                  <polyline points="17 6 23 6 23 12" />
                </svg>
              </div>
              <div className="feature-text-group">
                <span className="feature-bold-title">10%+ Revenue Boost</span>
                <span className="feature-sublabel">Save up to 40% on operating costs</span>
              </div>
            </div>

            <div className="sidebar-feature-card">
              <div className="feature-icon-badge">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div className="feature-text-group">
                <span className="feature-bold-title">100% HIPAA Compliant</span>
                <span className="feature-sublabel">Medicare &amp; Medicaid aligned</span>
              </div>
            </div>

            <div className="sidebar-feature-card">
              <div className="feature-icon-badge">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div className="feature-text-group">
                <span className="feature-bold-title">100+ Skilled Specialists</span>
                <span className="feature-sublabel">CPC, CIC, AR &amp; Denial Experts</span>
              </div>
            </div>
          </div>

          {/* Direct Contact Summary */}
          <div className="sidebar-contact-summary">
            <span className="sidebar-contact-label">DIRECT RCM DESK</span>
            <a href="mailto:info@medglobehcs.com" className="sidebar-contact-link">
              info@medglobehcs.com · hr@medglobehcs.com
            </a>
            <a href="tel:+918130405907" className="sidebar-contact-link">
              +91-8130405907 · Vaishali, Sector 1, Ghaziabad
            </a>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="consultation-form-column">
          <h2 className="form-main-title">Let&apos;s Connect / Book Appointment</h2>
          <p className="form-subtitle">Guaranteed response from our medical billing specialists.</p>

          <form className="consultation-form" onSubmit={handleSubmit}>
            <div className="form-row two-cols">
              {/* Full Name Input */}
              <div className="form-field-group">
                <label className="floating-label">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter Your Name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              {/* Email Input */}
              <div className="form-field-group">
                <label className="floating-label">Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={`form-input ${fieldErrors.email ? 'input-error' : ''}`}
                />
                {fieldErrors.email && (
                  <span className="field-error-text">{fieldErrors.email}</span>
                )}
              </div>
            </div>

            <div className="form-row two-cols">
              {/* Phone No Input */}
              <div className="form-field-group">
                <label className="floating-label">Phone No.</label>
                <input
                  type="tel"
                  name="phone"
                  inputMode="numeric"
                  maxLength={10}
                  pattern="\d{10}"
                  placeholder="Enter 10-Digit Phone No."
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className={`form-input ${fieldErrors.phone ? 'input-error' : ''}`}
                />
                {fieldErrors.phone && (
                  <span className="field-error-text">{fieldErrors.phone}</span>
                )}
              </div>

              {/* Subject Input */}
              <div className="form-field-group">
                <label className="floating-label">Subject</label>
                <input
                  type="text"
                  name="country"
                  placeholder="Enter Subject"
                  value={formData.country}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
            </div>

            {/* Your Requirements Textarea */}
            <div className="form-field-group full-width">
              <label className="floating-label">Your Requirements</label>
              <div className="textarea-wrapper">
                <textarea
                  name="requirements"
                  placeholder=""
                  rows="4"
                  value={formData.requirements}
                  onChange={handleChange}
                  className="form-textarea"
                />
                <input
                  ref={fileInputRef}
                  type="file"
                  style={{ display: 'none' }}
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null;
                    setAttachedFileObj(file);
                    setAttachedFile(file ? file.name : '');
                  }}
                />
                <button
                  type="button"
                  className="browse-files-btn"
                  onClick={() => fileInputRef.current?.click()}
                >
                  {attachedFile ? `Attached: ${attachedFile}` : 'Browse | Drop Files Here'}
                </button>
              </div>
            </div>

            {/* Submit Row */}
            <div className="form-bottom-row" style={{ justifyContent: 'flex-end' }}>
              <button type="submit" className="btn-enquire-now" disabled={submitting}>
                <span>{submitting ? 'Sending...' : 'Enquire Now'}</span>
                <span className="enquire-arrow">→</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      {popupState && (
        <div
          className="consultation-popup-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="consultation-popup-title"
          onClick={() => setPopupState(null)}
        >
          <div className="consultation-popup-card" onClick={(e) => e.stopPropagation()}>
            <div className={`consultation-popup-icon ${popupState.type}`}>
              {popupState.type === 'success' ? (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              )}
            </div>
            <h3 id="consultation-popup-title" className="consultation-popup-title">
              {popupState.title}
            </h3>
            <p className="consultation-popup-text">{popupState.text}</p>
            <button
              type="button"
              className="btn-popup-ok"
              onClick={() => setPopupState(null)}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
