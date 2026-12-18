import React from 'react';
import { GraduationCap, MapPin, CircuitBoard, Car, Sprout, SlidersHorizontal } from 'lucide-react';
import { PROFILE, INTEREST_PILLARS, PHILOSOPHY_PILLARS } from '../data/portfolioData';

const INTEREST_ICONS = [CircuitBoard, Car, Sprout, SlidersHorizontal];

export default function AboutSection() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="page-width split-section">
        <figure className="portrait">
          <div className="portrait-frame">
            <img src={import.meta.env.BASE_URL + 'images/thamasha-profile.jpg'} alt={PROFILE.name} width="768" height="1024" />
          </div>
          <figcaption>
            <div><strong>{PROFILE.name}</strong><span>IoT &amp; Embedded Systems</span></div>
            <span className="portrait-location"><MapPin size={16} /> Sri Lanka</span>
          </figcaption>
        </figure>
        <div className="about-copy">
          <p className="section-label">About me</p>
          <h2 id="about-title">From circuits to<br className="desktop-break" /> connected devices.</h2>
          <p>I'm a student and hardware enthusiast who enjoys working at the intersection of electronics and software. My interests include building sensor-driven systems, writing reliable firmware and creating interfaces that make hardware easier to understand and control.</p>
          <p>I learn by prototyping, testing and improving my designs. I’m currently exploring connected IoT solutions for automation, agriculture and vehicle telemetry.</p>
          <div className="education">
            <GraduationCap size={24} strokeWidth={1.5} />
            <div><h3>{PROFILE.degree} Undergraduate</h3><p>{PROFILE.university}</p></div>
          </div>
          <h3 className="minor-heading">Areas of interest</h3>
          <ul className="interest-list">
            {INTEREST_PILLARS.map((interest, index) => {
              const Icon = INTEREST_ICONS[index];
              return <li key={interest.id}><Icon size={18} strokeWidth={1.7} /> {interest.title}</li>;
            })}
          </ul>
          <details className="text-details">
            <summary>My engineering approach</summary>
            <div className="principles">
              {PHILOSOPHY_PILLARS.map(pillar => <div key={pillar.title}><h4>{pillar.title}</h4><p>{pillar.description}</p></div>)}
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}

