import { motion } from 'framer-motion';
import { Image as ImageIcon } from 'lucide-react';

export function Reveal({ children, delay = 0, y = 24, className = '', as = 'div' }) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  );
}

export function Section({ id, children, className = '' }) {
  return (
    <section id={id} className={`relative py-24 md:py-32 ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const center = align === 'center';
  return (
    <Reveal className={`mb-14 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <p className={`mb-4 flex items-center gap-3 font-display text-xs font-semibold uppercase tracking-[0.22em] text-brand ${center ? 'justify-center' : ''}`}>
          <span className="h-px w-8 bg-gradient-to-r from-brand to-brand-2" />
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-bold leading-tight text-fg sm:text-4xl md:text-[2.75rem]">{title}</h2>
      {description && <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">{description}</p>}
    </Reveal>
  );
}

export function TechBadge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-medium text-muted">
      {children}
    </span>
  );
}

export function StatusBadge({ status }) {
  const inProgress = status === 'In Progress';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${
        inProgress ? 'bg-amber-400/10 text-amber-600 dark:text-amber-300' : 'bg-emerald-400/10 text-emerald-600 dark:text-emerald-300'
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${inProgress ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400'}`} />
      {status}
    </span>
  );
}

/** Shown wherever a real screenshot hasn't been added yet — never a fake image. */
export function ScreenshotSlot({ src, alt, label = 'Screenshot coming soon', className = '' }) {
  if (src) {
    return <img src={src} alt={alt} loading="lazy" decoding="async" className={`h-full w-full object-cover object-top ${className}`} />;
  }
  return (
    <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-bg-elev ${className}`}>
      <div className="absolute inset-0 bg-grid opacity-70" />
      <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-brand/15 blur-3xl" />
      <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-brand-2/15 blur-3xl" />
      <div className="relative flex flex-col items-center gap-2 text-faint">
        <ImageIcon className="h-6 w-6" strokeWidth={1.5} />
        <span className="text-xs font-medium tracking-wide">{label}</span>
      </div>
    </div>
  );
}

export const btn = {
  primary:
    'group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f1d27a] via-[#d4af37] to-[#b8892b] px-6 py-3 text-sm font-semibold text-ink shadow-lg shadow-brand/25 transition hover:shadow-brand/40 hover:brightness-110 active:scale-[0.98]',
  secondary:
    'group inline-flex items-center justify-center gap-2 rounded-full border border-line-strong bg-surface px-6 py-3 text-sm font-semibold text-fg backdrop-blur transition hover:border-brand/60 hover:bg-brand/5 active:scale-[0.98]',
  ghost:
    'group inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-muted transition hover:text-fg',
  icon: 'inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition hover:-translate-y-0.5 hover:border-brand/60 hover:text-fg',
};
