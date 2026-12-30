const groups = [
  { number: '01', title: 'Mobile & web', text: 'Monark’s mobile app and the SQLancer dashboard.', skills: ['React Native', 'Expo', 'JavaScript', 'React', 'Next.js', 'TypeScript'] },
  { number: '02', title: 'APIs & data', text: 'Sign-in at Monark and real-time transactions in FinTrack.', skills: ['REST APIs', 'OAuth', 'Firebase', 'Firestore', 'SQL'] },
  { number: '03', title: 'AI & deployment', text: 'Retrieval and automated support at CME-Pro.', skills: ['Gemini', 'Supabase', 'PostgreSQL', 'n8n', 'Docker', 'AWS EC2'] },
];
export default function Skills() {
  return <section id="skills" className="shell skills-section" aria-labelledby="skills-title"><div className="skills-intro"><p className="eyebrow">THE TOOLKIT</p><h2 id="skills-title">Different tools.<br /><span className="serif">One curious mind.</span></h2></div><div className="skills-grid">{groups.map(group => <div className="skill-group" key={group.number}><span className="skill-number">{group.number}</span><h3>{group.title}</h3><p>{group.text}</p><div className="tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div></div>)}</div></section>;
}
