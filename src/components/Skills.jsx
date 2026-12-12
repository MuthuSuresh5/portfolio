import { skillCategories } from '../data/skills';
import { Reveal, Section, SectionHeading } from './ui';

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Technical Skills"
        title="The toolkit I build with."
        description="Grouped by where they fit in the stack — from interface to infrastructure."
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat, i) => (
          <Reveal key={cat.title} delay={(i % 3) * 0.06} className={cat.items.length > 6 ? 'lg:row-span-1' : ''}>
            <div className="glass group h-full rounded-3xl p-6 transition duration-300 hover:border-brand/40">
              <div className="mb-5 flex items-baseline justify-between">
                <h3 className="text-base font-semibold text-fg">{cat.title}</h3>
                <span className="font-display text-xs font-semibold text-faint">{cat.no}</span>
              </div>
              <ul className="grid grid-cols-2 gap-2">
                {cat.items.map((s) => {
                  const Icon = s.icon;
                  return (
                    <li
                      key={s.name}
                      className="flex items-center gap-2.5 rounded-xl border border-line bg-bg-elev/60 px-3 py-2.5 text-[13px] font-medium text-muted transition hover:-translate-y-0.5 hover:border-line-strong hover:text-fg"
                    >
                      <Icon className="h-[18px] w-[18px] shrink-0" style={{ color: s.color }} aria-hidden />
                      <span className="truncate">{s.name}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
