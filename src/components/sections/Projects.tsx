import TechnologyList from '../TechnologyList';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    name: 'SQLancer benchmarking', year: 2025, category: 'Web', image: '/sqlancer.svg', tools: ['Next.js', 'TypeScript', 'React'] as const,
    description: 'I led a six-person frontend team building a dashboard to visualise SQLancer benchmarks. Every two weeks, I worked with the product owner to decide what to build next.',
  },
  {
    name: 'Ultimate Tic-Tac-Toe AI', year: 2025, category: 'AI', image: '/agent.svg', tools: ['Python', 'minimax', 'alpha-beta pruning'] as const,
    description: 'I cached board evaluations and used alpha-beta pruning to narrow the minimax search. The agent achieved a 100% win rate against 12 benchmark agents.',
  },
  {
    name: 'FinTrack', year: 2024, category: 'Mobile', image: '/fintrack.svg', tools: ['React Native', 'Firebase', 'Firestore'] as const,
    description: 'A teammate and I built a mobile app for tracking transactions in real time, reviewing spending dashboards and exchanging messages.',
  },
  {
    name: 'InternBuddy', year: 2024, category: 'Desktop', image: '/internbuddy.svg', tools: ['Java', 'JavaFX', 'JUnit'] as const,
    description: 'I led a five-person team building a desktop app to organise employer contacts and track internship applications.',
    url: 'https://github.com/AY2425S1-CS2103T-T09-1/tp',
  },
];

const filters = ['All work', 'Web', 'Mobile', 'Desktop', 'AI'];

export default function Projects() {
  const [filter, setFilter] = useState(filters[0]);
  const visible = projects.filter(project => filter === filters[0] || project.category === filter);

  return <section id="projects" className="shell section">
    <div className="section-head">
      <h2>Selected projects</h2>
      <span className="meta" aria-live="polite">{visible.length} {visible.length === 1 ? 'project' : 'projects'}</span>
    </div>
    <div className="filters" role="group" aria-label="Filter projects">
      {filters.map(item => <button key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
    </div>
    {visible.map(project => <article className="entry" key={project.name}>
      <div>
        <div className="project-name">
          <img alt="" width="96" height="64" loading="lazy" src={project.image} />
          <h3>{project.name}</h3>
        </div>
        <p className="meta">{project.year} · {project.category}</p>
        {project.url && <a className="text-link" href={project.url} target="_blank" rel="noreferrer">
          View source <ArrowUpRight size={16} />
        </a>}
      </div>
      <div>
        <p>{project.description}</p>
        <TechnologyList items={project.tools} />
      </div>
    </article>)}
  </section>;
}
