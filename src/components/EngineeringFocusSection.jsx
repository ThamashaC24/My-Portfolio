import React, { useState } from 'react';
import { Cpu, Radio, Monitor, ArrowRight, CheckCircle2 } from 'lucide-react';
import { FOCUS_TABS } from '../data/portfolioData';

const FOCUS_ICONS = [Cpu, Radio, Monitor];

export default function EngineeringFocusSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = FOCUS_TABS[activeIndex];

  return (
    <section className="section focus-section" id="focus" aria-labelledby="focus-title">
      <div className="page-width">
        <div className="section-heading">
          <div>
            <p className="section-label">Engineering focus</p>
            <h2 id="focus-title">How I build systems</h2>
          </div>
          <p className="section-description">My approach covers hardware, connected devices and the interfaces that make them useful.</p>
        </div>
        <div className="focus-layout">
          <div className="focus-options" aria-label="Explore engineering focus areas">
            {FOCUS_TABS.map((focus, index) => {
              const Icon = FOCUS_ICONS[index];
              return (
                <button key={focus.id} type="button" aria-pressed={index === activeIndex} onClick={() => setActiveIndex(index)}>
                  <Icon size={22} strokeWidth={1.6} /><span>{focus.title}</span><ArrowRight size={17} />
                </button>
              );
            })}
          </div>
          <div className="focus-content" key={active.id}>
            <h3>{active.title}</h3>
            <p>{active.domainFocus}</p>
            <ol className="focus-flow">
              {active.lifecycle.map((stage, index) => (
                <li key={stage.name}>
                  <small>{String(index + 1).padStart(2, '0')}</small>
                  <h4>{stage.name}</h4>
                  <p>{stage.detail}</p>
                </li>
              ))}
            </ol>
            <ul className="focus-capabilities">
              {active.capabilities.map(capability => <li key={capability}><CheckCircle2 size={17} strokeWidth={1.6} />{capability}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}


