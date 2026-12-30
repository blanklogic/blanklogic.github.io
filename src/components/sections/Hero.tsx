import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';

export default function Hero() {
  return <section id="home" className="hero shell" aria-labelledby="name">
    <div className="label location"><MapPin size={16} aria-hidden="true" /> Singapore</div>
    <h1 id="name">Jaymeson Koh<span>.</span></h1>
    <p>I’m a final-year Computer Science student at NUS. I build software with the people who use it, from a support agent at CME-Pro to a mobile app for 1,500+ Monark users.</p>
    <p>I’m looking for graduate <strong>Forward Deployed Engineer</strong> and <strong>Software Engineer</strong> roles in Singapore from <strong>May 2027</strong>.</p>
    <div className="actions">
      <a className="button" href="#experience">View experience <ArrowDown size={17} /></a>
      <a className="text-link" href="#contact">Get in touch <ArrowUpRight size={17} /></a>
    </div>
    <img className="stamp" alt="" width="238" height="204" src="/singapore.svg" />
  </section>;
}
