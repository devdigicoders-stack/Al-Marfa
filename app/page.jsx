import Link from 'next/link';
import HeroSlider from '../components/HeroSlider';
import StatsBar from '../components/StatsBar';
import SystemicHub from '../components/SystemicHub';
import PortfolioGrid from '../components/PortfolioGrid';

export default function HomePage() {
  return (
    <>
      {/* Hero Carousel */}
      <HeroSlider />

      {/* Key Stats Bar */}
      <StatsBar />

      {/* Introduction Section */}
      <section className="section about" id="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-image-wrap">
              <img
                src="/images/about-facility.jpg"
                alt="Al Marfa Facilities Management"
                className="about-img-main"
              />
              <div className="about-experience-badge">
                <i className="fas fa-building badge-icon"></i>
                <div className="badge-text">
                  <h4>Doha, Qatar</h4>
                  <p>Service with System</p>
                </div>
              </div>
            </div>

            <div className="about-content">
              <span className="section-badge">
                <i className="fas fa-star"></i> Introduction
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

              <blockquote style={{ borderLeft: '4px solid var(--accent)', paddingLeft: '18px', margin: '20px 0', fontWeight: 700, color: 'var(--primary)' }}>
                "WE DON’T CHASE TRENDS; WE BUILD TRUST THROUGH CONSISTENT DELIVERY."
              </blockquote>

              <div className="about-identity-list">
                <div className="identity-item">
                  <div className="id-icon"><i className="fas fa-concierge-bell"></i></div>
                  <div>
                    <h5>Service-First Culture</h5>
                    <p>Every interaction matters from reception to technical maintenance.</p>
                  </div>
                </div>
                <div className="identity-item">
                  <div className="id-icon"><i className="fas fa-clipboard-check"></i></div>
                  <div>
                    <h5>Operational Discipline</h5>
                    <p>Clean spaces, organized processes & well-maintained assets.</p>
                  </div>
                </div>
                <div className="identity-item">
                  <div className="id-icon"><i className="fas fa-user-check"></i></div>
                  <div>
                    <h5>Customer-Focused</h5>
                    <p>We listen, adapt, and act quickly to ensure comfort and continuity.</p>
                  </div>
                </div>
                <div className="identity-item">
                  <div className="id-icon"><i className="fas fa-cogs"></i></div>
                  <div>
                    <h5>Practical Innovation</h5>
                    <p>Modern technology adopted only when it genuinely improves efficiency.</p>
                  </div>
                </div>
              </div>

              <Link href="/about" className="btn btn-navy">
                Discover Our Identity & Story <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Scope of Services (Four Capabilities. One Partner.) */}
      <section className="section bg-light" id="services">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">
              <i className="fas fa-cubes"></i> Our Scope of Services
            </span>
            <h2>FOUR CAPABILITIES. <span className="highlight">ONE PARTNER.</span></h2>
            <div className="divider"></div>
            <p>
              Comprehensive, disciplined critical service delivery designed to keep your properties, industrial sites, and infrastructure operating at peak performance.
            </p>
          </div>

          <div className="services-grid">
            <div className="service-card">
              <span className="service-number">01</span>
              <div className="service-icon"><i className="fas fa-users-cog"></i></div>
              <h3>Workforce Solutions</h3>
              <p>
                Skilled & unskilled workforce deployment for building operations, industrial facilities, and demanding commercial environments across Qatar.
              </p>
              <Link href="/services#workforce" className="service-link">
                Learn More <i className="fas fa-chevron-right"></i>
              </Link>
            </div>

            <div className="service-card">
              <span className="service-number">02</span>
              <div className="service-icon"><i className="fas fa-hard-hat"></i></div>
              <h3>Construction Management</h3>
              <p>
                Coordinated delivery, rigorous sequencing, refurbishment execution, and stringent quality control for building upgrades and architectural fit-outs.
              </p>
              <Link href="/services#construction" className="service-link">
                Learn More <i className="fas fa-chevron-right"></i>
              </Link>
            </div>

            <div className="service-card">
              <span className="service-number">03</span>
              <div className="service-icon"><i className="fas fa-oil-well"></i></div>
              <h3>Technical Assistance</h3>
              <p>
                Specialist engineering and operational support tailored for Oil & Gas, petrochemical plants, and mission-critical high-uptime industries.
              </p>
              <Link href="/services#technical" className="service-link">
                Learn More <i className="fas fa-chevron-right"></i>
              </Link>
            </div>

            <div className="service-card">
              <span className="service-number">04</span>
              <div className="service-icon"><i className="fas fa-city"></i></div>
              <h3>Real Estate Management</h3>
              <p>
                Asset-focused property management balancing operational smoothness, tenant satisfaction, cost predictability, and long-term asset value.
              </p>
              <Link href="/services#realestate" className="service-link">
                Learn More <i className="fas fa-chevron-right"></i>
              </Link>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <Link href="/services" className="btn btn-primary">
              Explore All Service Specifications <i className="fas fa-th-list"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* Systemic FM Highlight Section */}
      <section className="section systemic-fm-section" id="systemic-fm">
        <div className="container">
          <div className="section-header text-white">
            <span className="section-badge badge-white">
              <i className="fas fa-laptop-code"></i> Systemic Facilities Management
            </span>
            <h2>ONE SYSTEM. ONE VIEW. <span className="highlight">TOTAL CONTROL.</span></h2>
            <div className="divider"></div>
            <p>
              The Al Marfa Systemic FM framework integrates every facet of physical and digital building infrastructure into a single cohesive control mechanism.
            </p>
          </div>

          {/* Central Interactive Hub */}
          <SystemicHub />

          {/* Workflow Ribbon */}
          <div className="workflow-ribbon">
            <div className="workflow-step">
              <div className="step-number">PHASE 01</div>
              <h5>VISIBILITY</h5>
              <p>Total real-time transparency across all facility assets and operational streams.</p>
            </div>
            <div className="workflow-step">
              <div className="step-number">PHASE 02</div>
              <h5>COORDINATION</h5>
              <p>Synchronized mobilization of technical teams, contractors, and tenant workflows.</p>
            </div>
            <div className="workflow-step">
              <div className="step-number">PHASE 03</div>
              <h5>PREDICTION</h5>
              <p>Data-driven forecasting and condition monitoring preventing costly failures.</p>
            </div>
            <div className="workflow-step">
              <div className="step-number">PHASE 04</div>
              <h5>PERFORMANCE</h5>
              <p>Optimized energy efficiency, extended asset longevity, and consistent 5-star service.</p>
            </div>
          </div>

          {/* Value Benefits */}
          <div className="benefits-grid">
            <div className="benefit-box">
              <i className="fas fa-chart-line"></i>
              <h4>Real-time Insight</h4>
              <p>Instant operational analytics and asset status at your fingertips.</p>
            </div>
            <div className="benefit-box">
              <i className="fas fa-bolt"></i>
              <h4>Faster Response</h4>
              <p>Rapid deployment reducing downtime and resolving issues proactively.</p>
            </div>
            <div className="benefit-box">
              <i className="fas fa-shield-virus"></i>
              <h4>Fewer Disruptions</h4>
              <p>Uninterrupted business continuity for commercial and industrial occupants.</p>
            </div>
            <div className="benefit-box">
              <i className="fas fa-coins"></i>
              <h4>Optimised Costs</h4>
              <p>Reduced operational waste and maximized long-term equipment lifespan.</p>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '45px' }}>
            <Link href="/systemic-fm" className="btn btn-primary btn-lg">
              Deep Dive into Systemic FM Architecture <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* What We Stand For Section */}
      <section className="section" id="values">
        <div className="container">
          <div className="section-header">
            <span className="section-badge"><i className="fas fa-award"></i> Core Values</span>
            <h2>WHAT WE <span className="highlight">STAND FOR</span></h2>
            <div className="divider"></div>
            <p>Facilities don’t need to be complicated. We keep things clear, structured, and predictable.</p>
          </div>

          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon"><i className="fas fa-layer-group"></i></div>
              <h3>Consistency Over Complexity</h3>
              <p>Facilities don’t need to be complicated. We keep things clear, structured, and predictable, removing operational friction through proven processes.</p>
            </div>

            <div className="value-card">
              <div className="value-icon"><i className="fas fa-sparkles"></i></div>
              <h3>Quality in the Everyday</h3>
              <p>Clean offices, well-maintained facilities, organized reception, and smooth visitor experiences that elevate the daily standard of living and working.</p>
            </div>

            <div className="value-card">
              <div className="value-icon"><i className="fas fa-user-friends"></i></div>
              <h3>People at the Center</h3>
              <p>Our team is trained to deliver 5-star services across all touchpoints, treating tenants, guests, and owners with genuine hospitality and respect.</p>
            </div>

            <div className="value-card">
              <div className="value-icon"><i className="fas fa-balance-scale"></i></div>
              <h3>Accountability</h3>
              <p>We take ownership of every detail, from pantry service to complex heavy building operations. When we commit, we follow through without excuses.</p>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '45px', padding: '25px', background: 'var(--bg-light)', borderRadius: 'var(--radius)', borderLeft: '5px solid var(--accent)' }}>
            <h4 style={{ fontSize: '22px', color: 'var(--primary)', fontWeight: 800, letterSpacing: '0.5px' }}>
              Al Marfa – Service with System
            </h4>
          </div>
        </div>
      </section>

      {/* Projects & Portfolio Preview */}
      <section className="section bg-light" id="portfolio">
        <div className="container">
          <div className="section-header">
            <span className="section-badge"><i className="fas fa-briefcase"></i> Critical Facility Environments</span>
            <h2>PROJECTS & <span className="highlight">PORTFOLIO</span></h2>
            <div className="divider"></div>
            <p>Al Marfa’s growing portfolio spans a range of critical facility environments across Doha, Qatar, built on consistent delivery and responsive support.</p>
          </div>

          <PortfolioGrid />

          <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <Link href="/portfolio" className="btn btn-navy">
              View Full Portfolio & Case Details <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* Leadership & Multicultural Team Culture */}
      <section className="section" id="management">
        <div className="container">
          <div className="leadership-grid">
            <div className="leadership-content">
              <span className="section-badge"><i className="fas fa-globe"></i> Management & Culture</span>
              <h2>European Operational Discipline <br /><span className="highlight">& South Asian Resilience</span></h2>
              <div className="divider divider-left"></div>

              <p className="about-lead">A unique leadership synergy tailored specifically for Qatar’s dynamic business environment.</p>

              <p className="about-text">
                The management team of Al Marfa brings together European operational discipline and South Asian business resilience – leaders with complementary strengths and a shared commitment to service excellence.
              </p>

              <p className="about-text">
                Al Marfa’s leadership blends precision, structure, and efficiency with practicality, adaptability, and deep regional experience. This multicultural foundation enables the company to operate with a European mindset while staying fully aligned with Qatar's fast-paced commercial and regulatory environment.
              </p>

              <div style={{ marginTop: '25px', padding: '20px', background: 'rgba(11, 37, 89, 0.04)', borderRadius: 'var(--radius-sm)', borderLeft: '4px solid var(--green)' }}>
                <h5 style={{ color: 'var(--primary)', fontSize: '16px', marginBottom: '5px' }}>
                  <i className="fas fa-check-circle" style={{ color: 'var(--green)' }}></i> A Multicultural Team. One Standard of Service.
                </h5>
                <p style={{ fontSize: '14px', color: 'var(--text-light)', margin: 0 }}>
                  "They know their job. They take pride in doing it well." International experience across Qatar's facility management and real estate sectors.
                </p>
              </div>

              <div style={{ marginTop: '30px' }}>
                <Link href="/management" className="btn btn-primary">
                  Read Leadership Insights <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>

            <div className="leadership-image">
              <img src="/images/team-culture.jpg" alt="Al Marfa Multicultural Professional Team" />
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
                <i className="fas fa-handshake"></i> Let's Keep Your Facility Running
              </span>
              <h2>READY FOR FACILITIES THAT FEEL EFFORTLESS?</h2>
              <p>
                Connect with our Doha-based facility specialists today. Whether you require systemic facilities management, skilled workforce deployment, construction sequencing, or technical assistance, Al Marfa is your dependable partner.
              </p>
            </div>
            <div className="cta-actions">
              <Link href="/contact" className="btn btn-primary btn-lg">
                Request a Consultation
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
