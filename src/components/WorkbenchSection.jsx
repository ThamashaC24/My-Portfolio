import React, { useState, useEffect } from 'react';
import { ArrowDown, Pause, Play, RotateCcw } from 'lucide-react';
import { WORKBENCH_LOGS } from '../data/portfolioData';

export default function WorkbenchSection() {
  const [expanded, setExpanded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    if (!playing || !expanded) return;
    const timer = setInterval(() => {
      setVisibleCount(count => count >= WORKBENCH_LOGS.length ? 1 : count + 1);
    }, 1800);
    return () => clearInterval(timer);
  }, [playing, expanded]);

  return (
    <section className="page-width lab-section" id="workbench" aria-labelledby="lab-title">
      <div className="lab-inner">
        <div>
          <p className="section-label">Currently learning</p>
          <h2 id="lab-title">Exploring connected devices</h2>
          <p>I’m building on my Arduino experience by learning ESP32 and STM32, wireless sensor networks, MQTT and automotive telemetry.</p>
        </div>
        <button className="text-link lab-toggle" type="button" aria-expanded={expanded} aria-controls="lab-demo" onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Close simulation' : 'View a lab simulation'} <ArrowDown size={17} className={expanded ? 'rotated' : ''} />
        </button>
      </div>
      {expanded && (
        <div className="lab-demo" id="lab-demo">
          <div className="lab-demo-header">
            <strong>Simulated serial output</strong>
            <div className="lab-controls">
              <button type="button" className="icon-button" title={playing ? 'Pause simulation' : 'Play simulation'} aria-label={playing ? 'Pause simulation' : 'Play simulation'} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={18} /> : <Play size={18} />}</button>
              <button type="button" className="icon-button" title="Reset simulation" aria-label="Reset simulation" onClick={() => setVisibleCount(1)}><RotateCcw size={18} /></button>
            </div>
          </div>
          <pre>{WORKBENCH_LOGS.slice(0, visibleCount).join('\n')}</pre>
        </div>
      )}
    </section>
  );
}

