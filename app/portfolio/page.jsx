import Link from 'next/link';
import PortfolioGrid from '../../components/PortfolioGrid';

export const metadata = {
  title: 'Projects & Portfolio | Al Marfa Property Development W.L.L. | Doha, Qatar',
  description:
    "Al Marfa Property Development portfolio spans critical facility environments across Doha: Industrial & Petrochemical, Healthcare, Commercial, Mixed-Use, and Residential."
};

export default function PortfolioPage() {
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
              <span className="current">Projects & Portfolio</span>
            </div>
            <h1>CRITICAL FACILITY ENVIRONMENTS ACROSS DOHA</h1>
            <p>
              While individual client project names are protected under NDA confidentiality agreements, our growing operations portfolio encompasses Qatar's most vital economic and commercial assets.
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Intro & Key Statement */}
      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '860px', margin: '0 auto', textAlign: 'center', marginBottom: '50px' }}>
            <span className="section-badge">
              <i className="fas fa-building-circle-check"></i> Proven Track Record
            </span>
            <h2>Consistent Delivery, Clean Facilities, Responsive Support</h2>
            <div className="divider"></div>
            <p style={{ fontSize: '17px', color: 'var(--text-light)', lineHeight: 1.8, marginTop: '15px' }}>
              Al Marfa’s growing portfolio spans a range of critical facility environments across Doha. Our reputation is built on consistent delivery, clean and organized facilities, and responsive customer support that operates 24/7/365.
            </p>
          </div>

          {/* Interactive Filterable Portfolio Grid */}
          <PortfolioGrid />
        </div>
      </section>

      {/* Why Clients Choose Al Marfa for their Portfolio */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">
              <i className="fas fa-shield-check"></i> Client Assurance
            </span>
            <h2>
              WHY OWNERS TRUST <span className="highlight">AL MARFA</span>
            </h2>
            <div className="divider"></div>
            <p>The three operational pillars that set our portfolio management apart in Qatar.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
            <div className="service-card" style={{ textAlign: 'center', padding: '40px 30px' }}>
              <div className="service-icon" style={{ margin: '0 auto 20px' }}>
                <i className="fas fa-tasks"></i>
              </div>
              <h3>Consistent Delivery</h3>
              <p>
                We do not promise what we cannot deliver. Standard Operating Procedures (SOPs), digital checklists, and regular senior leadership site walks ensure standards never slip.
              </p>
            </div>

            <div className="service-card" style={{ textAlign: 'center', padding: '40px 30px' }}>
              <div className="service-icon" style={{ margin: '0 auto 20px', background: 'rgba(193, 39, 45, 0.08)', color: 'var(--accent)' }}>
                <i className="fas fa-broom"></i>
              </div>
              <h3>Clean & Organized</h3>
              <p>
                Clean spaces reflect an orderly mind and disciplined maintenance culture. Our plant rooms, reception areas, and tenant zones are kept immaculately organized.
              </p>
            </div>

            <div className="service-card" style={{ textAlign: 'center', padding: '40px 30px' }}>
              <div className="service-icon" style={{ margin: '0 auto 20px', background: 'rgba(94, 163, 56, 0.1)', color: 'var(--green)' }}>
                <i className="fas fa-headset"></i>
              </div>
              <h3>Responsive Support</h3>
              <p>
                A direct 24/7 hotline with human responsiveness. No endless automated phone trees — when you call Al Marfa, you connect directly with decision-makers who take immediate action.
              </p>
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
                <i className="fas fa-folder-open"></i> Portfolio Inquiries
              </span>
              <h2>ELEVATE YOUR PROPERTY'S OPERATIONAL STANDARD</h2>
              <p>
                Connect with Al Marfa Property Development to discuss custom facilities management or workforce deployment for your commercial, residential, or industrial asset in Doha.
              </p>
            </div>
            <div className="cta-actions">
              <Link href="/contact" className="btn btn-primary btn-lg">
                Request Portfolio Proposal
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
