import { ArrowUpRight, Briefcase, Code, Cloud } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import { profile } from '../data/profile';
import { Reveal, Section, SectionHeading } from './ui';

const handle = profile.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export default function Footprint() {
  return (
    <Section id="footprint">
      <SectionHeading eyebrow="Profile" title="Let's Connect on LinkedIn" description="Follow my journey — experience, projects and what I'm learning next." />

      <Reveal>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="group relative block overflow-hidden rounded-[28px] border border-line bg-surface p-[1px] transition duration-500 hover:-translate-y-1"
        >
          {/* animated gradient border */}
          <span className="absolute inset-[-150%] animate-[spin_8s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,#D4AF37_60deg,#B8862B_120deg,transparent_180deg)] opacity-40 transition group-hover:opacity-90" />
          <div className="relative overflow-hidden rounded-[27px] bg-bg-elev p-7 md:p-10">
            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#D4AF37]/20 blur-3xl transition duration-700 group-hover:scale-125" />
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-50 [mask-image:linear-gradient(to_left,black,transparent_70%)]" />

            <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-5">
                <span className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#f1d27a] via-[#d4af37] to-[#b8892b] shadow-[0_20px_40px_-12px_rgb(212_175_55/0.6)] transition duration-500 group-hover:rotate-[-6deg] group-hover:scale-105">
                  <FaLinkedin className="h-10 w-10 text-ink" />
                </span>
                <div>
                  <h3 className="text-2xl font-bold text-fg md:text-3xl">{profile.name}</h3>
                  <p className="mt-1 text-muted">{profile.designation}</p>
                  <p className="mt-1 text-sm text-faint">{handle}</p>
                </div>
              </div>

              <span className="inline-flex items-center gap-2 self-start rounded-full bg-gradient-to-r from-[#f1d27a] via-[#d4af37] to-[#b8892b] px-6 py-3 text-sm font-semibold text-ink shadow-lg shadow-brand/30 transition group-hover:brightness-110 md:self-auto">
                Connect on LinkedIn <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>

            <div className="relative mt-8 flex flex-wrap gap-2">
              {[
                { I: Briefcase, t: 'Full Stack Developer Intern @ Cenizas' },
                { I: Code, t: 'MERN Stack' },
                { I: Cloud, t: 'Cloud & DevOps' },
              ].map(({ I, t }) => (
                <span key={t} className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-muted">
                  <I className="h-3.5 w-3.5 text-brand" /> {t}
                </span>
              ))}
            </div>
          </div>
        </a>
      </Reveal>
    </Section>
  );
}
