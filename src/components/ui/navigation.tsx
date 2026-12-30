import { useRef, useState } from 'react';
import { ArrowUpRight, Menu, Pause, Play, X } from 'lucide-react';
import ThemeToggle from '../ThemeToggle';

const sections = ['Experience', 'Projects', 'About', 'Skills', 'Contact'];

export default function Navigation({ animated, onToggleRiver }: {
  animated: boolean;
  onToggleRiver: () => void;
}) {
  const Icon = animated ? Pause : Play;
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return <header className="site-header" onKeyDown={event => {
    if (open && event.key === 'Escape') {
      setOpen(false);
      toggle.current?.focus();
    }
  }} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }}>
    <div className="shell nav-bar">
      <a className="wordmark" href="#home" aria-label="Jaymeson Koh, home" onClick={() => setOpen(false)}>
        <img src="/favicon.svg" alt="" width="32" height="35" />
        <span>Jaymeson Koh</span>
      </a>
      <div className="nav-actions">
        <ThemeToggle />
        <button className="river-toggle" type="button" onClick={onToggleRiver}>
          <Icon aria-hidden="true" size={14} fill="currentColor" />
          <span>{animated ? 'Pause river' : 'Animate river'}</span>
        </button>
        <a className="inline resume-link" href="/Jaymeson_Koh_Resume.pdf" target="_blank" rel="noreferrer">
          Résumé <ArrowUpRight size={16} />
        </a>
        <button className="icon-button menu-toggle" ref={toggle} aria-expanded={open}
          aria-controls="navigation" aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav aria-label="Main" id="navigation" className={open ? 'nav-links active' : 'nav-links'}>
        {sections.map(name => <a key={name} href={'#' + name.toLowerCase()} onClick={() => setOpen(false)}>{name}</a>)}
      </nav>
    </div>
  </header>;
}
