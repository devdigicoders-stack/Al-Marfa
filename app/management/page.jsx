import Link from 'next/link';

export const metadata = {
  title: 'Management & Culture | Al Marfa Property Development W.L.L. | Doha, Qatar',
  description:
    'Discover Al Marfa\'s leadership and team culture - blending European operational discipline with South Asian business resilience. A multicultural team with one standard of 5-star service.'
};

export default function ManagementPage() {
  return (
    <>
      {/* Page Hero Banner */}
      <section
        className="page-hero"
        style={{ backgroundImage: "url('/images/team-culture.jpg')" }}
      >
        <div className="container">
          <div className="page-hero-content">
            <div className="breadcrumb-nav">
              <Link href="/">Home</Link>
              <span className="separator">/</span>
              <span className="current">Management & Culture</span>
            </div>
            <h1>A MULTICULTURAL TEAM. ONE STANDARD OF SERVICE.</h1>
            <p>
              Bringing together European operational discipline and South Asian business resilience to set a new standard for everyday property experience in Qatar.
            </p>
          </div>
        </div>
      </section>

      {/* Management Synergy Section */}
      <section className="section">
        <div className="container">
          <div className="leadership-grid">
            <div className="leadership-content">
              <span className="section-badge">
                <i className="fas fa-users-crown"></i> Executive Leadership
              </span>
              <h2>
                European Operational Discipline <br />
                <span className="highlight">& South Asian Resilience</span>
              </h2>
              <div className="divider divider-left"></div>

              <p className="about-lead">
                Leaders with complementary strengths and a shared commitment to service excellence.
              </p>

              <p className="about-text">
                The management team of Al Marfa brings together European operational discipline and South Asian business resilience – leaders with complementary strengths and a shared commitment to service excellence.
              </p>

              <p className="about-text">
                Al Marfa’s leadership blends precision, structure, and efficiency with practicality, adaptability, and deep regional experience. This multicultural foundation enables the company to operate with a European mindset while staying fully aligned with Qatar’s dynamic business environment.
              </p>

              <div
                style={{
                  background: 'rgba(11, 37, 89, 0.04)',
                  borderLeft: '5px solid var(--accent)',
                  padding: '22px',
                  borderRadius: 'var(--radius-sm)',
                  margin: '25px 0'
                }}
              >
                <h4 style={{ color: 'var(--primary)', fontSize: '17px', marginBottom: '6px' }}>
                  Complementary Strengths
                </h4>
                <p style={{ fontSize: '14.5px', color: 'var(--text-light)', margin: 0 }}>
                  European engineering precision and ISO compliance structures merged with South Asian problem-solving resourcefulness, speed of mobilization, and hospitality warmth.
                </p>
              </div>

              <Link href="/contact" className="btn btn-primary">
                Connect With Leadership <i className="fas fa-arrow-right"></i>
              </Link>
            </div>

            <div className="leadership-image">
              <img src="/images/management-leader.jpg" alt="Al Marfa Senior Management" />
              <div
                style={{
                  position: 'absolute',
                  bottom: '25px',
                  left: '25px',
                  right: '25px',
                  background: 'rgba(7, 23, 57, 0.92)',
                  backdropFilter: 'blur(10px)',
                  color: 'var(--white)',
                  padding: '20px',
                  borderRadius: 'var(--radius-sm)',
                  borderLeft: '4px solid var(--accent)'
                }}
              >
                <h4 style={{ color: 'var(--white)', fontSize: '18px', marginBottom: '4px' }}>Executive Oversight</h4>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '13px', margin: 0 }}>
                  Hands-on leadership directly engaged in client operations and quality governance across Doha.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team & Culture: The Heart of Al Marfa */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <span className="section-badge badge-green">
              <i className="fas fa-people-carry"></i> International Workforce
            </span>
            <h2>
              TEAM & <span className="highlight">CULTURE</span>
            </h2>
            <div className="divider"></div>
            <p>
              Al Marfa is powered by an international workforce with valuable experience across Qatar's real estate and facility management sector.
            </p>
          </div>

          <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center', marginBottom: '50px' }}>
            <blockquote style={{ fontSize: '26px', fontWeight: 800, color: 'var(--primary)', lineHeight: 1.4, marginBottom: '20px' }}>
              "THEY KNOW THEIR JOB. THEY TAKE PRIDE IN DOING IT WELL."
            </blockquote>
            <p style={{ fontSize: '17px', color: 'var(--text-light)', lineHeight: 1.8 }}>
              Our team members come from diverse cultural backgrounds yet share one common trait: they know their job, and they take pride in doing it well. Our diversity is a strategic strength. Reflecting Qatar's multicultural environment, our team brings together experience, competence and a deep understanding of customer expectations.
            </p>
          </div>

          <div className="culture-features-grid">
            <div className="culture-card">
              <div className="culture-icon"><i className="fas fa-medal"></i></div>
              <h4>5-Star Training Curriculum</h4>
              <p>Every operative undergoes rigorous customer etiquette, technical safety, and cleanliness certification before deployment on any site.</p>
            </div>

            <div className="culture-card">
              <div className="culture-icon" style={{ background: 'rgba(193, 39, 45, 0.1)', color: 'var(--accent)' }}>
                <i className="fas fa-hands-helping"></i>
              </div>
              <h4>Dignity & Respect in Work</h4>
              <p>We treat our workforce with profound respect, ensuring ethical living conditions, competitive compensation, and clear career growth ladders.</p>
            </div>

            <div className="culture-card">
              <div className="culture-icon" style={{ background: 'rgba(11, 37, 89, 0.08)', color: 'var(--primary)' }}>
                <i className="fas fa-passport"></i>
              </div>
              <h4>Multilingual Capability</h4>
              <p>Fluent communication in English, Arabic, Hindi, Urdu, Nepali, and Tagalog ensuring smooth coordination across all property demographics.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Standards & Safety */}
      <section className="section">
        <div className="container">
          <div className="about-grid">
            <div className="about-image-wrap">
              <img src="/images/about-handshake.jpg" alt="Safety and Governance Culture" className="about-img-main" />
              <div className="about-experience-badge">
                <i className="fas fa-shield-virus badge-icon"></i>
                <div className="badge-text">
                  <h4>Zero Incident</h4>
                  <p>Safety-First Mindset</p>
                </div>
              </div>
            </div>

            <div className="about-content">
              <span className="section-badge">
                <i className="fas fa-check-circle"></i> Operational Governance
              </span>
              <h2>
                Doha's Most Dependable <span className="highlight">Facilities Partner</span>
              </h2>
              <div className="divider divider-left"></div>

              <p className="about-lead">Operating with integrity, transparency, and European rigor across all sites.</p>

              <p className="about-text">
                In Qatar's competitive business ecosystem, property owners cannot afford complacency. Al Marfa enforces rigorous daily checklists, cloud-synced audit logs, and unexpected quality inspections by senior management.
              </p>

              <div className="about-identity-list" style={{ margin: '25px 0' }}>
                <div className="identity-item">
                  <div className="id-icon"><i className="fas fa-vest"></i></div>
                  <div>
                    <h5>Full HSE Compliance</h5>
                    <p>Personal protective equipment (PPE) mandates and site hazard assessments.</p>
                  </div>
                </div>

                <div className="identity-item">
                  <div className="id-icon"><i className="fas fa-stopwatch"></i></div>
                  <div>
                    <h5>Rapid Incident Triage</h5>
                    <p>On-site emergency response within minutes for critical plumbing or electrical faults.</p>
                  </div>
                </div>

                <div className="identity-item">
                  <div className="id-icon"><i className="fas fa-file-contract"></i></div>
                  <div>
                    <h5>Transparent Reporting</h5>
                    <p>Monthly SLA metrics, energy utilization audits, and asset condition reports.</p>
                  </div>
                </div>

                <div className="identity-item">
                  <div className="id-icon"><i className="fas fa-id-card"></i></div>
                  <div>
                    <h5>Vetted & Badged</h5>
                    <p>100% background-checked, uniformed, and badged personnel on every property.</p>
                  </div>
                </div>
              </div>

              <Link href="/contact" className="btn btn-navy">
                Schedule a Meeting with Operations <i className="fas fa-arrow-right"></i>
              </Link>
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
                <i className="fas fa-handshake"></i> Professional Service Delivery
              </span>
              <h2>LET'S KEEP YOUR FACILITY RUNNING</h2>
              <p>
                Experience the leadership synergy of European operational discipline and South Asian resilience on your properties in Doha.
              </p>
            </div>
            <div className="cta-actions">
              <Link href="/contact" className="btn btn-primary btn-lg">
                Contact Our Leadership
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
