import React from 'react';

export default function TopBar() {
  return (
    <div className="top-bar">
      <div className="container">
        <div className="top-bar-inner">
          <div className="top-bar-left">
            <a href="tel:+97433089320">
              <i className="fas fa-phone-alt"></i> +974 33089320
            </a>
            <a href="mailto:info@almarfa-qatar.com">
              <i className="fas fa-envelope"></i> info@almarfa-qatar.com
            </a>
            <span>
              <i className="fas fa-map-marker-alt"></i> 3rd Fl, Bldg 15, St 342, Fereej bin Mahmoud 23, Doha
            </span>
          </div>
          <div className="top-bar-right">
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
      </div>
    </div>
  );
}
