import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';

const email = 'tellmindblank@gmail.com';
const copied = 'Email address copied.';

export default function Contact() {
  const [message, setMessage] = useState('');
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage(copied);
    } catch {
      setMessage('Please select and copy the email address above.');
    }
  }

  return <section id="contact" className="shell section contact">
    <h2>Get in touch</h2>
    <p>I’m available for graduate Forward Deployed Engineer and Software Engineer roles in Singapore from May 2027. I’d love to hear what your team is building.</p>
    <p>Singapore citizen · No sponsorship required in Singapore</p>
    <div className="email">
      <a href={'mailto:' + email}>{email}</a>
      <button className="icon-button" onClick={copyEmail} aria-label="Copy email address">
        {message === copied ? <Check size={19} /> : <Copy size={19} />}
      </button>
    </div>
    <div className="meta" role="status">{message}</div>
    <div className="social">
      <a className="text-link" href="https://www.linkedin.com/in/jaymesonkoh/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16} /></a>
      <a className="text-link" href="https://github.com/blanklogic" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} /></a>
    </div>
    <img src="/shophouses.svg" width="272" height="146" alt="" />
  </section>;
}
