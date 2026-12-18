import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, ArrowRight, ChevronRight, X, Cpu, Waves, Power, Droplets, Radio, Gauge, Activity, Sprout } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'completed', label: 'Completed' },
  { id: 'prototype', label: 'Prototypes & concepts' },
];

const PROJECT_INTROS = {
  'smart-classroom': 'An Arduino-powered system that automates classroom devices based on occupancy and responds to fire hazards.',
  'agri-node': 'A field-sensor prototype for monitoring soil conditions and automatically controlling irrigation.',
  'auto-telemetry': 'A concept for monitoring vehicle diagnostics and issuing safety alerts through a connected dashboard.',
};

const PROJECT_DIAGRAMS = {
  'smart-classroom': [
    { icon: Waves, label: 'Sensors' },
    { icon: Cpu, label: 'Arduino Uno' },
    { icon: Power, label: 'Actuators' },
  ],
  'agri-node': [
    { icon: Droplets, label: 'Soil sensor' },
    { icon: Radio, label: 'ESP32' },
    { icon: Sprout, label: 'Irrigation' },
  ],
  'auto-telemetry': [
    { icon: Gauge, label: 'CAN bus' },
    { icon: Cpu, label: 'STM32' },
    { icon: Activity, label: 'Dashboard' },
  ],
};

function ProjectIllustration({ project }) {
  const nodes = PROJECT_DIAGRAMS[project.id] || [];
  return (
    <div className={'project-illustration ' + project.id} aria-label={project.title + ' architecture overview'}>
      <span className="illustration-label">SYSTEM OVERVIEW</span>
      <div className="illustration-flow">
        {nodes.map((node, index) => {
          const Icon = node.icon;
          return (
            <React.Fragment key={node.label}>
              {index > 0 && <ArrowRight className="illustration-arrow" size={16} aria-hidden="true" />}
              <div className="illustration-node"><span><Icon size={25} strokeWidth={1.45} aria-hidden="true" /></span><small>{node.label}</small></div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

function ProjectDialog({ project, onClose }) {
  const dialogRef = useRef(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog className="project-dialog" ref={dialogRef} onClose={onClose} onClick={event => {
      if (event.target === event.currentTarget) dialogRef.current.close();
    }} aria-labelledby="project-dialog-title">
      <div className="dialog-heading">
        <div><p className="section-label">{project.statusLabel}</p><h2 id="project-dialog-title">{project.title}</h2></div>
        <button className="icon-button" type="button" aria-label="Close project details" onClick={() => dialogRef.current.close()}><X size={22} /></button>
      </div>
      <div className="project-dialog-body">
        <p className="detail-role">{project.role}</p>
        <p>{project.summary}</p>
        <h4>System specifications</h4>
        <dl className="project-specifications">{project.metrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}</dl>
        <h4>How it works</h4>
        <ol className="architecture">
          {project.architectureFlow.map((stage, index) => (
            <li key={stage.stage}>
              <div><strong>{stage.stage}</strong><p>{stage.detail}</p></div>
              {index < project.architectureFlow.length - 1 && <ChevronRight className="architecture-arrow" size={18} aria-hidden="true" />}
            </li>
          ))}
        </ol>
        <h4>Engineering challenge</h4>
        <p>{project.challenge}</p>
        <ul className="inline-tags" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        {project.githubUrl && <a className="text-link" href={project.githubUrl} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={17} /></a>}
      </div>
    </dialog>
  );
}

export default function ProjectsSection() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const projects = filter === 'all' ? PROJECTS : PROJECTS.filter(project => project.category === filter);

  return (
    <section className="section page-width" id="projects" aria-labelledby="projects-title">
      <div className="section-heading projects-heading">
        <div>
          <p className="section-label">Portfolio</p>
          <h2 id="projects-title">Systems I've explored</h2>
        </div>
        <div className="filters" aria-label="Filter projects">
          {FILTERS.map(option => (
            <button key={option.id} type="button" aria-pressed={filter === option.id} onClick={() => setFilter(option.id)}>{option.label}</button>
          ))}
        </div>
      </div>
      <div className="project-list">
        {projects.map(project => (
          <article className="project" key={project.id}>
            <ProjectIllustration project={project} />
            <div className="project-card-content">
              <div className="project-meta">
                <span className={project.category === 'completed' ? 'project-status completed' : 'project-status'}><span />{project.statusLabel.split(' · ')[0]}</span>
                <p>{project.domain}</p>
              </div>
              <div className="project-description">
                <h3>{project.title}</h3>
                <p>{PROJECT_INTROS[project.id] || project.summary}</p>
                <ul className="inline-tags" aria-label="Key technologies">
                  {project.tags.slice(0, 3).map(tag => <li key={tag}>{tag}</li>)}
                </ul>
              </div>
              <button type="button" className="project-details-button" onClick={() => setSelected(project)}>Explore system <ArrowUpRight size={17} /></button>
            </div>
          </article>
        ))}
      </div>
      {selected && <ProjectDialog project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}

