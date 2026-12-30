import { Cable, Database, DatabaseZap, GitBranch, KeyRound, Monitor, Scissors } from 'lucide-react';

const marks = {
  JavaScript: 'javascript', TypeScript: 'typescript', Java: 'java', Python: 'python',
  C: 'c', 'C#': 'csharp', SQL: DatabaseZap, Bash: 'bash', HTML: 'html5', CSS: 'css3',
  React: 'react', 'Next.js': 'nextjs', 'React Native': 'reactnative', Expo: 'expo', JavaFX: Monitor,
  Gemini: 'gemini', Supabase: 'supabase', PostgreSQL: 'postgresql', Firebase: 'firebase', Firestore: Database,
  Docker: 'docker', 'AWS EC2': 'amazonwebservices', n8n: 'n8n', REST: Cable, OAuth: KeyRound, JUnit: 'junit',
  minimax: GitBranch, 'alpha-beta pruning': Scissors,
};

export type Technology = keyof typeof marks;

export default function TechnologyList({ items, tiles = false }: { items: readonly Technology[], tiles?: boolean }) {
  return <ul className={tiles ? 'skill-tiles' : 'stack'}>
    {items.map(name => {
      const Mark = marks[name];
      return <li key={name}>
        <span className="tech-mark" aria-hidden="true">
          {typeof Mark === 'string'
            ? <img src={'/tech/' + Mark + '.svg'} alt="" width="32" height="32" loading="lazy"
                onError={event => { event.currentTarget.hidden = true; }} />
            : <Mark size={tiles ? 28 : 17} />}
        </span>
        {name}
      </li>;
    })}
  </ul>;
}
