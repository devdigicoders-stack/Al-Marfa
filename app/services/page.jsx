import Link from 'next/link';

export const metadata = {
  title: 'Scope of Services | Al Marfa Property Development W.L.L. | Doha, Qatar',
  description:
    'Al Marfa Property Development - Four Capabilities. One Partner. Workforce Solutions, Construction Management, Technical Assistance for Oil & Gas, and Asset-focused Real Estate Management in Qatar.'
};

export default function ServicesPage() {
  return (
    <>
      {/* Page Hero Banner */}
      <section
        className="page-hero"
        style={{ backgroundImage: "url('/images/hero-industrial.jpg')" }}
      >
        <div className="container">
          <div className="page-hero-content">
            <div className="breadcrumb-nav">
              <Link href="/">Home</Link>
              <span className="separator">/</span>
              <span className="current">Our Scope of Services</span>
            </div>
            <h1>FOUR CAPABILITIES. ONE PARTNER.</h1>
            <p>
              Tailored facility management, technical industrial assistance, construction sequencing, and workforce deployment built for reliability and operational continuity.
            </p>
          </div>
        </div>
      </section>

      {/* Scope Overview Quick Jump */}
      <section className="section-sm bg-light">
        <div className="container">
          <div className="services-grid">
            <a href="#workforce" className="service-card" style={{ textAlign: 'center', padding: '25px 20px' }}>
              <span className="service-number">01</span>
              <div className="service-icon" style={{ margin: '0 auto 15px' }}><i className="fas fa-users-cog"></i></div>
              <h4 style={{ fontSize: '16px', color: 'var(--primary)' }}>Workforce Solutions</h4>
              <span style={{ fontSize: '12px', color: 'var(--accent)', fontWeight: 700, marginTop: '8px', display: 'inline-block' }}>Explore Details ↓</span>
            </a>

            <a href="#construction" className="service-card" style={{ textAlign: 'center', padding: '25px 20px' }}>
              <span className="service-number">02</span>
              <div className="service-icon" style={{ margin: '0 auto 15px' }}><i className="fas fa-hard-hat"></i></div>
              <h4 style={{ fontSize: '16px', color: 'var(--primary)' }}>Construction Management</h4>
              <span style={{ fontSize: '12px', color: 'var(--accent)', fontWeight: 700, marginTop: '8px', display: 'inline-block' }}>Explore Details ↓</span>
            </a>

            <a href="#technical" className="service-card" style={{ textAlign: 'center', padding: '25px 20px' }}>
              <span className="service-number">03</span>
              <div className="service-icon" style={{ margin: '0 auto 15px' }}><i className="fas fa-oil-well"></i></div>
              <h4 style={{ fontSize: '16px', color: 'var(--primary)' }}>Technical Assistance</h4>
              <span style={{ fontSize: '12px', color: 'var(--accent)', fontWeight: 700, marginTop: '8px', display: 'inline-block' }}>Explore Details ↓</span>
            </a>

            <a href="#realestate" className="service-card" style={{ textAlign: 'center', padding: '25px 20px' }}>
              <span className="service-number">04</span>
              <div className="service-icon" style={{ margin: '0 auto 15px' }}><i className="fas fa-city"></i></div>
              <h4 style={{ fontSize: '16px', color: 'var(--primary)' }}>Real Estate Management</h4>
              <span style={{ fontSize: '12px', color: 'var(--accent)', fontWeight: 700, marginTop: '8px', display: 'inline-block' }}>Explore Details ↓</span>
            </a>
          </div>
        </div>
      </section>

      {/* Capability 01: Workforce Solutions */}
      <section className="section" id="workforce">
        <div className="container">
          <div className="service-detail-card">
            <div className="service-detail-img">
              <img src="/images/service-workforce.jpg" alt="Workforce Solutions Qatar" />
            </div>
            <div className="service-detail-body">
              <span className="service-tag">Capability 01</span>
              <h3>Workforce Solutions</h3>
              <p>
                <strong>Skilled & unskilled workforce deployment for building operations and industrial sites.</strong>
              </p>
              <p>
                Al Marfa provides structured, dependable workforce supply tailored to Qatar’s regulatory landscape and operational realities. We manage the sourcing, compliance vetting, onboarding, training, and day-to-day supervision of technical and support personnel.
              </p>

              <ul className="service-feature-checklist">
                <li><i className="fas fa-check-circle"></i> Building operations technicians (HVAC, Electrical, Plumbing, MEP)</li>
                <li><i className="fas fa-check-circle"></i> Industrial site operatives and general skilled support</li>
                <li><i className="fas fa-check-circle"></i> Front-of-house customer service, reception, and concierge staff</li>
                <li><i className="fas fa-check-circle"></i> Cleaners, janitorial teams, and sterile environment custodians</li>
                <li><i className="fas fa-check-circle"></i> Full compliance with Qatar labour laws, health & safety certifications</li>
              </ul>

              <div>
                <Link href="/contact" className="btn btn-primary">
                  Request Workforce Deployment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capability 02: Construction Management */}
      <section className="section bg-light" id="construction">
        <div className="container">
          <div className="service-detail-card reversed">
            <div className="service-detail-body">
              <span className="service-tag" style={{ color: 'var(--primary)' }}>Capability 02</span>
              <h3>Construction Management</h3>
              <p>
                <strong>Coordinated delivery, sequencing and quality control for construction and refurbishment.</strong>
              </p>
              <p>
                Whether renovating existing commercial floors, executing tenant fit-outs, or managing complex building refurbishment, Al Marfa ensures flawless sequencing that minimizes disruption to active occupants and guarantees structural and aesthetic excellence.
              </p>

              <ul className="service-feature-checklist">
                <li><i className="fas fa-check-circle" style={{ color: 'var(--primary)' }}></i> Coordinated trade sequencing and project scheduling</li>
                <li><i className="fas fa-check-circle" style={{ color: 'var(--primary)' }}></i> Commercial and residential interior refurbishment</li>
                <li><i className="fas fa-check-circle" style={{ color: 'var(--primary)' }}></i> Stringent on-site quality control & QA/QC audits</li>
                <li><i className="fas fa-check-circle" style={{ color: 'var(--primary)' }}></i> Subcontractor orchestration and materials compliance</li>
                <li><i className="fas fa-check-circle" style={{ color: 'var(--primary)' }}></i> Handover commissioning and defect liability management</li>
              </ul>

              <div>
                <Link href="/contact" className="btn btn-navy">
                  Inquire About Construction Services
                </Link>
              </div>
            </div>
            <div className="service-detail-img">
              <img src="/images/service-construction.jpg" alt="Construction Management Qatar" />
            </div>
          </div>
        </div>
      </section>

      {/* Capability 03: Technical Assistance */}
      <section className="section" id="technical">
        <div className="container">
          <div className="service-detail-card">
            <div className="service-detail-img">
              <img src="/images/service-oilgas.jpg" alt="Technical Assistance for Oil and Gas" />
            </div>
            <div className="service-detail-body">
              <span className="service-tag" style={{ color: 'var(--accent)' }}>Capability 03</span>
              <h3>Technical Assistance</h3>
              <p>
                <strong>Specialist support for Oil & Gas and critical industries.</strong>
              </p>
              <p>
                In high-stakes industrial environments, downtime is not an option. Al Marfa delivers specialized engineering and technical assistance built around safety discipline, international industry standards, and rapid crisis response.
              </p>

              <ul className="service-feature-checklist">
                <li><i className="fas fa-check-circle" style={{ color: 'var(--accent)' }}></i> Specialist support for Oil & Gas, petrochemical and refining assets</li>
                <li><i className="fas fa-check-circle" style={{ color: 'var(--accent)' }}></i> Industrial maintenance shutdowns and planned turnaround assistance</li>
                <li><i className="fas fa-check-circle" style={{ color: 'var(--accent)' }}></i> Instrumentation, calibration, and electrical automation checks</li>
                <li><i className="fas fa-check-circle" style={{ color: 'var(--accent)' }}></i> Predictive vibration, thermal imaging, and condition monitoring</li>
                <li><i className="fas fa-check-circle" style={{ color: 'var(--accent)' }}></i> Strict adherence to Qatargas, QatarEnergy, and QP safety parameters</li>
              </ul>

              <div>
                <Link href="/contact" className="btn btn-primary">
                  Connect with Industrial Specialists
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capability 04: Real Estate Management */}
      <section className="section bg-light" id="realestate">
        <div className="container">
          <div className="service-detail-card reversed">
            <div className="service-detail-body">
              <span className="service-tag" style={{ color: 'var(--green)' }}>Capability 04</span>
              <h3>Real Estate Management</h3>
              <p>
                <strong>Asset-focused property management balancing operations & performance.</strong>
              </p>
              <p>
                Al Marfa approaches property management from an owner’s perspective: keeping properties immaculately maintained while optimizing operational overhead and fostering long-term tenant satisfaction and retention across residential and commercial developments.
              </p>

              <ul className="service-feature-checklist">
                <li><i className="fas fa-check-circle" style={{ color: 'var(--green)' }}></i> Asset-focused lifecycle operations balancing cost and longevity</li>
                <li><i className="fas fa-check-circle" style={{ color: 'var(--green)' }}></i> Tenant onboarding, continuous support, and lease liaison</li>
                <li><i className="fas fa-check-circle" style={{ color: 'var(--green)' }}></i> Preventative maintenance budgeting and utility optimization</li>
                <li><i className="fas fa-check-circle" style={{ color: 'var(--green)' }}></i> Facilities condition surveys and capital replacement planning</li>
                <li><i className="fas fa-check-circle" style={{ color: 'var(--green)' }}></i> Comprehensive vendor management and SLA tracking</li>
              </ul>

              <div>
                <Link href="/contact" className="btn btn-green">
                  Discuss Real Estate Management
                </Link>
              </div>
            </div>
            <div className="service-detail-img">
              <img src="/images/service-realestate.jpg" alt="Real Estate Property Management Doha" />
            </div>
          </div>
        </div>
      </section>

      {/* Systemic FM Teaser */}
      <section className="section" style={{ background: 'linear-gradient(135deg, #071739 0%, #0b2559 100%)', color: 'var(--white)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', alignItems: 'center' }}>
            <div>
              <span className="section-badge badge-white">
                <i className="fas fa-server"></i> Integrated Infrastructure
              </span>
              <h2 style={{ color: 'var(--white)', fontSize: '36px', marginBottom: '15px' }}>
                Systemic Facilities Management
              </h2>
              <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.85)', lineHeight: 1.8, marginBottom: '25px' }}>
                All four capabilities are powered by our signature Systemic FM framework — bringing together BMS, CMS, IoT Telemetry, CAFM/CMMS, Fire & Alarm, and Security into one unified operational dashboard.
              </p>
              <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                <Link href="/systemic-fm" className="btn btn-primary">
                  Explore Systemic FM Architecture <i className="fas fa-arrow-right"></i>
                </Link>
                <Link href="/portfolio" className="btn btn-outline">
                  See Sectors Managed
                </Link>
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <img
                src="/images/systemic-fm.jpg"
                alt="Systemic FM Technology"
                style={{ borderRadius: 'var(--radius)', boxShadow: '0 15px 40px rgba(0,0,0,0.4)', maxHeight: '320px', width: '100%', objectFit: 'cover' }}
              />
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
                <i className="fas fa-phone-volume"></i> Dedicated Service Delivery
              </span>
              <h2>LET'S KEEP YOUR FACILITY RUNNING</h2>
              <p>
                Connect with our technical advisory team to discuss custom workforce, construction, or operational agreements across Qatar.
              </p>
            </div>
            <div className="cta-actions">
              <Link href="/contact" className="btn btn-primary btn-lg">
                Request Consultation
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
