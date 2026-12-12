import { Cloud, Layers, Briefcase, GraduationCap } from 'lucide-react';
import { about } from '../data/profile';
import { education } from '../data/education';
import { Reveal, Section, SectionHeading } from './ui';

const cardIcons = [Layers, Briefcase, Cloud];

export default function About() {
  const degree = education[0];
  return (
    <Section id="about">
      <SectionHeading eyebrow="About Me" title={about.subheading} />

      <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5 text-base leading-relaxed text-muted md:text-[17px]">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <p>{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.2}>
            <p className="pt-2 text-fg">
              My approach is simple:{' '}
              {about.motto.map((w, i) => (
                <span key={w} className="font-display font-semibold">
                  <span className="text-gradient">{w}</span>
                  {i < about.motto.length - 1 ? <span className="text-faint">, </span> : '.'}
                </span>
              ))}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <a href="#education" className="glass group block rounded-3xl p-6 transition hover:border-brand/40">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand/20 to-brand-2/20 text-brand">
                <GraduationCap className="h-5 w-5" />
              </span>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-faint">Currently studying</p>
            </div>
            <h3 className="mt-5 text-xl font-semibold text-fg">{degree.degree}</h3>
            <p className="mt-1 text-sm text-muted">{degree.institution}</p>
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl border border-line p-3">
                <p className="text-faint">Duration</p>
                <p className="mt-1 font-semibold text-fg">{degree.duration}</p>
              </div>
              <div className="rounded-xl border border-line p-3">
                <p className="text-faint">CGPA</p>
                <p className="mt-1 font-semibold text-fg">{degree.score.replace('CGPA ', '')}</p>
              </div>
            </div>
          </a>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-5 md:grid-cols-3">
        {about.highlights.map((h, i) => {
          const Icon = cardIcons[i % cardIcons.length];
          return (
            <Reveal key={h.no} delay={i * 0.08}>
              <div className="glass group relative h-full overflow-hidden rounded-3xl p-7 transition duration-300 hover:-translate-y-1 hover:border-brand/40">
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand/10 opacity-0 blur-3xl transition group-hover:opacity-100" />
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-bg-elev text-brand">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-sm font-semibold text-faint">{h.no}</span>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-fg">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{h.text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
