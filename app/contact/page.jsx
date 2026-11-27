import ContactForm from '../../components/ContactForm';

export const metadata = {
  title: 'Contact Us | Al Marfa Property Development W.L.L. | Doha, Qatar',
  description:
    'Get in touch with Al Marfa Property Development WLL in Doha, Qatar. Office: 3rd floor, Building 15, Al Jazeera Street 342, Fereej bin Mahmoud 23. Phone: +974 33089320.'
};

export default function ContactPage() {
  return (
    <>
      {/* Page Hero Banner */}
      <section
        className="page-hero"
        style={{ backgroundImage: "url('/images/contact-hq.jpg')" }}
      >
        <div className="container">
          <div className="page-hero-content">
            <div className="breadcrumb-nav">
              <a href="/">Home</a>
              <span className="separator">/</span>
              <span className="current">Contact Information</span>
            </div>
            <h1>LET'S KEEP YOUR FACILITY RUNNING</h1>
            <p>
              Connect with Al Marfa Property Development W.L.L. in Doha. Our operations advisory and engineering dispatch teams are ready to assist you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Details & Inquiry Form Section */}
      <section className="section bg-light">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Information Card */}
            <div className="contact-info-card">
              <span className="section-badge">
                <i className="fas fa-location-dot"></i> Doha Headquarters
              </span>
              <h2 style={{ fontSize: '28px', marginBottom: '8px' }}>
                Contact <span className="highlight">Information</span>
              </h2>
              <div className="divider divider-left" style={{ marginBottom: '30px' }}></div>

              <div className="contact-item">
                <div className="contact-icon"><i className="fas fa-building"></i></div>
                <div>
                  <h4>Company Name</h4>
                  <p>
                    <strong>Al Marfa Property Development WLL</strong><br />
                    Licensed Facilities & Critical Services Provider
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon"><i className="fas fa-map-marker-alt"></i></div>
                <div>
                  <h4>Office Location</h4>
                  <p>
                    3rd floor, Building 15<br />
                    Al Jazeera Street 342<br />
                    Fereej bin Mahmoud 23, Doha, State of Qatar
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon"><i className="fas fa-phone-alt"></i></div>
                <div>
                  <h4>Phone Number & Hotline</h4>
                  <p>
                    <a href="tel:+97433089320" style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '16px' }}>
                      +974 33089320
                    </a>
                  </p>
                  <p style={{ fontSize: '13px', color: 'var(--text-light)', marginTop: '2px' }}>
                    24/7 Operations Hotline for Active Contracts
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon"><i className="fas fa-envelope"></i></div>
                <div>
                  <h4>Email Address</h4>
                  <p>
                    <a href="mailto:info@almarfa-qatar.com" style={{ color: 'var(--primary)', fontWeight: 600 }}>
                      info@almarfa-qatar.com
                    </a>
                  </p>
                  <p style={{ fontSize: '13px', color: 'var(--text-light)', marginTop: '2px' }}>
                    Inquiries answered within 2 business hours
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon"><i className="fas fa-globe"></i></div>
                <div>
                  <h4>Official Website</h4>
                  <p>
                    <a href="https://www.almarfa-qatar.com" target="_blank" rel="noopener noreferrer">
                      www.almarfa-qatar.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon"><i className="fas fa-clock"></i></div>
                <div>
                  <h4>Office Business Hours</h4>
                  <p>
                    Sunday – Thursday: 8:00 AM – 5:00 PM<br />
                    Technical & Emergency Triage: 24/7 Monitored
                  </p>
                </div>
              </div>
            </div>

            {/* Drop Us A Message Form */}
            <ContactForm />
          </div>

          {/* Map Location Container */}
          <div className="map-container">
            <iframe
              title="Al Marfa Property Development Location Map Doha"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14430.73033785125!2d51.50570649999999!3d25.2812429!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e45dacd55734891%3A0xe54d5d9095640232!2sFereej%20Bin%20Mahmoud%2C%20Doha%2C%20Qatar!5e0!3m2!1sen!2sqa!4v1700000000000!5m2!1sen!2sqa"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Instant WhatsApp / Direct Communication Banner */}
      <section className="section" style={{ background: 'var(--white)', textAlign: 'center' }}>
        <div className="container">
          <span className="section-badge badge-green">
            <i className="fab fa-whatsapp"></i> Instant Messaging
          </span>
          <h2>Prefer Instant Communication?</h2>
          <div className="divider"></div>
          <p style={{ color: 'var(--text-light)', maxWidth: '600px', margin: '15px auto 30px', fontSize: '16px' }}>
            Our Doha operational team is available on WhatsApp for rapid technical queries, site visits, and urgent service requests.
          </p>
          <a
            href="https://wa.me/97433089320?text=Hello%20Al%20Marfa%20Team,%20I%20would%20like%20to%20discuss%20a%20facility%20management%20requirement."
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-green btn-lg"
          >
            <i className="fab fa-whatsapp" style={{ fontSize: '20px' }}></i> Start WhatsApp Chat (+974 33089320)
          </a>
        </div>
      </section>

      {/* Call To Action Banner */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-inner">
            <div className="cta-text">
              <span className="section-badge badge-white" style={{ marginBottom: '12px' }}>
                <i className="fas fa-check-double"></i> Thank You
              </span>
              <h2>LET'S KEEP YOUR FACILITY RUNNING</h2>
              <p>
                Al Marfa Property Development WLL – Reliable, hands-on, service-driven facilities experiences where every customer feels valued.
              </p>
            </div>
            <div className="cta-actions">
              <a href="tel:+97433089320" className="btn btn-primary btn-lg">
                <i className="fas fa-phone-alt"></i> Call +974 33089320
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
