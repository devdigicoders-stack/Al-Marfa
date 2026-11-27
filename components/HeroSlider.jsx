'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const slides = [
  {
    badge: 'DOHA-BASED CRITICAL SERVICES',
    badgeIcon: 'fas fa-shield-alt',
    title: (
      <>
        YOUR BUILDING HAS AN ENGINE.<br />
        <span className="highlight">YOUR INDUSTRIAL SITE HAS A HEARTBEAT.</span><br />
        WE KEEP BOTH RUNNING.
      </>
    ),
    description:
      'Al Marfa delivers spaces that work — practical, well-maintained and ready for people and organisations to live, work and thrive across the State of Qatar.',
    primaryBtn: { text: 'Our 4 Capabilities', href: '/services', icon: 'fas fa-arrow-right' },
    secondaryBtn: { text: 'Connect With Us', href: '/contact' },
    bgImage: '/images/hero-doha.jpg'
  },
  {
    badge: 'SYSTEMIC FACILITIES MANAGEMENT',
    badgeIcon: 'fas fa-network-wired',
    title: (
      <>
        ONE SYSTEM. ONE VIEW.<br />
        <span className="highlight">TOTAL OPERATIONAL CONTROL.</span>
      </>
    ),
    description:
      'Integrating BMS, CMS, IoT, CAFM/CMMS, Fire & Alarm, and Security for real-time insight, faster response, fewer disruptions, and optimized costs.',
    primaryBtn: { text: 'Discover Systemic FM', href: '/systemic-fm', icon: 'fas fa-microchip' },
    secondaryBtn: { text: 'View Portfolio', href: '/portfolio' },
    bgImage: '/images/hero-bms.jpg'
  },
  {
    badge: 'TRUST THROUGH CONSISTENT DELIVERY',
    badgeIcon: 'fas fa-handshake',
    title: (
      <>
        WE DON\'T AIM TO BE THE BIGGEST.<br />
        <span className="highlight">WE AIM TO BE THE MOST RELIABLE.</span>
      </>
    ),
    description:
      'Blending European operational discipline with South Asian business resilience to provide 5-star standard facilities experiences across Doha.',
    primaryBtn: { text: 'Learn About Al Marfa', href: '/about', icon: 'fas fa-users' },
    secondaryBtn: { text: 'Get In Touch', href: '/contact' },
    bgImage: '/images/hero-industrial.jpg'
  }
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="hero" id="home">
      <div className="hero-slider">
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className={`slide ${idx === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url('${slide.bgImage}')` }}
          >
            <div className="container">
              <div className="hero-content">
                <span className="hero-badge">
                  <i className={slide.badgeIcon}></i> {slide.badge}
                </span>
                <h1>{slide.title}</h1>
                <p>{slide.description}</p>
                <div className="hero-btns">
                  <Link href={slide.primaryBtn.href} className="btn btn-primary">
                    {slide.primaryBtn.text}{' '}
                    {slide.primaryBtn.icon && <i className={slide.primaryBtn.icon}></i>}
                  </Link>
                  <Link href={slide.secondaryBtn.href} className="btn btn-outline">
                    {slide.secondaryBtn.text}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="hero-nav">
        <button className="hero-nav-btn prev" onClick={prevSlide} aria-label="Previous slide">
          <i className="fas fa-chevron-left"></i>
        </button>
        <button className="hero-nav-btn next" onClick={nextSlide} aria-label="Next slide">
          <i className="fas fa-chevron-right"></i>
        </button>
      </div>

      <div className="hero-dots">
        {slides.map((_, idx) => (
          <span
            key={idx}
            className={idx === currentSlide ? 'active' : ''}
            onClick={() => setCurrentSlide(idx)}
          ></span>
        ))}
      </div>
    </section>
  );
}
