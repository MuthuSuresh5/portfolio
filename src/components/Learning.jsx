import { learning } from '../data/learning';
import { Reveal, Section, SectionHeading } from './ui';

export default function Learning() {
  return (
    <Section id="learning">
      <SectionHeading eyebrow="Currently Learning" title="Always Learning. Always Building." description="What I’m actively studying and practicing right now." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {learning.map((l, i) => {
          const Icon = l.icon;
          return (
            <Reveal key={l.title} delay={(i % 3) * 0.06}>
              <div className="glass group flex h-full items-start gap-4 rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-brand/40">
                <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-bg-elev">
                  <Icon className="h-5 w-5 transition group-hover:scale-110" style={{ color: l.color }} />
                </span>
                <div>
                  <h3 className="text-[15px] font-semibold text-fg">{l.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{l.goal}</p>
                  <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-line">
                    {/* indeterminate shimmer — signals "in progress" without inventing a percentage */}
                    <div className="h-full w-1/3 animate-[shimmer_2.4s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-brand to-brand-2" style={{ animationDelay: `${i * 0.2}s` }} />
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
