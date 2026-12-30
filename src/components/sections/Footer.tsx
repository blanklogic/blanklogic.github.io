import { ArrowUp } from 'lucide-react';

export default function Footer() {
  return <footer className="shell closing">
    <span>© {new Date().getFullYear()} Jaymeson Koh</span>
    <a className="inline" href="#home">Back to top <ArrowUp size={15} /></a>
  </footer>;
}
