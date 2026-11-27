'use client';

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Col 1: About & Logo */}
          <div className="footer-col">
            <div className="footer-logo-block">
              <img
                src="/images/logo-white.svg"
                alt="Al Marfa Property Development"
                className="footer-logo"
                onError={(e) => {
                  e.currentTarget.src = '/images/logo-white.png';
                }}
              />
            </div>
            <p>
              Al Marfa Property Development W.L.L. is a Doha-based critical services company built on the premise that facilities should feel effortless. Combining European discipline with South Asian resilience.
            </p>
            <div className="footer-social-links">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" title="LinkedIn">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" title="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" title="Twitter / X">
                <i className="fab fa-x-twitter"></i>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" title="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link href="/"><i className="fas fa-angle-right"></i> Home</Link>
              </li>
              <li>
                <Link href="/about"><i className="fas fa-angle-right"></i> About Us</Link>
              </li>
              <li>
                <Link href="/services"><i className="fas fa-angle-right"></i> 4 Capabilities</Link>
              </li>
              <li>
                <Link href="/systemic-fm"><i className="fas fa-angle-right"></i> Systemic FM</Link>
              </li>
              <li>
                <Link href="/portfolio"><i className="fas fa-angle-right"></i> Projects & Portfolio</Link>
              </li>
              <li>
                <Link href="/management"><i className="fas fa-angle-right"></i> Management & Culture</Link>
              </li>
              <li>
                <Link href="/contact"><i className="fas fa-angle-right"></i> Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="footer-col">
            <h4>Our Services</h4>
            <ul className="footer-links">
              <li>
                <Link href="/services#workforce"><i className="fas fa-angle-right"></i> Workforce Solutions</Link>
              </li>
              <li>
                <Link href="/services#construction"><i className="fas fa-angle-right"></i> Construction Management</Link>
              </li>
              <li>
                <Link href="/services#technical"><i className="fas fa-angle-right"></i> Technical Assistance (O&G)</Link>
              </li>
              <li>
                <Link href="/services#realestate"><i className="fas fa-angle-right"></i> Real Estate Management</Link>
              </li>
              <li>
                <Link href="/systemic-fm"><i className="fas fa-angle-right"></i> BMS & CMS Integration</Link>
              </li>
              <li>
                <Link href="/systemic-fm"><i className="fas fa-angle-right"></i> CAFM / CMMS Solutions</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Information */}
          <div className="footer-col">
            <h4>Contact Us</h4>
            <ul className="footer-contact-list">
              <li>
                <i className="fas fa-map-marker-alt"></i>
                <div>
                  <strong>Al Marfa Property Development WLL</strong><br />
                  3rd floor, Building 15, Al Jazeera Street 342,<br />
                  Fereej bin Mahmoud 23, Doha, Qatar
                </div>
              </li>
              <li>
                <i className="fas fa-phone-alt"></i>
                <div>
                  <a href="tel:+97433089320">+974 33089320</a>
                </div>
              </li>
              <li>
                <i className="fas fa-envelope"></i>
                <div>
                  <a href="mailto:info@almarfa-qatar.com">info@almarfa-qatar.com</a>
                </div>
              </li>
              <li>
                <i className="fas fa-globe"></i>
                <div>
                  <a href="https://www.almarfa-qatar.com" target="_blank" rel="noopener noreferrer">www.almarfa-qatar.com</a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <div>
              © 2026 Al Marfa Property Development W.L.L. All rights reserved. Doha, State of Qatar.
            </div>
            <div className="footer-bottom-links">
              <Link href="/about">Privacy Policy</Link>
              <Link href="/services">Terms of Service</Link>
              <Link href="/contact">Support</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
