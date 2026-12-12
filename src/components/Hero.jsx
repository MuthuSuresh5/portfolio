import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { profile } from '../data/profile';
import { experience } from '../data/experience';
import { projects } from '../data/projects';
import { devopsGroups } from '../data/devops';
import { heroTech } from '../data/skills';
import { useTypewriter } from '../hooks';
import { btn } from './ui';

// Stats are derived from the data files, so they always match what the site shows.
const stats = [
  { value: experience.length, label: 'Professional Internships' },
  { value: projects.length, label: 'Real-World Projects Built' },
  { value: devopsGroups.length, label: 'Cloud & DevOps Domains Explored' },
];

const fade = (d = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] },
});

const floatPos = [
  'left-[-6%] top-[8%]',
  'right-[-4%] top-[2%]',
  'right-[-8%] top-[46%]',
  'left-[-9%] bottom-[18%]',
  'right-[10%] bottom-[-5%]',
];

export default function Hero() {
  const typed = useTypewriter(profile.rotatingTitles);

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20">
      {/* background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid animate-grid mask-fade-b" />
        <div className="absolute left-1/2 top-[-20%] h-[640px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(212_175_55/0.18),transparent)]" />
        <div className="absolute right-[-10%] top-[30%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(closest-side,rgb(166_124_30/0.16),transparent)]" />
      </div>

      <div className="container-x grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p {...fade(0.05)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-muted backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-brand shadow-[0_0_10px_#D4AF37]" />
            Hello, I&apos;m {profile.name}
          </motion.p>

          <motion.h1 {...fade(0.12)} className="text-[2.5rem] font-bold leading-[1.05] text-fg sm:text-5xl md:text-6xl xl:text-[4.25rem]">
            Building Modern Applications &amp; <span className="text-gradient">Scalable Digital Solutions.</span>
          </motion.h1>

          <motion.p {...fade(0.2)} className="mt-6 h-8 font-display text-lg font-medium text-fg/90 md:text-xl" aria-live="polite">
            <span className="text-faint">&gt; </span>
            {typed}
            <span className="caret ml-0.5 inline-block h-5 w-[2px] translate-y-1 bg-brand" />
          </motion.p>

          <motion.p {...fade(0.28)} className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            {profile.heroDescription}
          </motion.p>

          <motion.div {...fade(0.36)} className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className={btn.primary}>
              Explore My Work <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
            <a href={profile.resume} download className={btn.secondary}>
              <Download className="h-4 w-4" /> Download Resume
            </a>
            <a href="#contact" className={btn.ghost}>
              <Mail className="h-4 w-4" /> Contact Me
            </a>
          </motion.div>

          <motion.div {...fade(0.44)} className="mt-9 flex flex-wrap items-center gap-5 text-sm text-muted">
            <div className="flex gap-2">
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
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" /> {profile.location}
            </span>
            {profile.availability && (
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> {profile.availability}
              </span>
            )}
          </motion.div>

          <motion.dl {...fade(0.52)} className="mt-12 grid max-w-xl grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-surface backdrop-blur">
            {stats.map((s) => (
              <div key={s.label} className="px-4 py-4 sm:px-5">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-bold text-fg sm:text-3xl">
                  <span className="text-gradient">{String(s.value).padStart(2, '0')}</span>
                </dd>
                <dd className="mt-1 text-[11px] leading-snug text-muted sm:text-xs">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[440px]"
    >
      {/* profile card */}
      <div className="glass relative overflow-hidden rounded-[28px] p-3">
        <div className="relative aspect-[4/4.2] overflow-hidden rounded-[20px] bg-bg-elev">
          {profile.photo ? (
            <img src={profile.photo} alt={profile.name} className="h-full w-full object-cover" fetchPriority="high" />
          ) : (
            <div className="relative flex h-full w-full items-center justify-center">
              <div className="absolute inset-0 bg-grid" />
              <div className="absolute inset-10 rounded-full bg-gradient-to-br from-brand/30 to-brand-2/30 blur-3xl" />
              <span className="relative font-display text-[7rem] font-bold leading-none text-gradient" aria-hidden>
                MS
              </span>
              <span className="sr-only">{profile.name}</span>
            </div>
          )}

          {/* code window */}
          <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-[#0C0C0C]/90 p-4 font-mono text-[11.5px] leading-relaxed text-slate-300 shadow-2xl backdrop-blur-md">
            <div className="mb-3 flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              <span className="ml-2 text-[10px] text-slate-500">developer.js</span>
            </div>
            <p>
              <span className="text-[#E6B450]">const</span> <span className="text-[#F1D27A]">developer</span> = {'{'}
            </p>
            <p className="pl-4">
              name: <span className="text-[#E9D8A6]">&apos;Muthu Suresh N&apos;</span>,
            </p>
            <p className="pl-4">
              stack: [<span className="text-[#E9D8A6]">&apos;MERN&apos;</span>, <span className="text-[#E9D8A6]">&apos;AWS&apos;</span>, <span className="text-[#E9D8A6]">&apos;DevOps&apos;</span>],
            </p>
            <p className="pl-4">
              builds: <span className="text-[#E9D8A6]">&apos;websites, CRMs, platforms&apos;</span>,
            </p>
            <p>{'};'}</p>
          </div>
        </div>
      </div>

      {/* floating tech icons */}
      {heroTech.map((t, i) => {
        const Icon = t.icon;
        return (
          <div
            key={t.name}
            className={`glass animate-float absolute hidden h-14 w-14 items-center justify-center rounded-2xl sm:flex ${floatPos[i]}`}
            style={{ animationDelay: `${i * 0.9}s` }}
            title={t.name}
          >
            <Icon className="h-7 w-7" style={{ color: t.color }} aria-label={t.name} />
          </div>
        );
      })}
    </motion.div>
  );
}
