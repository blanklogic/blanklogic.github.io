import { ArrowUpRight } from 'lucide-react';
const roles = [
  {
    company: 'CME-Pro', initials: 'CP', role: 'AI Software Engineer',
    kind: 'Singapore', date: 'MAR 2026 — PRESENT', current: true,
    lead: 'I worked with the CEO and COO to identify where customer support was getting stuck.',
    text: 'I built and operate a production support agent that retrieves answers using Supabase and Gemini. Refining retrieval and prompts with stakeholder feedback cut support escalations by 98%.',
    tags: ['Gemini', 'Supabase', 'n8n', 'Docker', 'AWS EC2'],
  },
  {
    company: 'Monark Inc.', initials: 'M', role: 'Junior Full Stack Developer',
    kind: 'Toronto, Canada', date: 'AUG 2025 — FEB 2026',
    lead: 'As the team’s sole mobile developer, I rebuilt 80+ screens for 1,500+ users across 30+ customer organisations.',
    text: 'I traced features across three repositories to preserve existing behaviour while redesigning state management, integrating REST APIs and adding OAuth sign-in.',
    tags: ['React Native', 'Expo', 'JavaScript', 'OAuth'],
  },
  {
    company: 'NUS College Club', initials: 'NC', role: 'Deputy Director of Technologies',
    kind: 'Student leadership', date: '2024 — 2025',
    lead: 'I worked with students to plan and refresh community platforms serving 1,500+ NUS College residents.',
    text: 'Our team supported LaundroBot, QueueBot, the club website and a logistics database.',
    tags: ['Technical leadership', 'Architecture planning'],
  },
];
export default function Experience() {
  return <section id="experience" className="experience-section"><div className="shell section"><div className="section-heading"><div><p className="eyebrow">01 / EXPERIENCE</p><h2>Work in <span className="serif">production.</span></h2></div><a className="text-link" href="/Jaymeson_Koh_Resume.pdf" target="_blank" rel="noreferrer">The full résumé <ArrowUpRight size={17} /></a></div><div className="experience-list">{roles.map(role => <article className="experience-row" key={role.company}><div className="experience-date">{role.current && <span className="current-label"><span className="status-dot" />CURRENTLY</span>}<span>{role.date}</span></div><div className="company-icon">{role.initials}</div><div className="experience-role"><h3>{role.company}</h3><p>{role.role}</p><span>{role.kind}</span></div><div className="experience-summary"><p>{role.lead}</p><p>{role.text}</p><div className="tags">{role.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></article>)}</div></div></section>;
}
