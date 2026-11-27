'use client';

import React from 'react';

export default function StatsBar() {
  return (
    <div className="container">
      <div className="hero-stats">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-number-wrapper">
              <span className="stat-number">4</span>
              <span className="stat-plus"></span>
            </div>
            <div className="stat-label">Core Capabilities</div>
          </div>
          <div className="stat-item">
            <div className="stat-number-wrapper">
              <span className="stat-number">100</span>
              <span className="stat-plus">%</span>
            </div>
            <div className="stat-label">Reliability & Commitment</div>
          </div>
          <div className="stat-item">
            <div className="stat-number-wrapper">
              <span className="stat-number">24</span>
              <span className="stat-plus">/7</span>
            </div>
            <div className="stat-label">Critical Response & Control</div>
          </div>
          <div className="stat-item">
            <div className="stat-number-wrapper">
              <span className="stat-number">5</span>
              <span className="stat-plus">+</span>
            </div>
            <div className="stat-label">Key Property Sectors</div>
          </div>
        </div>
      </div>
    </div>
  );
}
