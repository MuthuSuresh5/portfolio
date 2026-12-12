import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, CircleCheck, Copy, Info, LoaderCircle, Mail, Send } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { profile } from '../data/profile';
import { validateContact } from '../utils/validate';
import { Reveal, Section, SectionHeading, btn } from './ui';

const empty = { name: '', email: '', subject: '', message: '', website: '' };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [copied, setCopied] = useState(false);

  const update = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function onSubmit(e) {
    e.preventDefault();
    const v = validateContact(form);
    setErrors(v);
    if (Object.keys(v).length) return;
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('success');
      setForm(empty);
    } catch {
      setStatus('error');
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  const field = 'w-full rounded-xl border bg-bg-elev/70 px-4 py-3 text-sm text-fg placeholder:text-faint outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15';

  return (
    <Section id="contact">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[500px] bg-[radial-gradient(ellipse_at_top,rgb(212_175_55/0.12),transparent_60%)]" />
      <SectionHeading
        eyebrow="Contact"
        title="Let's Build Something Amazing Together."
        description="I'm always open to connecting with recruiters, developers, companies, and clients who are passionate about technology and innovation."
      />

      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <div className="space-y-4">
            <div className="glass rounded-3xl p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-faint">Email</p>
              <div className="mt-2 flex items-center gap-2">
                <a href={`mailto:${profile.email}`} className="min-w-0 break-all font-medium text-fg hover:text-brand">
                  {profile.email}
                </a>
                <button onClick={copyEmail} aria-label="Copy email address" className="shrink-0 rounded-lg border border-line p-2 text-muted transition hover:text-fg">
                  {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
            </div>
            {[
              { label: 'GitHub', href: profile.github, text: 'github.com/MuthuSuresh5', Icon: FaGithub },
              { label: 'LinkedIn', href: profile.linkedin, text: 'linkedin.com/in/muthu-suresh', Icon: FaLinkedin },
            ].map(({ label, href, text, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="glass flex items-center gap-4 rounded-3xl p-6 transition hover:border-brand/40">
                <Icon className="h-6 w-6 text-fg" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-faint">{label}</p>
                  <p className="mt-1 font-medium text-fg">{text}</p>
                </div>
              </a>
            ))}
            {profile.availability && (
              <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-600 dark:text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> {profile.availability}
              </p>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <form onSubmit={onSubmit} noValidate className="glass rounded-3xl p-6 md:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Full Name" error={errors.name}>
                <input id="name" autoComplete="name" value={form.name} onChange={update('name')} placeholder="Your name" aria-invalid={!!errors.name} aria-describedby="name-err" className={`${field} ${errors.name ? 'border-red-400' : 'border-line'}`} />
              </Field>
              <Field id="email" label="Email Address" error={errors.email}>
                <input id="email" type="email" autoComplete="email" value={form.email} onChange={update('email')} placeholder="you@company.com" aria-invalid={!!errors.email} aria-describedby="email-err" className={`${field} ${errors.email ? 'border-red-400' : 'border-line'}`} />
              </Field>
            </div>
            <div className="mt-5">
              <Field id="subject" label="Subject" error={errors.subject}>
                <input id="subject" value={form.subject} onChange={update('subject')} placeholder="Internship opportunity, project enquiry…" aria-invalid={!!errors.subject} aria-describedby="subject-err" className={`${field} ${errors.subject ? 'border-red-400' : 'border-line'}`} />
              </Field>
            </div>
            <div className="mt-5">
              <Field id="message" label="Message" error={errors.message}>
                <textarea id="message" rows={6} value={form.message} onChange={update('message')} placeholder="Tell me a little about what you have in mind…" aria-invalid={!!errors.message} aria-describedby="message-err" className={`${field} resize-y ${errors.message ? 'border-red-400' : 'border-line'}`} />
              </Field>
            </div>
            {/* honeypot — hidden from people, catches bots */}
            <input type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={update('website')} className="hidden" aria-hidden />

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button type="submit" disabled={status === 'sending'} className={`${btn.primary} disabled:cursor-wait disabled:opacity-70`}>
                {status === 'sending' ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                {status === 'sending' ? 'Sending…' : 'Send Message'}
              </button>
              <AnimatePresence mode="wait">
                {status === 'success' && (
                  <motion.p key="ok" role="status" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-2 text-sm font-medium text-emerald-600 dark:text-emerald-300">
                    <CircleCheck className="h-4 w-4" /> Thanks! Your message was sent — I’ll reply soon.
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p key="err" role="alert" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-2 text-sm font-medium text-red-500 dark:text-red-400">
                    <Info className="h-4 w-4" /> Couldn’t send right now.{' '}
                    <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1 underline underline-offset-4">
                      <Mail className="h-3.5 w-3.5" /> Email me directly
                    </a>
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-fg">
        {label}
      </label>
      {children}
      <p id={`${id}-err`} className="mt-1.5 min-h-[1rem] text-xs text-red-500 dark:text-red-400">
        {error || ''}
      </p>
    </div>
  );
}
