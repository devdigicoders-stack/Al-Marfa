'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  return (
    <>
      {/* Brand Dual Accent Stripe */}
      <div className="brand-stripe">
        <div className="stripe-red"></div>
        <div className="stripe-green"></div>
      </div>

      <header className={`main-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <nav className="navbar">
            <Link href="/" className="logo" onClick={closeMenu}>
              <img
                src="/images/logo.png"
                alt="Al Marfa Property Development"
                onError={(e) => {
                  e.currentTarget.src = '/images/logo.svg';
                }}
              />
              <div className="logo-text-block">
                <span className="logo-main-text">AL MARFA</span>
                <span className="logo-sub-text">Property Development W.L.L.</span>
              </div>
            </Link>

            <button
              className={`menu-toggle ${menuOpen ? 'active' : ''}`}
              aria-label="Toggle navigation menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>

            <ul className="nav-menu" style={{ display: menuOpen ? 'flex' : undefined }}>
              <li>
                <Link
                  href="/"
                  className={pathname === '/' ? 'active' : ''}
                  onClick={closeMenu}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className={pathname === '/about' ? 'active' : ''}
                  onClick={closeMenu}
                >
                  About Us
                </Link>
              </li>
              <li className={`nav-dropdown ${dropdownOpen ? 'open' : ''}`}>
                <Link
                  href="/services"
                  className={pathname.startsWith('/services') ? 'active' : ''}
                  onClick={(e) => {
                    if (window.innerWidth <= 768) {
                      e.preventDefault();
                      setDropdownOpen(!dropdownOpen);
                    } else {
                      closeMenu();
                    }
                  }}
                >
                  Services <i className="fas fa-chevron-down"></i>
                </Link>
                <ul
                  className="dropdown-menu"
                  style={{ display: dropdownOpen ? 'block' : undefined }}
                >
                  <li>
                    <Link href="/services#workforce" onClick={closeMenu}>
                      01 Workforce Solutions
                    </Link>
                  </li>
                  <li>
                    <Link href="/services#construction" onClick={closeMenu}>
                      02 Construction Management
                    </Link>
                  </li>
                  <li>
                    <Link href="/services#technical" onClick={closeMenu}>
                      03 Technical Assistance (Oil & Gas)
                    </Link>
                  </li>
                  <li>
                    <Link href="/services#realestate" onClick={closeMenu}>
                      04 Real Estate Management
                    </Link>
                  </li>
                  <li>
                    <Link href="/systemic-fm" onClick={closeMenu}>
                      Systemic FM (BMS / IoT / CAFM)
                    </Link>
                  </li>
                </ul>
              </li>
              <li>
                <Link
                  href="/systemic-fm"
                  className={pathname === '/systemic-fm' ? 'active' : ''}
                  onClick={closeMenu}
                >
                  Systemic FM
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className={pathname === '/portfolio' ? 'active' : ''}
                  onClick={closeMenu}
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/management"
                  className={pathname === '/management' ? 'active' : ''}
                  onClick={closeMenu}
                >
                  Management & Culture
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className={pathname === '/contact' ? 'active' : ''}
                  onClick={closeMenu}
                >
                  Contact
                </Link>
              </li>
            </ul>

            <div className="header-action">
              <Link href="/contact" className="btn btn-primary btn-sm">
                Request Proposal
              </Link>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
