import { useLayoutEffect, useState } from 'react';
import River from '../components/River';
import Navigation from '../components/ui/navigation';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Skills from '../components/sections/Skills';
import Projects from '../components/sections/Projects';
import Experience from '../components/sections/Experience';
import Contact from '../components/sections/Contact';
import Footer from '../components/sections/Footer';

export default function Index() {
  const [motion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)'));
  const [animated, setAnimated] = useState(() => !motion.matches);

  useLayoutEffect(() => {
    const resetMotion = () => setAnimated(!motion.matches);
    motion.addEventListener('change', resetMotion);
    return () => motion.removeEventListener('change', resetMotion);
  }, [motion]);

  useLayoutEffect(() => {
    // The browser may resolve the initial fragment before React mounts its target.
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    }
  }, []);

  return <div className="portfolio">
    <River animated={animated} />
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation animated={animated} onToggleRiver={() => setAnimated(value => !value)} />
    <main id="main">
      <Hero />
      <Experience />
      <Projects />
      <About />
      <Skills />
      <Contact />
    </main>
    <Footer />
  </div>;
}
