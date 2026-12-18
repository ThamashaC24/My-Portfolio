import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, CircuitBoard, Cpu, Github, Radio, Code2, Database, RotateCcw, Play, Pause, Thermometer, Waves, Flame, Droplets, Gauge, Power, Settings, BellRing, Activity } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const DEMOS = [
  {
    id: 'classroom',
    label: 'Classroom',
    title: 'Smart classroom',
    controller: 'Arduino Uno',
    firmware: 'C / C++',
    inputs: [
      { label: 'Ultrasonic', normal: '42 cm', triggered: '18 cm', icon: Waves },
      { label: 'Flame sensor', normal: 'Clear', triggered: 'Detected', icon: Flame },
    ],
    outputs: [
      { label: 'Relay power', normal: 'Active', triggered: 'Cut off', icon: Power },
      { label: 'Servo gate', normal: '90°', triggered: '180°', icon: Settings },
    ],
    normalMessage: 'Occupancy detected · Classroom devices active',
    triggeredMessage: 'Safety priority · Power cut off, gate opened',
    action: 'Simulate flame alert',
  },
  {
    id: 'agriculture',
    label: 'Irrigation',
    title: 'Smart irrigation',
    controller: 'ESP32',
    firmware: 'MQTT',
    inputs: [
      { label: 'Soil moisture', normal: '64%', triggered: '24%', icon: Droplets },
      { label: 'Temperature', normal: '29.4°C', triggered: '32.1°C', icon: Thermometer },
    ],
    outputs: [
      { label: 'Pump relay', normal: 'Standby', triggered: 'On', icon: Power },
      { label: 'Telemetry', normal: 'Stable', triggered: 'Dry soil', icon: Radio },
    ],
    normalMessage: 'Soil moisture within operating range',
    triggeredMessage: 'Moisture below threshold · Irrigation activated',
    action: 'Simulate dry soil',
  },
  {
    id: 'vehicle',
    label: 'Vehicle',
    title: 'Vehicle telemetry',
    controller: 'STM32',
    firmware: 'CAN bus',
    inputs: [
      { label: 'Engine speed', normal: '2150 rpm', triggered: '3600 rpm', icon: Gauge },
      { label: 'Coolant temp', normal: '88°C', triggered: '106°C', icon: Thermometer },
    ],
    outputs: [
      { label: 'Dashboard', normal: 'Normal', triggered: 'High temp', icon: Activity },
      { label: 'Safety alert', normal: 'Clear', triggered: 'Warning', icon: BellRing },
    ],
    normalMessage: 'Vehicle readings within operating range',
    triggeredMessage: 'Temperature threshold exceeded · Warning issued',
    action: 'Simulate overheating',
  },
];

const TOOLKIT = [
  { name: 'Arduino Uno', detail: 'Microcontrollers', icon: CircuitBoard },
  { name: 'ESP32', detail: 'Wireless nodes', icon: Cpu },
  { name: 'Embedded C/C++', detail: 'Firmware', icon: Code2 },
  { name: 'Proteus', detail: 'Simulation', icon: CircuitBoard },
  { name: 'AutoCAD', detail: 'Design', icon: Settings },
  { name: 'MQTT / HTTP', detail: 'Telemetry', icon: Radio },
  { name: 'CAN Bus', detail: 'Diagnostics', icon: Gauge },
  { name: 'SQL Server', detail: 'Data', icon: Database },
  { name: 'GitHub', detail: 'Version control', icon: Github },
];

const ROLE_LINES = [
  'Building embedded control systems.',
  'Connecting sensors and software.',
  'Exploring real-time IoT telemetry.',
];

function allowMotion() {
  return typeof window === 'undefined' || !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function useViewportActivity(ref) {
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(() => typeof document === 'undefined' || !document.hidden);

  useEffect(() => {
    const updateVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', updateVisibility);
    if (!('IntersectionObserver' in window) || !ref.current) {
      return () => document.removeEventListener('visibilitychange', updateVisibility);
    }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, [ref]);

  return inView && pageVisible;
}

function DiagramNode({ node, triggered }) {
  const Icon = node.icon;
  return (
    <div className="diagram-node">
      <div className="diagram-node-icon"><Icon size={23} strokeWidth={1.65} aria-hidden="true" /></div>
      <div className="diagram-node-text">
        <strong key={String(triggered)} className="reading-value">{triggered ? node.triggered : node.normal}</strong>
        <span>{node.label}</span>
      </div>
    </div>
  );
}

function SystemDemo({ selected, triggered, autoPlay, isRunning, onSelect, onTrigger, onAutoPlay }) {
  return (
    <div className={'system-demo' + (triggered ? ' is-triggered' : '') + (isRunning ? ' auto-playing' : '') + (!isRunning && autoPlay ? ' motion-suspended' : '')}>
      <div className="demo-header">
        <div>
          <p className="demo-kicker"><span className="small-status-dot" /> Interactive IoT architecture</p>
          <h2 key={selected.id} className="demo-title">{selected.title}</h2>
        </div>
        <button className="demo-play icon-button" type="button" onClick={onAutoPlay} aria-label={autoPlay ? 'Pause automatic system rotation' : 'Play automatic system rotation'} title={autoPlay ? 'Pause automatic rotation' : 'Play automatic rotation'}>
          {autoPlay ? <Pause size={18} /> : <Play size={17} />}
        </button>
      </div>
      <div className="diagram-field" key={selected.id}>
        <div className="circuit-backdrop" aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="diagram">
          <div className="diagram-column diagram-inputs">
            <p>Sensor input</p>
            {selected.inputs.map(node => <DiagramNode key={node.label} node={node} triggered={triggered} />)}
          </div>
          <div className="diagram-wire" aria-hidden="true"><span /></div>
          <div className="diagram-center">
            <p>Edge controller</p>
            <div className="controller">
              <div className="controller-pin-row" aria-hidden="true"><i /><i /><i /><i /><i /></div>
              <Cpu size={43} strokeWidth={1.24} aria-hidden="true" />
              <strong>{selected.controller}</strong>
              <span>{selected.firmware}</span>
              <div className="controller-pin-row" aria-hidden="true"><i /><i /><i /><i /><i /></div>
            </div>
          </div>
          <div className="diagram-wire outgoing" aria-hidden="true"><span /></div>
          <div className="diagram-column diagram-outputs">
            <p>Response</p>
            {selected.outputs.map(node => <DiagramNode key={node.label} node={node} triggered={triggered} />)}
          </div>
        </div>
      </div>
      <div className="demo-selector" aria-label="Choose a simulated system">
        {DEMOS.map((demo, index) => (
          <button type="button" key={demo.id} aria-pressed={selected.id === demo.id} onClick={() => onSelect(index)}>
            <span className="demo-option-dot" />{demo.label}
          </button>
        ))}
      </div>
      <div className="demo-readout" role="status" aria-live={autoPlay ? 'off' : 'polite'}>
        <span className="small-status-dot" />
        <p key={selected.id + String(triggered)} className="readout-message">{triggered ? selected.triggeredMessage : selected.normalMessage}</p>
      </div>
      <div className="demo-footer">
        <p>Illustrative sensor data</p>
        <button className="demo-action" type="button" onClick={onTrigger}>
          {triggered ? <RotateCcw size={15} /> : <Play size={15} />}
          {triggered ? 'Reset demo' : selected.action}
        </button>
      </div>
    </div>
  );
}

function TelemetrySample({ selected, triggered }) {
  return (
    <div className="telemetry-sample">
      <div className="telemetry-sample-header"><span><Activity size={13} /> Sample telemetry</span><span className="telemetry-sample-label">{selected.controller}</span></div>
      <div className="telemetry-sample-grid" key={selected.id + String(triggered)}>
        <div>
          <p>Sensor readings</p>
          {selected.inputs.map(node => <div key={node.label}><span>{node.label}</span><strong key={String(triggered)} className="reading-value">{triggered ? node.triggered : node.normal}</strong></div>)}
        </div>
        <div>
          <p>Control output</p>
          {selected.outputs.map(node => <div key={node.label}><span>{node.label}</span><strong key={String(triggered)} className="reading-value">{triggered ? node.triggered : node.normal}</strong></div>)}
        </div>
      </div>
    </div>
  );
}

function TechnologyTicker() {
  const [paused, setPaused] = useState(() => !allowMotion());
  const tickerRef = useRef(null);
  const tickerVisible = useViewportActivity(tickerRef);
  return (
    <div className="toolkit-strip" ref={tickerRef}>
      <div className="toolkit-shell">
        <div className="toolkit-viewport">
          <div className={'toolkit-track' + (paused || !tickerVisible ? ' is-paused' : '')}>
            {[0, 1].map(copy => (
              <div className="toolkit-inner" key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
                {TOOLKIT.map(tool => {
                  const Icon = tool.icon;
                  return (
                    <div className="toolkit-item" key={tool.name}>
                      <Icon size={21} strokeWidth={1.6} aria-hidden="true" />
                      <span><strong>{tool.name}</strong><small>{tool.detail}</small></span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        <button type="button" className="ticker-control icon-button" aria-label={paused ? 'Play technology ticker' : 'Pause technology ticker'} title={paused ? 'Play technology ticker' : 'Pause technology ticker'} onClick={() => setPaused(value => !value)}>
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [triggered, setTriggered] = useState(false);
  const [autoPlay, setAutoPlay] = useState(allowMotion);
  const selected = DEMOS[selectedIndex];
  const heroRef = useRef(null);
  const heroVisible = useViewportActivity(heroRef);
  const isRunning = autoPlay && heroVisible;

  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => {
      setSelectedIndex(index => (index + 1) % DEMOS.length);
      setTriggered(false);
    }, 6900);
    return () => clearInterval(timer);
  }, [isRunning]);

  function chooseDemo(index) {
    setAutoPlay(false);
    setSelectedIndex(index);
    setTriggered(false);
  }

  function triggerDemo() {
    setAutoPlay(false);
    setTriggered(value => !value);
  }

  function toggleAutoPlay() {
    setTriggered(false);
    setAutoPlay(value => !value);
  }

  return (
    <section className="hero-section" id="top" aria-labelledby="hero-title">
      <div className="hero page-width" ref={heroRef}>
        <div className="hero-copy">
          <p className="intro-line"><span /> IoT / Embedded systems / Automation</p>
          <h1 id="hero-title">{PROFILE.name.split(' ')[0]}<br />{PROFILE.name.split(' ').slice(1).join(' ')}</h1>
          <div className="hero-role-holder"><p className="hero-role" key={selected.id}>{ROLE_LINES[selectedIndex]}</p></div>
          <p className="hero-description">I’m a BICT (Hons) undergraduate at the University of Vavuniya, exploring how hardware, embedded software and connected applications work together to solve real-world problems.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore projects <ArrowRight size={18} /></a>
            <a className="button button-outline" href={PROFILE.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub <ArrowUpRight size={14} /></a>
            {PROFILE.cvUrl && <a className="text-link" href={PROFILE.cvUrl} target="_blank" rel="noreferrer">View CV <ArrowUpRight size={16} /></a>}
          </div>
          <p className="availability"><span className="availability-dot" /> Available for internships &amp; collaborations</p>
          <TelemetrySample selected={selected} triggered={triggered} />
        </div>
        <SystemDemo selected={selected} triggered={triggered} autoPlay={autoPlay} isRunning={isRunning} onSelect={chooseDemo} onTrigger={triggerDemo} onAutoPlay={toggleAutoPlay} />
      </div>
      <TechnologyTicker />
    </section>
  );
}


