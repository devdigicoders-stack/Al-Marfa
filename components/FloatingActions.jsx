'use client';

import React, { useState, useEffect } from 'react';

export default function FloatingActions() {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowTopBtn(true);
      } else {
        setShowTopBtn(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="floating-actions">
      <a
        href="https://wa.me/97433089320?text=Hello%20Al%20Marfa%20Team,%20I%20would%20like%20to%20inquire%20about%20your%20services."
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn floating-whatsapp"
        title="Chat on WhatsApp"
      >
        <i className="fab fa-whatsapp"></i>
      </a>
      <button
        onClick={scrollToTop}
        className={`floating-btn back-to-top ${showTopBtn ? 'active' : ''}`}
        title="Back to top"
      >
        <i className="fas fa-chevron-up"></i>
      </button>
    </div>
  );
}
