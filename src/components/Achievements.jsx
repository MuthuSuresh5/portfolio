import { Award, ArrowUpRight, Code, Trophy, Users, Star, BadgeCheck } from 'lucide-react';
import { SiLeetcode } from 'react-icons/si';
import { achievements, certifications } from '../data/achievements';
import { Reveal, Section, SectionHeading } from './ui';

const kindIcon = { coding: SiLeetcode, competition: Trophy, workshop: Users, milestone: Star };
const kindColor = { coding: '#FFA116', competition: '#F59E0B', workshop: '#D4AF37', milestone: '#B8862B' };

export default function Achievements() {
  return (
    <Section id="achievements">
      <SectionHeading eyebrow="Achievements" title="Milestones & Achievements" description="Verified milestones from my coding practice and learning journey." />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {achievements.map((a, i) => {
          const Icon = kindIcon[a.kind] || Code;
          return (
            <Reveal key={a.title} delay={i * 0.06}>
              <article className="glass group relative h-full overflow-hidden rounded-3xl p-7 transition hover:-translate-y-1 hover:border-brand/40">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-20 blur-3xl" style={{ background: kindColor[a.kind] }} />
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-bg-elev">
                  <Icon className="h-6 w-6" style={{ color: kindColor[a.kind] }} />
                </span>
                <h3 className="mt-6 text-lg font-semibold text-fg">{a.title}</h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-faint">
                  {a.issuer}
                  {a.date ? ` · ${a.date}` : ''}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{a.description}</p>
                {a.link && (
                  <a href={a.link} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-fg">
                    View <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </article>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-16">
        <Reveal>
          <h3 className="flex items-center gap-2 text-xl font-semibold text-fg">
            <Award className="h-5 w-5 text-brand" /> Certifications
          </h3>
        </Reveal>
        {certifications.length === 0 ? (
          <Reveal delay={0.05}>
            <p className="mt-4 rounded-2xl border border-dashed border-line p-6 text-sm text-muted">
              Verified certifications will appear here as they are earned.
            </p>
          </Reveal>
        ) : (
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.06}>
                <article className="glass h-full overflow-hidden rounded-3xl">
                  {c.image && (
                    <div className="aspect-[4/3] overflow-hidden border-b border-line bg-bg-elev">
                      <img src={c.image} alt={`${c.title} certificate`} loading="lazy" className="h-full w-full object-cover" />
                    </div>
                  )}
                  <div className="p-6">
                    <h4 className="font-semibold text-fg">{c.title}</h4>
                    <p className="mt-1 text-sm text-muted">
                      {c.issuer}
                      {c.date ? ` · ${c.date}` : ''}
                    </p>
                    {c.verifyUrl && (
                      <a href={c.verifyUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                        <BadgeCheck className="h-4 w-4" /> Verify credential
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
