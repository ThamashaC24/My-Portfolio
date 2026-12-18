import React, { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactAndFooter() {
  const [copyStatus, setCopyStatus] = useState('');
  const [draftOpened, setDraftOpened] = useState(false);
  const hasLinkedIn = PROFILE.linkedin && !PROFILE.linkedin.includes('your-linkedin-profile');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
  }

  function sendMessage(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = encodeURIComponent(fields.get('subject'));
    const body = encodeURIComponent('Name: ' + fields.get('name') + '\nEmail: ' + fields.get('email') + '\n\n' + fields.get('message'));
    window.location.href = 'mailto:' + PROFILE.email + '?subject=' + subject + '&body=' + body;
    setDraftOpened(true);
  }

  return (
    <>
      <section className="contact-section" id="contact" aria-labelledby="contact-title">
        <div className="page-width contact-inner">
          <div className="contact-main">
            <p className="section-label"><span className="availability-dot" /> Get in touch</p>
            <h2 id="contact-title">Let’s talk about<br />your next project.</h2>
            <p>I'm open to internship opportunities, IoT projects and collaborations. Feel free to reach out.</p>
            <div className="contact-actions">
              <a className="button button-primary" href={'mailto:' + PROFILE.email}>Email me <ArrowUpRight size={19} /></a>
              <a className="text-link" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={17} /></a>
              {hasLinkedIn && <a className="text-link" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={17} /></a>}
            </div>
          </div>
          <div className="contact-info">
            <p className="muted">Email address</p>
            <div className="email-row">
              <a href={'mailto:' + PROFILE.email}>{PROFILE.email}</a>
              <button type="button" className="icon-button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address">{copyStatus === 'copied' ? <Check size={17} /> : <Copy size={17} />}</button>
            </div>
            {copyStatus && <p className="form-feedback" role="status">{copyStatus === 'copied' ? 'Email address copied.' : 'You can select and copy the address above.'}</p>}
            <p className="muted location-label">Based in</p>
            <p>Vavuniya, Sri Lanka</p>
            <details className="text-details contact-form-details">
              <summary>Write a message</summary>
              <form onSubmit={sendMessage}>
                <label>Name<input name="name" autoComplete="name" required /></label>
                <label>Email<input name="email" type="email" autoComplete="email" required /></label>
                <label>Subject<input name="subject" required /></label>
                <label>Message<textarea name="message" rows="4" required /></label>
                <button type="submit" className="button button-primary">Open email draft <ArrowUpRight size={16} /></button>
                {draftOpened && <p className="form-feedback" role="status">Your message is ready to send in your email app.</p>}
              </form>
            </details>
          </div>
        </div>
      </section>
      <footer className="page-width site-footer">
        <p>© {new Date().getFullYear()} {PROFILE.name}</p>
        <a href="#top" className="text-link">Back to top <ArrowUp size={15} /></a>
      </footer>
    </>
  );
}

