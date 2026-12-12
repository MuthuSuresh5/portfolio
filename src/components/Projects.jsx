import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projectFilters, projects } from '../data/projects';
import ProjectMedia from './ProjectMedia';
import { Section, SectionHeading, StatusBadge, TechBadge } from './ui';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const list = useMemo(() => (filter === 'All' ? projects : projects.filter((p) => p.filter === filter)), [filter]);

  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Featured Projects"
        title="Things I've Built"
        description="A collection of practical applications and software solutions developed to solve real-world problems."
      />

      <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {projectFilters.map((f) => {
          const count = f === 'All' ? projects.length : projects.filter((p) => p.filter === f).length;
          const on = filter === f;
          return (
            <button
              key={f}
              role="tab"
              aria-selected={on}
              onClick={() => setFilter(f)}
              className={`relative rounded-full border px-4 py-2 text-sm font-medium transition ${
                on ? 'border-transparent text-ink' : 'border-line text-muted hover:border-line-strong hover:text-fg'
              }`}
            >
              {on && <motion.span layoutId="filter-pill" className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-brand to-brand-2" />}
              {f} <span className={on ? 'text-ink/60' : 'text-faint'}>({count})</span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={p.featured ? 'lg:col-span-1' : ''}
            >
              <ProjectCard p={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}

function ProjectCard({ p }) {
  // subtle 3D tilt that follows the pointer
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sry = useSpring(ry, { stiffness: 200, damping: 20 });
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 8);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.article
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000 }}
      className="glass group flex h-full flex-col overflow-hidden rounded-3xl transition-[border-color,box-shadow] duration-300 hover:border-brand/40 hover:shadow-[0_30px_60px_-30px_rgb(212_175_55/0.45)]"
    >
      <Link to={`/projects/${p.slug}`} className="relative block aspect-[16/10] overflow-hidden border-b border-line" tabIndex={-1} aria-hidden>
        <ProjectMedia p={p} />
        {p.featured && (
          <span className="absolute left-3 top-3 rounded-full bg-gradient-to-r from-brand to-brand-2 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-ink shadow-lg">
            Cenizas Internship
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="truncate text-xs font-semibold uppercase tracking-wider text-brand">{p.category}</p>
          {p.status !== 'Completed' && <StatusBadge status={p.status} />}
        </div>
        <h3 className="mt-2 text-lg font-semibold leading-snug text-fg">{p.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{p.summary}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tech.slice(0, 5).map((t) => (
            <TechBadge key={t}>{t}</TechBadge>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-2 pt-6">
          <Link
            to={`/projects/${p.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-sm font-semibold text-bg transition hover:opacity-90"
          >
            View Details <ArrowUpRight className="h-4 w-4" />
          </Link>
          {p.github && (
            <a href={p.github} target="_blank" rel="noreferrer" aria-label={`${p.title} on GitHub`} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition hover:text-fg">
              <FaGithub className="h-4 w-4" />
            </a>
          )}
          {p.live && (
            <a href={p.live} target="_blank" rel="noreferrer" aria-label={`${p.title} live demo`} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition hover:text-fg">
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
