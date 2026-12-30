import TechnologyList from '../TechnologyList';

const groups = [
  { title: 'Languages', items: ['JavaScript', 'TypeScript', 'Java', 'Python', 'C', 'C#', 'SQL', 'Bash', 'HTML', 'CSS'] },
  { title: 'Web & mobile', items: ['React', 'Next.js', 'React Native', 'Expo', 'JavaFX'] },
  { title: 'AI & data', items: ['Gemini', 'Supabase', 'PostgreSQL', 'Firebase', 'Firestore'] },
  { title: 'Deployment & integration', items: ['Docker', 'AWS EC2', 'n8n', 'REST', 'OAuth', 'JUnit'] },
] as const;

export default function Skills() {
  return <section className="shell section" id="skills">
    <h2>Skills</h2>
    <div className="skill-groups">
      {groups.map(group => <div key={group.title}>
        <h3>{group.title}</h3>
        <TechnologyList items={group.items} tiles />
      </div>)}
    </div>
  </section>;
}
