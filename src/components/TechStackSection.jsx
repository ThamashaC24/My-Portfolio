import React, { useState } from 'react';
import { CircuitBoard, Code2, Monitor, Database } from 'lucide-react';
import { TECH_ECOSYSTEM } from '../data/portfolioData';

const STACK_ICONS = [CircuitBoard, Code2, Monitor, Database];

export default function TechStackSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const group = TECH_ECOSYSTEM[activeIndex];

  return (
    <section className="section page-width" id="stack" aria-labelledby="skills-title">
      <div className="section-heading">
        <div>
          <p className="section-label">Technical toolkit</p>
          <h2 id="skills-title">Tools of the trade</h2>
        </div>
        <p className="section-description">Technologies I use in projects and the ones I'm currently exploring.</p>
      </div>
      <div className="stack-tabs" aria-label="Choose a technology category">
        {TECH_ECOSYSTEM.map((item, index) => {
          const Icon = STACK_ICONS[index];
          return <button key={item.id} type="button" aria-pressed={index === activeIndex} onClick={() => setActiveIndex(index)}><Icon size={19} strokeWidth={1.6} />{item.label}</button>;
        })}
      </div>
      <div className="stack-content" key={group.id}>
        <div className="stack-intro"><h3>{group.label}</h3><p>{group.summary}</p></div>
        <ul className="technology-grid">
          {group.tools.map(tool => (
            <li key={tool.name}>
              <span className={'technology-status' + (tool.status === 'exploring' ? ' exploring' : '')} title={tool.status === 'exploring' ? 'Currently learning' : 'Hands-on experience'} />
              <div className="technology-info"><div className="skill-name"><h4>{tool.name}</h4><span>{tool.level}%</span></div><p>{tool.note}</p>
                <div className="skill-meter" role="meter" aria-label={tool.name + ' self-assessed proficiency'} aria-valuemin={0} aria-valuemax={100} aria-valuenow={tool.level}><span style={{ '--skill-level': tool.level + '%' }} /></div></div>
            </li>
          ))}
        </ul>
      </div>
      <div className="stack-legend"><span>Self-assessed proficiency</span><span><i className="technology-status" /> Hands-on experience</span><span><i className="technology-status exploring" /> Currently learning</span></div>
    </section>
  );
}


