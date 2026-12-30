import TechnologyList from '../TechnologyList';
import { ArrowUpRight } from 'lucide-react';

const roles = [
  {
    id: 'cme', logo: '/cme.png', company: 'CME-Pro', role: 'AI Software Engineer', dates: 'Mar 2026 – Present', city: 'Singapore',
    result: '98% fewer support escalations',
    story: 'I worked with the CEO and COO to find bottlenecks in internal workflows. I built and operate a support agent that retrieves information for live customer enquiries. We reviewed its answers with stakeholders and refined the prompts and retrieval process to reduce escalations.',
    tools: ['Gemini', 'Supabase', 'n8n', 'Docker', 'AWS EC2'] as const,
  },
  {
    id: 'monark', logo: '/monark.png', company: 'Monark Inc.', role: 'Junior Full Stack Developer', dates: 'Aug 2025 – Feb 2026', city: 'Toronto',
    result: '80+ screens rebuilt',
    story: 'As the team’s sole mobile developer, I rebuilt an app serving 1,500+ users across 30+ customer organisations. I traced features through three repositories to preserve existing behaviour while redesigning state management, integrating REST APIs and adding OAuth sign-in.',
    tools: ['React Native', 'Expo', 'JavaScript', 'OAuth'] as const,
  },
  {
    id: 'college', logo: '/nuscc.jpg', company: 'NUS College Club', role: 'Deputy Director of Technologies', dates: '2024 – 2025', city: 'Singapore',
    result: 'Community tools for 1,500+ residents',
    story: 'I worked with students to plan and refresh the platforms they used on campus. Our team maintained the club website, LaundroBot, QueueBot and a logistics database.',
    contributions: 'Architecture planning, stakeholder collaboration',
  },
];

export default function Experience() {
  return <section id="experience" className="shell section">
    <div className="section-head">
      <h2>Experience</h2>
      <a className="text-link" href="/Jaymeson_Koh_Resume.pdf" target="_blank" rel="noreferrer">
        Full résumé <ArrowUpRight size={16} />
      </a>
    </div>
    {roles.map(job => <article className="entry" id={job.id} key={job.id}>
      <div>
        <img className="employer" src={job.logo} alt="" width="120" height="60" />
        <h3>{job.company}</h3>
        <p className="role">{job.role}</p>
        <p className="meta">{job.dates} · {job.city}</p>
      </div>
      <div>
        <h4>{job.result}</h4>
        <p>{job.story}</p>
        {job.tools ? <TechnologyList items={job.tools} /> : <p className="tools">{job.contributions}</p>}
      </div>
    </article>)}
  </section>;
}
