import Link from 'next/link';

export const metadata = {
  title: 'About Us | Al Marfa Property Development W.L.L. | Doha, Qatar',
  description:
    "Discover Al Marfa Property Development WLL - Doha's most trusted critical services company built on the premise that facilities should feel effortless. European operational discipline and South Asian resilience."
};

export default function AboutPage() {
  return (
    <>
      {/* Page Hero Banner */}
      <section
        className="page-hero"
        style={{ backgroundImage: "url('/images/hero-doha.jpg')" }}
      >
        <div className="container">
          <div className="page-hero-content">
            <div className="breadcrumb-nav">
              <Link href="/">Home</Link>
              <span className="separator">/</span>
              <span className="current">About Us</span>
            </div>
            <h1>About Al Marfa Property Development</h1>
            <p>
              A Doha-based critical services company built on the premise that facilities should feel effortless. Combining European operational discipline with South Asian business resilience.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction & Foundation */}
      <section className="section">
        <div className="container">
          <div className="about-grid">
            <div className="about-content">
              <span className="section-badge">
                <i className="fas fa-compass"></i> Introduction
              </span>
              <h2>
                Facilities Should Feel <span className="highlight">Effortless.</span>
              </h2>
              <div className="divider divider-left"></div>

              <p className="about-lead">
                Al Marfa is a Doha-based critical services company built around this simple idea.
              </p>

              <p className="about-text">
                In a market known for rapid growth, architectural ambition and evolving expectations, we focus on delivering spaces that work — practical, well-maintained and ready for people and organisations to live, work and thrive.
              </p>

              <p className="about-text">
                We operate with a hands-on mindset. Whether it’s ensuring day-to-day operations run smoothly, supporting commercial tenants, or managing residential units, our approach is grounded in reliability, transparency, and service quality.
              </p>

              <div
                style={{
                  background: 'rgba(193, 39, 45, 0.06)',
                  borderLeft: '4px solid var(--accent)',
                  padding: '20px 24px',
                  borderRadius: '0 var(--radius-sm) var(--radius-sm) 0',
                  margin: '25px 0'
                }}
              >
                <h4 style={{ color: 'var(--accent)', fontSize: '17px', fontWeight: 800, textTransform: 'uppercase', marginBottom: '5px' }}>
                  Our Operating Belief
                </h4>
                <p style={{ color: 'var(--primary)', fontSize: '16px', fontWeight: 700, margin: 0 }}>
                  "WE DON’T CHASE TRENDS; WE BUILD TRUST THROUGH CONSISTENT DELIVERY."
                </p>
              </div>

              <p className="about-text">
                Al Marfa positions itself as a dependable partner for customers and property owners who value stability, clarity, and a service culture that feels personal rather than corporate.
              </p>
            </div>

            <div className="about-image-wrap">
              <img
                src="/images/about-facility.jpg"
                alt="Critical Facilities Management in Doha"
                className="about-img-main"
              />
              <div className="about-experience-badge">
                <i className="fas fa-award badge-icon"></i>
                <div className="badge-text">
                  <h4>Service with System</h4>
                  <p>Doha, State of Qatar</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Identity (4 Pillars) */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">
              <i className="fas fa-fingerprint"></i> Brand DNA
            </span>
            <h2>
              OUR <span className="highlight">IDENTITY</span>
            </h2>
            <div className="divider"></div>
            <p>
              The foundational principles that guide every operational protocol, technician dispatch, and customer touchpoint.
            </p>
          </div>

          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon"><i className="fas fa-concierge-bell"></i></div>
              <h3>Service-First Culture</h3>
              <p>
                Every interaction matters. From reception to maintenance, we prioritize responsiveness and professionalism, ensuring tenants and property owners feel genuinely supported at all hours.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon"><i className="fas fa-tasks"></i></div>
              <h3>Operational Discipline</h3>
              <p>
                Clean spaces, organized processes, and meticulously maintained facilities are the foundation of our work. We leave nothing to chance through structured checklists and oversight.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon"><i className="fas fa-headset"></i></div>
              <h3>Customer-Focused Solutions</h3>
              <p>
                We listen, adapt, and act quickly to ensure comfort and operational continuity for our customers. No rigid bureaucratic bottlenecks — just practical, swift resolutions.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon"><i className="fas fa-lightbulb"></i></div>
              <h3>Practical Innovation</h3>
              <p>
                We adopt technology and modern practices only when they genuinely improve efficiency and experience. Technology serves the building and its people — not the other way around.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Commitment Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">
              <i className="fas fa-bullseye"></i> Guiding Purpose
            </span>
            <h2>
              VISION – MISSION – <span className="highlight">COMMITMENT</span>
            </h2>
            <div className="divider"></div>
            <p>
              Setting a new benchmark for everyday property experience in Qatar through disciplined operations and human-centered care.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
            <div className="service-card" style={{ borderTop: '5px solid var(--primary)' }}>
              <div className="service-icon" style={{ background: 'rgba(11, 37, 89, 0.08)', color: 'var(--primary)' }}>
                <i className="fas fa-eye"></i>
              </div>
              <h3>OUR VISION</h3>
              <p>
                To deliver reliable, service-driven facilities experiences where every customer feels valued and every property is managed with discipline, care, and professionalism.
              </p>
              <p style={{ fontSize: '13.5px', color: 'var(--text-light)', marginTop: '10px' }}>
                We focus on operational excellence, responsive service, and well-maintained facilities that make daily life effortless for residents, businesses, and partners.
              </p>
            </div>

            <div className="service-card" style={{ borderTop: '5px solid var(--accent)' }}>
              <div className="service-icon" style={{ background: 'rgba(193, 39, 45, 0.08)', color: 'var(--accent)' }}>
                <i className="fas fa-flag"></i>
              </div>
              <h3>OUR MISSION</h3>
              <p>
                To be Doha’s most trusted critical services company – known for consistency, professionalism, and spaces that feel genuinely cared for.
              </p>
              <p style={{ fontSize: '13.5px', color: 'var(--text-light)', marginTop: '10px' }}>
                We aim to set a new standard for everyday property experience by combining disciplined operations with a human-centered service culture.
              </p>
            </div>

            <div className="service-card" style={{ borderTop: '5px solid var(--green)' }}>
              <div className="service-icon" style={{ background: 'rgba(94, 163, 56, 0.1)', color: 'var(--green)' }}>
                <i className="fas fa-hand-holding-heart"></i>
              </div>
              <h3>OUR COMMITMENT</h3>
              <ul className="service-feature-checklist" style={{ marginTop: '10px' }}>
                <li><i className="fas fa-check-circle" style={{ color: 'var(--green)' }}></i> To deliver facilities that feel cared for.</li>
                <li><i className="fas fa-check-circle" style={{ color: 'var(--green)' }}></i> To treat every customer with respect.</li>
                <li><i className="fas fa-check-circle" style={{ color: 'var(--green)' }}></i> To operate with integrity and professionalism.</li>
                <li><i className="fas fa-check-circle" style={{ color: 'var(--green)' }}></i> To make everyday experiences inside your properties seamless.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Role in Qatar */}
      <section
        className="section bg-dark"
        style={{
          backgroundImage: "linear-gradient(135deg, rgba(7, 23, 57, 0.95), rgba(11, 37, 89, 0.92)), url('/images/about-handshake.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="container">
          <div className="about-grid">
            <div className="about-content">
              <span className="section-badge badge-white">
                <i className="fas fa-map-marked-alt"></i> Qatar Market Leadership
              </span>
              <h2 style={{ color: 'var(--white)' }}>
                OUR ROLE IN <span className="highlight">QATAR</span>
              </h2>
              <div className="divider divider-left"></div>

              <p style={{ fontSize: '18px', color: 'rgba(255, 255, 255, 0.9)', lineHeight: 1.8, marginBottom: '20px' }}>
                Qatar's business landscape is dynamic, competitive and fast-moving.
              </p>

              <p style={{ fontSize: '16px', color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.8, marginBottom: '25px' }}>
                Al Marfa positions itself as a dependable partner for customers and property owners who value stability, clarity, and a service culture that feels personal rather than corporate.
              </p>

              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderLeft: '5px solid var(--accent)',
                  padding: '25px',
                  borderRadius: 'var(--radius-sm)',
                  margin: '25px 0'
                }}
              >
                <h3 style={{ fontSize: '22px', color: 'var(--white)', fontWeight: 800, marginBottom: '6px' }}>
                  WE DON'T AIM TO BE THE BIGGEST.
                </h3>
                <h4 style={{ fontSize: '18px', color: '#ff5e63', fontWeight: 700 }}>
                  WE AIM TO BE THE MOST RELIABLE.
                </h4>
              </div>

              <p style={{ fontSize: '15px', color: 'rgba(255, 255, 255, 0.75)', lineHeight: 1.7 }}>
                In an era of rapid regional infrastructure expansion, long-term asset value is preserved only by relentless maintenance discipline, certified manpower, and continuous systemic monitoring.
              </p>
            </div>

            <div className="about-image-wrap">
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  padding: '40px',
                  borderRadius: 'var(--radius)'
                }}
              >
                <h3 style={{ color: 'var(--white)', fontSize: '24px', marginBottom: '20px' }}>The Al Marfa Difference</h3>

                <div style={{ marginBottom: '20px', display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
                  <i className="fas fa-check-square" style={{ color: 'var(--green)', fontSize: '20px', marginTop: '3px' }}></i>
                  <div>
                    <h5 style={{ color: 'var(--white)', fontSize: '16px' }}>European Operational Discipline</h5>
                    <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13.5px' }}>
                      Precision, process rigor, safety benchmarks, and preventative methodology.
                    </p>
                  </div>
                </div>

                <div style={{ marginBottom: '20px', display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
                  <i className="fas fa-check-square" style={{ color: 'var(--green)', fontSize: '20px', marginTop: '3px' }}></i>
                  <div>
                    <h5 style={{ color: 'var(--white)', fontSize: '16px' }}>South Asian Business Resilience</h5>
                    <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13.5px' }}>
                      Agility, problem-solving resourcefulness, and round-the-clock dedication.
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
                  <i className="fas fa-check-square" style={{ color: 'var(--green)', fontSize: '20px', marginTop: '3px' }}></i>
                  <div>
                    <h5 style={{ color: 'var(--white)', fontSize: '16px' }}>Local Regulatory Mastery</h5>
                    <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13.5px' }}>
                      Full compliance with Qatar Civil Defence, Kahramaa, Ashghal, and MOPH standards.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Stand For Detailed Pillars */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <span className="section-badge"><i className="fas fa-gem"></i> Core Pillars</span>
            <h2>WHAT WE <span className="highlight">STAND FOR</span></h2>
            <div className="divider"></div>
            <p>Every operational process at Al Marfa is calibrated around these four commitments to our clients.</p>
          </div>

          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon"><i className="fas fa-stream"></i></div>
              <h3>Consistency over complexity</h3>
              <p>
                Facilities don’t need to be complicated. We keep things clear, structured, and predictable. No convoluted reporting, no ambiguous service tiers — just reliable results daily.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon"><i className="fas fa-check-double"></i></div>
              <h3>Quality in the everyday</h3>
              <p>
                Clean offices, well-maintained facilities, organized reception, and smooth visitor experiences. We recognize that reputations are made or lost in the small daily details.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon"><i className="fas fa-heart"></i></div>
              <h3>People at the center</h3>
              <p>
                Our team is trained to deliver 5-star services across all touchpoints. We invest in continuous workforce training, safety gear, and dignity in work that translates into exceptional service.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon"><i className="fas fa-shield-alt"></i></div>
              <h3>Accountability</h3>
              <p>
                We take ownership of every detail, from pantry service to building operations. When unexpected issues arise, our team steps forward immediately with answers and action.
              </p>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <div
              style={{
                display: 'inline-block',
                padding: '15px 40px',
                background: 'var(--white)',
                borderRadius: '50px',
                boxShadow: 'var(--shadow)',
                border: '1px solid var(--border)'
              }}
            >
              <span style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '18px' }}>
                Al Marfa – Service with System
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action Banner */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-inner">
            <div className="cta-text">
              <span className="section-badge badge-white" style={{ marginBottom: '12px' }}>
                <i className="fas fa-handshake"></i> Partner With Doha's Trusted FM Company
              </span>
              <h2>LET'S KEEP YOUR FACILITY RUNNING</h2>
              <p>
                Experience critical facilities services that prioritize responsiveness, operational discipline, and transparency. Speak with our operations director today.
              </p>
            </div>
            <div className="cta-actions">
              <Link href="/contact" className="btn btn-primary btn-lg">
                Contact Us Today
              </Link>
              <a href="tel:+97433089320" className="btn btn-outline btn-lg">
                <i className="fas fa-phone-alt"></i> +974 33089320
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
