import Link from 'next/link';
import SystemicHub from '../../components/SystemicHub';

export const metadata = {
  title: 'Systemic Facilities Management | Al Marfa Property Development W.L.L. | Doha, Qatar',
  description:
    'Al Marfa Systemic FM - One System. One View. Total Control. Integrating BMS, CMS, IoT, CAFM/CMMS, Fire & Alarm, and Security for optimal building performance in Qatar.'
};

export default function SystemicFMPage() {
  return (
    <>
      {/* Page Hero Banner */}
      <section
        className="page-hero"
        style={{ backgroundImage: "url('/images/hero-bms.jpg')" }}
      >
        <div className="container">
          <div className="page-hero-content">
            <div className="breadcrumb-nav">
              <Link href="/">Home</Link>
              <span className="separator">/</span>
              <span className="current">Systemic Facilities Management</span>
            </div>
            <h1>ONE SYSTEM. ONE VIEW. TOTAL CONTROL.</h1>
            <p>
              The Al Marfa Systemic FM platform combines physical engineering excellence with intelligent telemetry, giving building owners and operators 360-degree operational oversight across Doha.
            </p>
          </div>
        </div>
      </section>

      {/* Systemic FM Architecture Overview */}
      <section className="section systemic-fm-section">
        <div className="container">
          <div className="section-header text-white">
            <span className="section-badge badge-white">
              <i className="fas fa-microchip"></i> Integrated Architecture
            </span>
            <h2>
              AL MARFA <span className="highlight">SYSTEMIC FM</span>
            </h2>
            <div className="divider"></div>
            <p>
              Moving beyond fragmented vendor silos. We synchronize every building system into a single cohesive control environment.
            </p>
          </div>

          {/* Central Interactive Hub */}
          <SystemicHub />
        </div>
      </section>

      {/* The 4-Stage Operational Continuum */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">
              <i className="fas fa-arrows-spin"></i> Operational Lifecycle
            </span>
            <h2>
              THE OPERATIONAL <span className="highlight">CONTINUUM</span>
            </h2>
            <div className="divider"></div>
            <p>How data transforms into operational excellence through structured execution.</p>
          </div>

          <div className="workflow-ribbon">
            <div className="workflow-step" style={{ background: 'var(--white)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
              <div className="step-number" style={{ color: 'var(--accent)' }}>PHASE 01</div>
              <h5 style={{ color: 'var(--primary)', fontSize: '18px' }}>VISIBILITY</h5>
              <p style={{ color: 'var(--text-light)' }}>
                Immediate telemetry from all equipment. Eliminate blind spots with continuous sensor feeds and real-time dashboard analytics.
              </p>
            </div>

            <div className="workflow-step" style={{ background: 'var(--white)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
              <div className="step-number" style={{ color: 'var(--primary)' }}>PHASE 02</div>
              <h5 style={{ color: 'var(--primary)', fontSize: '18px' }}>COORDINATION</h5>
              <p style={{ color: 'var(--text-light)' }}>
                Automated dispatching of technicians with digital work orders, parts inventory tracking, and standardized SOP execution.
              </p>
            </div>

            <div className="workflow-step" style={{ background: 'var(--white)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
              <div className="step-number" style={{ color: 'var(--green)' }}>PHASE 03</div>
              <h5 style={{ color: 'var(--primary)', fontSize: '18px' }}>PREDICTION</h5>
              <p style={{ color: 'var(--text-light)' }}>
                Algorithms detect subtle thermal or vibration anomalies, triggering preventative fixes well before costly mechanical breakdowns.
              </p>
            </div>

            <div className="workflow-step" style={{ background: 'var(--white)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}>
              <div className="step-number" style={{ color: 'var(--accent)' }}>PHASE 04</div>
              <h5 style={{ color: 'var(--primary)', fontSize: '18px' }}>PERFORMANCE</h5>
              <p style={{ color: 'var(--text-light)' }}>
                Consistent 5-star occupant experience, lowered energy bills, prolonged capital asset lifespan, and minimized operational waste.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tangible Value Delivered */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">
              <i className="fas fa-trophy"></i> Measurable Outcomes
            </span>
            <h2>
              MEASURABLE BUSINESS <span className="highlight">IMPACT</span>
            </h2>
            <div className="divider"></div>
            <p>Systemic FM delivers concrete financial, operational, and reputational dividends to asset owners.</p>
          </div>

          <div className="benefits-grid">
            <div className="benefit-box">
              <i className="fas fa-eye" style={{ color: 'var(--primary)' }}></i>
              <h4>Real-Time Insight</h4>
              <p>Live visibility into equipment run-times, temperature zones, energy draw, and task completion across your entire portfolio.</p>
            </div>

            <div className="benefit-box">
              <i className="fas fa-tachometer-alt" style={{ color: 'var(--accent)' }}></i>
              <h4>Faster Response</h4>
              <p>Instant SMS/app alerts dispatched directly to qualified duty technicians, slashing mean time to resolution (MTTR) by up to 60%.</p>
            </div>

            <div className="benefit-box">
              <i className="fas fa-shield-alt" style={{ color: 'var(--green)' }}></i>
              <h4>Fewer Disruptions</h4>
              <p>Planned preventative and predictive maintenance replaces reactive fire-fighting, keeping tenants comfortable and satisfied.</p>
            </div>

            <div className="benefit-box">
              <i className="fas fa-coins" style={{ color: 'var(--primary)' }}></i>
              <h4>Optimised Costs</h4>
              <p>Reduced utility bills through chiller and lighting optimization, paired with extended lifespan for major HVAC and MEP machinery.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison: Traditional FM vs Al Marfa Systemic FM */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">
              <i className="fas fa-balance-scale"></i> Strategic Comparison
            </span>
            <h2>
              TRADITIONAL FM vs <span className="highlight">AL MARFA SYSTEMIC FM</span>
            </h2>
            <div className="divider"></div>
            <p>Why modern commercial and residential assets in Doha are switching to systemic operations.</p>
          </div>

          <div style={{ background: 'var(--white)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', overflowX: 'auto', border: '1px solid var(--border)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
              <thead>
                <tr style={{ background: 'var(--dark)', color: 'var(--white)' }}>
                  <th style={{ padding: '18px 25px', fontSize: '16px' }}>Operational Parameter</th>
                  <th style={{ padding: '18px 25px', fontSize: '16px', opacity: 0.85 }}>Traditional Reactive FM</th>
                  <th style={{ padding: '18px 25px', fontSize: '16px', background: 'var(--accent)' }}>Al Marfa Systemic FM</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '18px 25px', fontWeight: 700, color: 'var(--primary)' }}>Incident Detection</td>
                  <td style={{ padding: '18px 25px', color: 'var(--text-light)' }}>Occupant complains after a system has already failed.</td>
                  <td style={{ padding: '18px 25px', fontWeight: 600, color: 'var(--primary)', background: 'rgba(193, 39, 45, 0.04)' }}>
                    <i className="fas fa-check" style={{ color: 'var(--green)', marginRight: '8px' }}></i> Continuous telemetry flags anomalies before failure.
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '18px 25px', fontWeight: 700, color: 'var(--primary)' }}>Maintenance Approach</td>
                  <td style={{ padding: '18px 25px', color: 'var(--text-light)' }}>Emergency reactive repairs with expensive overtime parts.</td>
                  <td style={{ padding: '18px 25px', fontWeight: 600, color: 'var(--primary)', background: 'rgba(193, 39, 45, 0.04)' }}>
                    <i className="fas fa-check" style={{ color: 'var(--green)', marginRight: '8px' }}></i> Scheduled preventative + AI condition-based intervention.
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '18px 25px', fontWeight: 700, color: 'var(--primary)' }}>Work Order Dispatch</td>
                  <td style={{ padding: '18px 25px', color: 'var(--text-light)' }}>Paper logs or lost WhatsApp messages without accountability.</td>
                  <td style={{ padding: '18px 25px', fontWeight: 600, color: 'var(--primary)', background: 'rgba(193, 39, 45, 0.04)' }}>
                    <i className="fas fa-check" style={{ color: 'var(--green)', marginRight: '8px' }}></i> Automated CAFM ticketing with digital sign-offs & SLA tracking.
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '18px 25px', fontWeight: 700, color: 'var(--primary)' }}>Asset Life & Cost</td>
                  <td style={{ padding: '18px 25px', color: 'var(--text-light)' }}>Premature equipment replacement & unpredictable capital calls.</td>
                  <td style={{ padding: '18px 25px', fontWeight: 600, color: 'var(--primary)', background: 'rgba(193, 39, 45, 0.04)' }}>
                    <i className="fas fa-check" style={{ color: 'var(--green)', marginRight: '8px' }}></i> Maximized equipment longevity & predictable operating costs.
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: '18px 25px', fontWeight: 700, color: 'var(--primary)' }}>Customer Experience</td>
                  <td style={{ padding: '18px 25px', color: 'var(--text-light)' }}>Frustration from repetitive breakdowns and unresponsive staff.</td>
                  <td style={{ padding: '18px 25px', fontWeight: 600, color: 'var(--primary)', background: 'rgba(193, 39, 45, 0.04)' }}>
                    <i className="fas fa-check" style={{ color: 'var(--green)', marginRight: '8px' }}></i> Seamless, effortless 5-star standard across all touchpoints.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Call To Action Banner */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-inner">
            <div className="cta-text">
              <span className="section-badge badge-white" style={{ marginBottom: '12px' }}>
                <i className="fas fa-laptop-house"></i> Upgrade Your Facility Operations
              </span>
              <h2>DEPLOY SYSTEMIC FM ON YOUR ASSETS</h2>
              <p>
                Schedule an on-site facility audit with Al Marfa's engineering team in Doha. We'll identify optimization opportunities across BMS, HVAC, energy, and life safety.
              </p>
            </div>
            <div className="cta-actions">
              <Link href="/contact" className="btn btn-primary btn-lg">
                Book Facility Audit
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
