import { Link } from 'react-router-dom';
import { ArrowUpRight, Briefcase, Calendar, CircleCheck } from 'lucide-react';
import { experience } from '../data/experience';
import { getProject } from '../data/projects';
import { Reveal, Section, SectionHeading, TechBadge } from './ui';
import ProjectMedia from './ProjectMedia';

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Professional Experience"
        title="Real-world experience building software for business."
        description="Internships where I shipped production work — led by my Full Stack Developer internship at Cenizas."
      />

      <ol className="relative space-y-10 border-l border-line pl-6 md:pl-10">
        {experience.map((exp, i) => (
          <li key={exp.id} className="relative">
            <span
              className={`absolute -left-[31px] top-7 flex h-4 w-4 items-center justify-center rounded-full border md:-left-[47px] ${
                exp.featured ? 'border-brand bg-brand shadow-[0_0_0_6px_rgb(212_175_55/0.15)]' : 'border-line-strong bg-bg'
              }`}
            />
            <Reveal delay={i * 0.05}>
              {exp.featured ? <FeaturedExperience exp={exp} /> : <CompactExperience exp={exp} />}
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Header({ exp, big }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          {exp.featured && (
            <span className="rounded-full bg-gradient-to-r from-brand to-brand-2 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink">
              Featured
            </span>
          )}
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-faint">{exp.type}</span>
        </div>
        <h3 className={`mt-2 font-bold text-fg ${big ? 'text-3xl md:text-4xl' : 'text-xl'}`}>{exp.company}</h3>
        <p className={`mt-1 inline-flex items-center gap-2 font-medium ${big ? 'text-brand' : 'text-muted'}`}>
          <Briefcase className="h-4 w-4" /> {exp.role}
        </p>
      </div>
      {exp.duration && (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs font-medium text-muted">
          <Calendar className="h-3.5 w-3.5" /> {exp.duration}
        </span>
      )}
    </div>
  );
}

function FeaturedExperience({ exp }) {
  const deliverables = exp.deliverables.map(getProject).filter(Boolean);
  return (
    <article className="glass relative overflow-hidden rounded-3xl p-6 md:p-10">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
      <Header exp={exp} big />
      <p className="mt-6 max-w-3xl leading-relaxed text-muted">{exp.overview}</p>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {exp.responsibilities.map((r) => (
          <div key={r.title} className="rounded-2xl border border-line bg-bg-elev/60 p-5">
            <h4 className="text-sm font-semibold text-fg">{r.title}</h4>
            <ul className="mt-3 space-y-2">
              {r.points.map((p) => (
                <li key={p} className="flex gap-2 text-sm leading-relaxed text-muted">
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {deliverables.length > 0 && (
        <>
          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.18em] text-faint">Major Deliverables</p>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {deliverables.map((p, i) => (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                className="group overflow-hidden rounded-2xl border border-line bg-bg-elev transition hover:-translate-y-1 hover:border-brand/50"
              >
                <div className="aspect-[16/9] overflow-hidden border-b border-line">
                  <ProjectMedia p={p} />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand">Project {String.fromCharCode(65 + i)}</p>
                  <h4 className="mt-1 text-lg font-semibold text-fg">{p.title}</h4>
                  <p className="mt-2 line-clamp-2 text-sm text-muted">{p.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-fg">
                    View Project <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}

      {exp.tech.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-2">
          {exp.tech.map((t) => (
            <TechBadge key={t}>{t}</TechBadge>
          ))}
        </div>
      )}
    </article>
  );
}

function CompactExperience({ exp }) {
  return (
    <article className="glass rounded-3xl p-6 md:p-8">
      <Header exp={exp} />
      <p className="mt-4 leading-relaxed text-muted">{exp.overview}</p>
      {exp.responsibilities.map((r) => (
        <ul key={r.title} className="mt-4 grid gap-2 sm:grid-cols-2">
          {r.points.map((p) => (
            <li key={p} className="flex gap-2 text-sm text-muted">
              <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-2" /> {p}
            </li>
          ))}
        </ul>
      ))}
      {exp.tech.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {exp.tech.map((t) => (
            <TechBadge key={t}>{t}</TechBadge>
          ))}
        </div>
      )}
    </article>
  );
}
