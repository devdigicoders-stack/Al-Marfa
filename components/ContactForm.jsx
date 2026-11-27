'use client';

import React, { useState } from 'react';

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      e.target.reset();
      setTimeout(() => setSubmitted(false), 6000);
    }, 1000);
  };

  return (
    <div className="contact-form-wrap">
      <span className="section-badge">
        <i className="fas fa-paper-plane"></i> Quick Inquiry
      </span>
      <h2 style={{ fontSize: '28px', marginBottom: '8px' }}>
        Drop Us a <span className="highlight">Message</span>
      </h2>
      <div className="divider divider-left" style={{ marginBottom: '25px' }}></div>
      <p style={{ color: 'var(--text-light)', marginBottom: '25px', fontSize: '14.5px' }}>
        Interested in Systemic Facilities Management, workforce deployment, construction sequencing, or oil & gas technical assistance? Submit the form below for a swift consultation.
      </p>

      {submitted && (
        <div style={{ padding: '15px 20px', background: 'rgba(94, 163, 56, 0.15)', borderLeft: '4px solid var(--green)', borderRadius: '6px', marginBottom: '20px', color: '#2d6a14', fontWeight: 600 }}>
          <i className="fas fa-check-circle" style={{ marginRight: '8px' }}></i>
          Thank you! Your inquiry has been sent to Al Marfa. Our Doha team will reach out shortly.
        </div>
      )}

      <form id="contactForm" className="contact-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label style={{ display: 'block', fontSize: '13.5px', fontWeight: 600, color: 'var(--primary)', marginBottom: '6px' }}>
              Your Name *
            </label>
            <input type="text" name="name" className="form-control" placeholder="e.g. Nasser Al-Kuwari" required />
          </div>
          <div className="form-group">
            <label style={{ display: 'block', fontSize: '13.5px', fontWeight: 600, color: 'var(--primary)', marginBottom: '6px' }}>
              Your Email *
            </label>
            <input type="email" name="email" className="form-control" placeholder="name@company.qa" required />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label style={{ display: 'block', fontSize: '13.5px', fontWeight: 600, color: 'var(--primary)', marginBottom: '6px' }}>
              Phone / Mobile *
            </label>
            <input type="tel" name="phone" className="form-control" placeholder="+974 XXXX XXXX" required />
          </div>
          <div className="form-group">
            <label style={{ display: 'block', fontSize: '13.5px', fontWeight: 600, color: 'var(--primary)', marginBottom: '6px' }}>
              Area of Interest *
            </label>
            <select name="service" className="form-control" defaultValue="" required>
              <option value="" disabled>Select Service / Capability</option>
              <option value="systemic-fm">Systemic Facilities Management</option>
              <option value="workforce">01 Workforce Solutions</option>
              <option value="construction">02 Construction Management</option>
              <option value="technical">03 Technical Assistance (Oil & Gas)</option>
              <option value="realestate">04 Real Estate Management</option>
              <option value="other">General Commercial Inquiry</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label style={{ display: 'block', fontSize: '13.5px', fontWeight: 600, color: 'var(--primary)', marginBottom: '6px' }}>
            Facility Location / Property Type
          </label>
          <input type="text" name="subject" className="form-control" placeholder="e.g. West Bay Commercial Tower / Industrial Site" />
        </div>

        <div className="form-group">
          <label style={{ display: 'block', fontSize: '13.5px', fontWeight: 600, color: 'var(--primary)', marginBottom: '6px' }}>
            Your Message / Requirements *
          </label>
          <textarea name="message" className="form-control" placeholder="Please describe your facility requirements or project scope..." required></textarea>
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '15px', fontSize: '16px' }} disabled={loading}>
          {loading ? (
            <>
              <i className="fas fa-spinner fa-spin"></i> Processing Request...
            </>
          ) : (
            <>
              Send Message <i className="fas fa-paper-plane"></i>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
