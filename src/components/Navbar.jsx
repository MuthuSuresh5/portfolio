import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, Cloud, Download, FolderGit2, House, Layers, Mail, Menu, Moon, Sun, Trophy, User, X } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { navLinks, profile } from '../data/profile';
import { useActiveSection, useScrolled } from '../hooks';
import { btn } from './ui';

const ids = navLinks.map((l) => l.id);

export default function Navbar({ theme, onToggleTheme }) {
  const scrolled = useScrolled();
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const ThemeIcon = theme === 'dark' ? Sun : Moon;

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-line bg-bg/70 backdrop-blur-xl' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="container-x flex h-[72px] items-center justify-between gap-6" aria-label="Primary">
        <a href="#home" className="whitespace-nowrap font-display text-[15px] font-bold tracking-[0.08em] text-fg">
          MUTHU SURESH <span className="text-gradient">N</span>
        </a>

        <ul className="hidden items-center gap-1 xl:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? 'true' : undefined}
                className={`relative rounded-full px-3 py-2 text-[13px] font-medium transition-colors ${
                  active === l.id ? 'text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                {active === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full border border-line bg-surface"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 md:flex">
            <a href={profile.resume} download className={`${btn.primary} !px-4 !py-2 text-[13px]`}>
              <Download className="h-4 w-4" /> Resume
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className={btn.icon}>
              <FaGithub className="h-[18px] w-[18px]" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className={btn.icon}>
              <FaLinkedin className="h-[18px] w-[18px]" />
            </a>
          </div>
          <button onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} className={btn.icon}>
            <ThemeIcon className="h-[18px] w-[18px]" />
          </button>
          <button onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} className={`${btn.icon} xl:hidden`}>
            <Menu className="h-[18px] w-[18px]" />
          </button>
        </div>
      </nav>

    </header>

      {/* Rendered outside <header>: its backdrop-filter would otherwise trap position:fixed children. */}
      <MobileMenu open={open} onClose={() => setOpen(false)} active={active} theme={theme} onToggleTheme={onToggleTheme} />
    </>
  );
}

const navIcons = { home: House, about: User, experience: Briefcase, skills: Layers, projects: FolderGit2, devops: Cloud, achievements: Trophy, contact: Mail };

function MobileMenu({ open, onClose, active, theme, onToggleTheme }) {
  const ThemeIcon = theme === 'dark' ? Sun : Moon;
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] xl:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <motion.button
            aria-label="Close menu"
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-default bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            className="absolute right-3 top-3 bottom-3 flex w-[min(300px,calc(100%-3rem))] flex-col overflow-hidden rounded-3xl border border-line bg-bg-elev shadow-[0_30px_80px_-20px_rgb(0_0_0/0.7)]"
            initial={{ x: '110%' }}
            animate={{ x: 0 }}
            exit={{ x: '110%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-brand-2/20 blur-3xl" />

            <div className="relative flex items-center justify-between border-b border-line px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-brand-2 font-display text-sm font-bold text-ink">MS</span>
                <div className="leading-tight">
                  <p className="font-display text-sm font-bold text-fg">Muthu Suresh N</p>
                  <p className="text-[11px] text-faint">Full Stack Developer</p>
                </div>
              </div>
              <button onClick={onClose} aria-label="Close menu" className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-muted transition hover:rotate-90 hover:text-fg">
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="relative flex-1 overflow-y-auto px-3 py-3" aria-label="Mobile">
              <ul className="space-y-0.5">
                {navLinks.map((l, i) => {
                  const Icon = navIcons[l.id] || House;
                  const on = active === l.id;
                  return (
                    <motion.li key={l.id} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + i * 0.035 }}>
                      <a
                        href={`#${l.id}`}
                        onClick={onClose}
                        className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14.5px] font-medium transition ${
                          on ? 'bg-gradient-to-r from-brand/15 to-brand-2/10 text-fg' : 'text-muted hover:bg-surface hover:text-fg'
                        }`}
                      >
                        {on && <span className="absolute inset-y-2 left-0 w-[3px] rounded-full bg-gradient-to-b from-brand to-brand-2" />}
                        <span className={`flex h-8 w-8 items-center justify-center rounded-lg border transition ${on ? 'border-brand/40 bg-brand/15 text-brand' : 'border-line bg-surface group-hover:text-brand'}`}>
                          <Icon className="h-4 w-4" />
                        </span>
                        {l.label}
                        <span className="ml-auto font-mono text-[10px] text-faint">0{i + 1}</span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <motion.div className="relative space-y-3 border-t border-line p-4" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
              <a href={profile.resume} download className={`${btn.primary} w-full !py-2.5`}>
                <Download className="h-4 w-4" /> Download Resume
              </a>
              <div className="flex items-center justify-center gap-2">
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className={`${btn.icon} !h-9 !w-9`}>
                  <FaGithub className="h-4 w-4" />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className={`${btn.icon} !h-9 !w-9`}>
                  <FaLinkedin className="h-4 w-4" />
                </a>
                <a href={`mailto:${profile.email}`} aria-label="Email" className={`${btn.icon} !h-9 !w-9`}>
                  <Mail className="h-4 w-4" />
                </a>
                <button onClick={onToggleTheme} aria-label="Toggle theme" className={`${btn.icon} !h-9 !w-9`}>
                  <ThemeIcon className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
