import { ArrowDown, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import portrait from '../../assets/heroPortrait.jpg';

export default function Hero() {
  return <section id="home" className="shell hero" aria-labelledby="hero-title">
    <div className="hero-copy">
      <p className="eyebrow"><span className="status-dot" /> AI Software Engineer · NUS COMPUTER SCIENCE</p>
      <h1 id="hero-title">Jaymeson <span className="serif accent">Koh</span></h1>
      <p className="hero-intro">I’m a final-year Computer Science student at NUS. I worked with CME-Pro to develop internal agentic workflows and rebuilt Monark’s mobile app for 1,500+ users.</p>
      <p className="hero-search">I’m looking for graduate Forward Deployed Engineer and Software Engineer roles in Singapore from May 2027.</p>
      <div className="hero-actions"><a href="#experience" className="button button-primary">View experience <ArrowDown size={17} /></a><a href="#contact" className="text-link">Get in touch <ArrowUpRight size={17} /></a></div>
      <div className="hero-footnote"><span>From Singapore. Building with curiosity.</span><div className="social-links"><a href="https://github.com/blanklogic" target="_blank" rel="noreferrer" aria-label="Jaymeson on GitHub"><Github size={19} /></a><a href="https://www.linkedin.com/in/jaymesonkoh/" target="_blank" rel="noreferrer" aria-label="Jaymeson on LinkedIn"><Linkedin size={19} /></a></div></div>
    </div>
    <div className="hero-visual"><div className="portrait-frame"><img src={portrait} alt="Jaymeson on a tree-lined street in autumn" loading="eager" width="3024" height="4032" /></div><div className="availability-note"><span className="status-dot" /><div><strong>Available from May 2027</strong><span>Singapore · Graduate roles</span></div><ArrowUpRight size={22} /></div><span className="photo-index">01 / ALWAYS EXPLORING</span></div>
    <div className="hero-strip"><span className="strip-label">A FEW PLACES I’VE BUILT & LEARNED</span><a href="https://www.nus.edu.sg"><span className="organisation-logo organisation-logo-nus"><img src="/nus.png" alt="National University of Singapore" /></span></a><a href="https://www.leadwithmonark.com"><span className="organisation-logo organisation-logo-monark"><img src="/monark.png" alt="Monark" /></span></a><a href="https://www.cme-pro.com"><span className="organisation-logo organisation-logo-cme"><img src="/cme.png" alt="CME-Pro" /></span></a></div>
  </section>;
}
