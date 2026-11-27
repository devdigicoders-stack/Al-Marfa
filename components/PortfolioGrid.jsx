'use client';

import React, { useState } from 'react';

const projects = [
  {
    category: 'industrial',
    badge: 'Industrial & O&G',
    badgeClass: 'badge-industrial',
    title: 'Industrial & Petrochemical Plants',
    desc: 'Specialist operational assistance, critical equipment uptime management, safety protocol enforcement, and technical maintenance.',
    location: 'Industrial Area, Qatar',
    tag: 'Critical Uptime',
    img: '/images/sector-industrial.jpg'
  },
  {
    category: 'healthcare',
    badge: 'Healthcare',
    badgeClass: 'badge-healthcare',
    title: 'Healthcare & Clinical Environments',
    desc: 'Zero-tolerance hygiene controls, sterile air quality monitoring, backup power assurance, and disciplined environmental cleaning.',
    location: 'Doha Medical District',
    tag: '24/7 Monitored',
    img: '/images/sector-healthcare.jpg'
  },
  {
    category: 'commercial',
    badge: 'Commercial',
    badgeClass: 'badge-commercial',
    title: 'Prime Commercial Towers',
    desc: 'Front-of-house reception, multi-tenant maintenance, energy optimization, and complete facility operations for Grade-A towers.',
    location: 'West Bay & Marina, Doha',
    tag: '5-Star Service',
    img: '/images/sector-commercial.jpg'
  },
  {
    category: 'mixeduse',
    badge: 'Mixed-Use',
    badgeClass: 'badge-mixeduse',
    title: 'Urban Mixed-Use Properties',
    desc: 'Balancing retail pedestrian traffic, dining extract systems, office comfort, and logistics access within integrated developments.',
    location: 'Lusail & Central Doha',
    tag: 'Multi-Discipline',
    img: '/images/sector-mixeduse.jpg'
  },
  {
    category: 'residential',
    badge: 'Residential',
    badgeClass: 'badge-residential',
    title: 'Luxury Residential Communities',
    desc: 'Hands-on tenant relations, residential maintenance ticketing, groundskeeping, pool & amenities management, and security.',
    location: 'The Pearl & Doha West',
    tag: 'Premium Living',
    img: '/images/sector-residential.jpg'
  },
  {
    category: 'industrial',
    badge: 'Critical Facilities',
    badgeClass: 'badge-industrial',
    title: 'Critical Infrastructure Support',
    desc: 'Coordinated MEP sequencing, BMS automation, fire & life safety integration, and specialist engineering deployment.',
    location: 'Greater Doha, Qatar',
    tag: 'Technical Excellence',
    img: '/images/service-oilgas.jpg'
  }
];

export default function PortfolioGrid() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <>
      <div className="portfolio-tabs">
        <button
          className={`tab-btn ${activeFilter === 'all' ? 'active' : ''}`}
          onClick={() => setActiveFilter('all')}
        >
          All Sectors
        </button>
        <button
          className={`tab-btn ${activeFilter === 'industrial' ? 'active' : ''}`}
          onClick={() => setActiveFilter('industrial')}
        >
          Industrial & Petrochemical
        </button>
        <button
          className={`tab-btn ${activeFilter === 'healthcare' ? 'active' : ''}`}
          onClick={() => setActiveFilter('healthcare')}
        >
          Healthcare Facilities
        </button>
        <button
          className={`tab-btn ${activeFilter === 'commercial' ? 'active' : ''}`}
          onClick={() => setActiveFilter('commercial')}
        >
          Commercial Complexes
        </button>
        <button
          className={`tab-btn ${activeFilter === 'mixeduse' ? 'active' : ''}`}
          onClick={() => setActiveFilter('mixeduse')}
        >
          Mixed-Use
        </button>
        <button
          className={`tab-btn ${activeFilter === 'residential' ? 'active' : ''}`}
          onClick={() => setActiveFilter('residential')}
        >
          Residential
        </button>
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project, idx) => (
          <div key={idx} className="project-card">
            <div className="project-img-wrapper">
              <img src={project.img} alt={project.title} />
              <span className={`project-badge ${project.badgeClass}`}>{project.badge}</span>
            </div>
            <div className="project-body">
              <h4>{project.title}</h4>
              <p>{project.desc}</p>
              <div className="project-meta">
                <span>
                  <i className="fas fa-map-marker-alt"></i> {project.location}
                </span>
                <span>
                  <i className="fas fa-shield-alt"></i> {project.tag}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
