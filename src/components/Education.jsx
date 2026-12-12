import { GraduationCap, School } from 'lucide-react';
import { academicSummary, education } from '../data/education';
import { Reveal, Section, SectionHeading } from './ui';

export default function Education() {
  return (
    <Section id="education">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading eyebrow="Education" title="Academic foundation." />
          <Reveal>
            <p className="-mt-6 leading-relaxed text-muted">{academicSummary}</p>
          </Reveal>
        </div>

        <ol className="relative space-y-6 border-l border-line pl-8">
          {education.map((e, i) => {
            const Icon = i === 0 ? GraduationCap : School;
            return (
              <li key={e.degree} className="relative">
                <span className="absolute -left-[49px] top-5 flex h-8 w-8 items-center justify-center rounded-full border border-line bg-bg text-brand">
                  <Icon className="h-4 w-4" />
                </span>
                <Reveal delay={i * 0.08}>
                  <div className="glass rounded-3xl p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold text-fg">{e.degree}</h3>
                        {e.institution && <p className="mt-1 text-sm text-muted">{e.institution}</p>}
                      </div>
                      {e.duration && <span className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted">{e.duration}</span>}
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-gradient-to-r from-brand/15 to-brand-2/15 px-3 py-1.5 font-display text-sm font-semibold text-fg">{e.score}</span>
                      {e.current && (
                        <span className="inline-flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Pursuing
                        </span>
                      )}
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
