import React, { useState, useRef, useEffect } from 'react';
import { Terminal, X, ArrowUpRight } from 'lucide-react';
import { PROFILE, INTEREST_PILLARS, PROJECTS, TECH_ECOSYSTEM } from '../data/portfolioData';

const INITIAL_HISTORY = [{ type: 'system', text: 'Thamasha / IoT console\nType help to explore this portfolio. Every command runs locally.' }];

export default function DeviceConsole({ isOpen, onToggle, theme, toggleTheme }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState(INITIAL_HISTORY);
  const outputRef = useRef(null);
  const inputRef = useRef(null);
  const launcherRef = useRef(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      wasOpen.current = true;
    } else if (wasOpen.current) {
      launcherRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const output = outputRef.current;
    if (output) output.scrollTop = output.scrollHeight;
  }, [history, isOpen]);

  useEffect(() => {
    const handleKey = event => {
      const tag = event.target?.tagName?.toLowerCase();
      if (event.key === 'Escape' && isOpen) {
        event.preventDefault();
        onToggle();
      } else if (event.key === '`' && !['input', 'textarea'].includes(tag) && !event.target?.isContentEditable) {
        event.preventDefault();
        onToggle();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onToggle]);

  function runCommand(rawCommand) {
    const command = rawCommand.trim().toLowerCase();
    if (!command) return;
    if (command === 'clear') {
      setHistory([]);
      return;
    }

    let response;
    switch (command) {
      case 'help':
        response = 'whoami     My profile\nfocus      Areas of interest\nprojects   Selected IoT systems\nskills     Technical toolkit\ntelemetry  Sample sensor output\ntheme      Switch appearance\ncontact    Get in touch\nclear      Clear console';
        break;
      case 'whoami':
      case 'about':
        response = PROFILE.name + '\n' + PROFILE.degree + ' · ' + PROFILE.university + '\n' + PROFILE.roleHeadline;
        break;
      case 'focus':
        response = INTEREST_PILLARS.map(item => '• ' + item.title).join('\n');
        break;
      case 'projects':
        response = PROJECTS.map(item => '• ' + item.title + ' — ' + item.statusLabel).join('\n');
        break;
      case 'skills':
        response = TECH_ECOSYSTEM.map(group => group.label + ':\n' + group.tools.map(tool => tool.name).join(', ')).join('\n\n');
        break;
      case 'telemetry':
        response = '[SIMULATED SAMPLE]\nUltrasonic: 42 cm\nFlame sensor: CLEAR\nArduino Uno → Relay: ACTIVE\nServo: 90°';
        break;
      case 'theme':
        toggleTheme();
        response = 'Switched to ' + (theme === 'light' ? 'dark' : 'light') + ' mode.';
        break;
      case 'contact':
        response = PROFILE.email + '\n' + PROFILE.location;
        break;
      default:
        response = 'Unknown command. Type help to see the available commands.';
    }
    setHistory(previous => [...previous, { type: 'cmd', text: rawCommand }, { type: 'out', text: response }]);
  }

  function submit(event) {
    event.preventDefault();
    runCommand(input);
    setInput('');
  }

  return (
    <>
      {!isOpen && (
        <button ref={launcherRef} type="button" className="console-launcher" onClick={onToggle} aria-label="Open IoT console" aria-expanded="false">
          <Terminal size={17} strokeWidth={1.7} /><span>IoT console</span><kbd>`</kbd>
        </button>
      )}
      {isOpen && (
        <section className="console-window" role="dialog" aria-label="IoT portfolio console">
          <div className="console-header">
            <span className="console-dot" /><strong>thamasha / console</strong>
            <button type="button" aria-label="Close console" onClick={onToggle}><X size={18} /></button>
          </div>
          <div className="console-output" role="log" aria-live="polite" ref={outputRef}>
            {history.map((entry, index) => (
              <div key={index} className={'console-line ' + entry.type}>{entry.type === 'cmd' && <span className="console-prompt">❯ </span>}{entry.text}</div>
            ))}
          </div>
          <form className="console-form" onSubmit={submit}>
            <span aria-hidden="true">❯</span>
            <input ref={inputRef} type="text" aria-label="Console command" value={input} onChange={event => setInput(event.target.value)} autoComplete="off" spellCheck="false" placeholder="help" />
            <button type="submit" aria-label="Run command"><ArrowUpRight size={15} /></button>
          </form>
        </section>
      )}
    </>
  );
}

