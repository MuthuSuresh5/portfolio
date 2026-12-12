import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { profile } from '../data/profile';
import { btn } from './ui';

const footerLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer({ base = '' }) {
  return (
    <footer className="relative border-t border-line">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_auto]">
        <div>
          <p className="font-display text-lg font-bold tracking-[0.06em] text-fg">
            MUTHU SURESH <span className="text-gradient">N</span>
          </p>
          <p className="mt-2 text-sm text-muted">{profile.designation}</p>
          <p className="mt-4 max-w-sm text-sm italic text-faint">“{profile.footerTagline}”</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {footerLinks.map((l) => (
              <li key={l.id}>
                <a href={`${base}#${l.id}`} className="text-muted transition hover:text-fg">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex gap-2 md:justify-end">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={btn.icon}>
            <FaGithub className="h-[18px] w-[18px]" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={btn.icon}>
            <FaLinkedin className="h-[18px] w-[18px]" />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className={btn.icon}>
            <Mail className="h-[18px] w-[18px]" />
          </a>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="container-x py-6 text-center text-xs text-faint">© {new Date().getFullYear()} {profile.name}. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
