'use client';

import React, { useState } from 'react';

const nodes = [
  {
    title: 'BMS',
    fullName: 'Building Management System',
    icon: 'fas fa-server',
    desc: 'Building Management System: Real-time automation of HVAC, energy, lighting & mechanical plants.'
  },
  {
    title: 'CMS',
    fullName: 'Condition Monitoring System',
    icon: 'fas fa-tasks',
    desc: 'Condition Monitoring System: Continuous diagnostic tracking to prevent equipment breakdowns.'
  },
  {
    title: 'IoT Sensors',
    fullName: 'Internet of Things',
    icon: 'fas fa-broadcast-tower',
    desc: 'Smart environmental sensors providing real-time telemetry, air quality & temperature telemetry.'
  },
  {
    title: 'CAFM / CMMS',
    fullName: 'Computer-Aided Facility Management',
    icon: 'fas fa-clipboard-list',
    desc: 'Computer-Aided Facility Management automating work orders, asset life cycles & vendor performance.'
  },
  {
    title: 'Fire & Alarm',
    fullName: 'Life Safety Networks',
    icon: 'fas fa-fire-extinguisher',
    desc: 'Integrated life safety networks, continuous inspection, emergency preparedness & compliance.'
  },
  {
    title: 'Security',
    fullName: 'Access & Surveillance',
    icon: 'fas fa-shield-alt',
    desc: 'Intelligent access control, surveillance operations, perimeter defense & visitor verification.'
  }
];

export default function SystemicHub() {
  const [activeTitle, setActiveTitle] = useState('Al Marfa');
  const [activeSub, setActiveSub] = useState('Systemic FM Hub');

  return (
    <div className="systemic-hub">
      <div className="hub-center">
        <i className="fas fa-microchip" style={{ fontSize: '32px', color: '#ff5258', marginBottom: '8px' }}></i>
        <div className="hub-title">{activeTitle}</div>
        <div className="hub-sub">{activeSub}</div>
      </div>

      <div className="hub-nodes-grid">
        {nodes.map((node, idx) => (
          <div
            key={idx}
            className="hub-node-card"
            onMouseEnter={() => {
              setActiveTitle(node.title);
              setActiveSub('CONNECTED & MONITORED');
            }}
            onMouseLeave={() => {
              setActiveTitle('Al Marfa');
              setActiveSub('Systemic FM Hub');
            }}
          >
            <div className="hub-node-icon">
              <i className={node.icon}></i>
            </div>
            <h4>{node.title}</h4>
            <p>{node.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
