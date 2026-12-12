import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FlaskConical, FolderGit2, ArrowUpRight } from 'lucide-react';
import { devopsGroups, devopsRepos, pipeline } from '../data/devops';
import { Reveal, Section, SectionHeading } from './ui';

export default function DevOps() {
  return (
    <Section id="devops" className="overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      </div>
      <SectionHeading
        eyebrow="Cloud & DevOps"
        title="Beyond Development – Exploring Cloud & DevOps"
        description="I am passionate about understanding how modern applications are deployed, automated, scaled, and maintained using cloud infrastructure and DevOps practices."
      />

      <Pipeline />

      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {devopsGroups.map((g, i) => {
          const Icon = g.icon;
          return (
            <Reveal key={g.title} delay={(i % 3) * 0.06}>
              <div className="glass h-full rounded-3xl p-6 transition hover:border-brand/40">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-bg-elev">
                    <Icon className="h-5 w-5" style={{ color: g.color }} />
                  </span>
                  <h3 className="font-semibold text-fg">{g.title}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {g.items.map((it) => (
                    <li key={it} className="rounded-lg border border-line px-2.5 py-1 text-xs text-muted">
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-8">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-brand/10 via-transparent to-brand-2/10 p-7 md:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                <FlaskConical className="h-4 w-4" /> Learning by Building
              </p>
              <p className="mt-3 text-lg leading-relaxed text-fg">
                I continuously practice cloud and DevOps concepts through hands-on infrastructure automation, containerization, Kubernetes deployments,
                and CI/CD workflows.
              </p>
              <p className="mt-2 text-sm text-faint">Hands-on learning projects — not production experience.</p>
            </div>
            {devopsRepos.length > 0 && (
              <div className="flex flex-col gap-2">
                {devopsRepos.map((r) => (
                  <a
                    key={r.url}
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 text-sm transition hover:border-brand/50"
                  >
                    <FolderGit2 className="h-5 w-5 text-brand" />
                    <span>
                      <span className="block font-semibold text-fg">{r.name}</span>
                      <span className="block text-xs text-muted">{r.note}</span>
                    </span>
                    <ArrowUpRight className="ml-2 h-4 w-4 text-muted transition group-hover:text-fg" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

function Pipeline() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % pipeline.length), 2200);
    return () => clearInterval(t);
  }, [paused]);

  const step = pipeline[active];
  const StepIcon = step.icon;
  const pct = (active / (pipeline.length - 1)) * 100;

  return (
    <Reveal>
      <div
        className="glass rounded-3xl p-6 md:p-8"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-semibold text-fg">DevOps Workflow — from commit to cluster</h3>
          <span className="text-xs text-faint">Hover or tap a stage to explore</span>
        </div>

        <div className="relative">
          {/* connector (desktop: horizontal, mobile: vertical) */}
          <div className="absolute left-[22px] top-6 bottom-6 w-px bg-line lg:left-[5.5%] lg:right-[5.5%] lg:top-[22px] lg:bottom-auto lg:h-px lg:w-auto">
            <motion.div
              className="absolute left-0 top-0 hidden h-px bg-gradient-to-r from-brand to-brand-2 lg:block"
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute left-0 top-0 w-px bg-gradient-to-b from-brand to-brand-2 lg:hidden"
              animate={{ height: `${pct}%` }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
            />
          </div>

          <ol className="relative grid gap-4 lg:grid-cols-9 lg:gap-2">
            {pipeline.map((s, i) => {
              const Icon = s.icon;
              const on = i === active;
              const done = i < active;
              return (
                <li key={s.name}>
                  <button
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    aria-pressed={on}
                    className="group flex w-full items-center gap-4 text-left lg:flex-col lg:gap-3 lg:text-center"
                  >
                    <span
                      className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-bg-elev transition duration-300 ${
                        on ? 'scale-110 border-brand shadow-[0_0_0_6px_rgb(212_175_55/0.15),0_0_24px_rgb(212_175_55/0.35)]' : done ? 'border-brand/40' : 'border-line'
                      }`}
                    >
                      <Icon className="h-5 w-5" style={{ color: s.color }} />
                      {on && <span className="absolute inset-0 animate-ping rounded-xl border border-brand/40" />}
                    </span>
                    <span className={`text-[13px] font-medium leading-tight transition lg:text-[11.5px] ${on ? 'text-fg' : 'text-muted group-hover:text-fg'}`}>
                      <span className="mr-1 text-faint lg:block lg:mr-0">{String(i + 1).padStart(2, '0')}</span>
                      {s.name}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-8 min-h-[76px] rounded-2xl border border-line bg-bg-elev/60 p-5" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={step.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="flex items-start gap-4"
            >
              <StepIcon className="mt-0.5 h-6 w-6 shrink-0" style={{ color: step.color }} />
              <div>
                <p className="font-semibold text-fg">
                  Stage {active + 1}: {step.name}
                </p>
                <p className="mt-1 text-sm text-muted">{step.detail}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Reveal>
  );
}
