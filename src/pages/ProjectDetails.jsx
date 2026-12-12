import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CircleCheck, ExternalLink, Lightbulb, Moon, Sun, Target, Wrench } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { getProject, projects } from '../data/projects';
import { StatusBadge, TechBadge, btn } from '../components/ui';
import ProjectMedia from '../components/ProjectMedia';
import Footer from '../components/Footer';
import NotFound from './NotFound';

export default function ProjectDetails({ theme, onToggleTheme }) {
  const { slug } = useParams();
  const p = getProject(slug);

  useEffect(() => {
    if (p) document.title = `${p.title} — Muthu Suresh N`;
    return () => {
      document.title = 'Muthu Suresh N — Full Stack Developer | Cloud & DevOps Enthusiast';
    };
  }, [p]);

  if (!p) return <NotFound theme={theme} onToggleTheme={onToggleTheme} />;

  const idx = projects.indexOf(p);
  const next = projects[(idx + 1) % projects.length];
  const ThemeIcon = theme === 'dark' ? Sun : Moon;
  const shots = p.screenshots.length ? p.screenshots : [];

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-bg/70 backdrop-blur-xl">
        <div className="container-x flex h-[68px] items-center justify-between">
          <Link to="/#projects" className="inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-fg">
            <ArrowLeft className="h-4 w-4" /> All projects
          </Link>
          <Link to="/" className="font-display text-sm font-bold tracking-[0.08em] text-fg">
            MUTHU SURESH <span className="text-gradient">N</span>
          </Link>
          <button onClick={onToggleTheme} aria-label="Toggle theme" className={btn.icon}>
            <ThemeIcon className="h-[18px] w-[18px]" />
          </button>
        </div>
      </header>

      <main className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-grid mask-fade-b" />
        <article className="container-x py-16 md:py-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">{p.category}</p>
              <StatusBadge status={p.status} />
            </div>
            <h1 className="mt-4 text-4xl font-bold leading-tight text-fg md:text-5xl">{p.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">{p.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {p.live && (
                <a href={p.live} target="_blank" rel="noreferrer" className={btn.primary}>
                  <ExternalLink className="h-4 w-4" /> Live Demo
                </a>
              )}
              {p.github && (
                <a href={p.github} target="_blank" rel="noreferrer" className={btn.secondary}>
                  <FaGithub className="h-4 w-4" /> Source Code
                </a>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="glass group mt-12 overflow-hidden rounded-3xl p-2"
          >
            <div className="aspect-[16/9] overflow-hidden rounded-[20px]">
              <ProjectMedia p={p} large />
            </div>
          </motion.div>

          <div className="mt-16 grid gap-12 lg:grid-cols-[1.4fr_0.6fr]">
            <div className="space-y-12">
              <div className="grid gap-5 md:grid-cols-3">
                {[
                  { t: 'Problem', d: p.problem, I: Lightbulb },
                  { t: 'Objective', d: p.objective, I: Target },
                  { t: 'Solution', d: p.solution, I: Wrench },
                ].map(({ t, d, I }) => (
                  <div key={t} className="glass rounded-2xl p-5">
                    <I className="h-5 w-5 text-brand" />
                    <h2 className="mt-3 text-base font-semibold text-fg">{t}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
                  </div>
                ))}
              </div>

              <section>
                <h2 className="text-2xl font-bold text-fg">Key Features</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 rounded-xl border border-line bg-surface p-4 text-sm text-muted">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {f}
                    </li>
                  ))}
                </ul>
              </section>

              {p.modules?.length > 0 && (
                <section>
                  <h2 className="text-2xl font-bold text-fg">Modules</h2>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {p.modules.map((m) => (
                      <div key={m.name} className="glass rounded-2xl p-5">
                        <h3 className="font-semibold text-fg">{m.name}</h3>
                        <p className="mt-1 text-sm text-muted">{m.text}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              <section>
                <h2 className="text-2xl font-bold text-fg">Architecture Overview</h2>
                <ol className="mt-6 flex flex-col gap-3 md:flex-row md:items-stretch">
                  {p.architecture.map((a, i) => (
                    <li key={a.layer} className="flex flex-1 items-center gap-3 md:flex-col md:items-stretch">
                      <div className="glass flex-1 rounded-2xl p-5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-brand">{a.layer}</p>
                        <p className="mt-2 text-sm text-muted">{a.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-fg">Screenshots</h2>
                {shots.length > 0 ? (
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {shots.map((s, i) => (
                      <a key={s} href={s} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-2xl border border-line">
                        <img src={s} alt={`${p.title} screenshot ${i + 1}`} loading="lazy" decoding="async" className="w-full transition duration-500 hover:scale-[1.02]" />
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="mt-4 rounded-2xl border border-dashed border-line p-6 text-sm text-muted">Screenshots of the working application are being prepared.</p>
                )}
              </section>
            </div>

            <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
              <div className="glass rounded-2xl p-6">
                <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-faint">Technologies</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <TechBadge key={t}>{t}</TechBadge>
                  ))}
                </div>
              </div>
              <div className="glass rounded-2xl p-6">
                <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-faint">Links</h2>
                <div className="mt-4 flex flex-col gap-2 text-sm">
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-medium text-fg hover:text-brand">
                      <ExternalLink className="h-4 w-4" /> Live demo
                    </a>
                  )}
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-medium text-fg hover:text-brand">
                      <FaGithub className="h-4 w-4" /> GitHub repository
                    </a>
                  )}
                  {!p.live && !p.github && <p className="text-muted">{p.filter === 'Internship' ? 'Company project — source is private.' : 'Links will be added soon.'}</p>}
                </div>
              </div>
              <Link to={`/projects/${next.slug}`} className="glass group block rounded-2xl p-6 transition hover:border-brand/40">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-faint">Next project</p>
                <p className="mt-2 font-semibold text-fg">{next.title}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm text-brand">
                  View <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            </aside>
          </div>
        </article>
      </main>
      <Footer base="/" />
    </>
  );
}
