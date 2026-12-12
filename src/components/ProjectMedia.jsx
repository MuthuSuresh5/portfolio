import { motion } from 'framer-motion';
import { Bot, CalendarDays, CircleCheck, FileText, Globe, MapPin, Search, Sparkles, Table2, Send, Users } from 'lucide-react';

/**
 * Project cover:
 *  - real screenshot (`cover`) → shown inside an animated browser frame
 *  - no screenshot yet → animated illustration chosen by `visual`
 *    (clearly labelled as an illustration; never passed off as a screenshot)
 */
export default function ProjectMedia({ p, large = false }) {
  const accent = p.accent || '#D4AF37';
  return (
    <div className="relative h-full w-full overflow-hidden bg-bg-elev" style={{ '--accent': accent }}>
      {/* ambient backdrop */}
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="absolute -left-1/4 -top-1/3 h-[90%] w-[70%] rounded-full opacity-30 blur-3xl transition duration-700 group-hover:opacity-50" style={{ background: accent }} />
      <div className="absolute -bottom-1/3 -right-1/4 h-[80%] w-[60%] rounded-full bg-brand-2 opacity-20 blur-3xl" />

      <div className={`absolute inset-0 flex items-end justify-center ${large ? 'px-[6%] pt-[5%]' : 'px-[7%] pt-[7%]'}`}>
        <Window url={p.cover ? hostOf(p.live) : ''} accent={accent}>
          {p.cover ? (
            <img
              src={p.cover}
              alt={`${p.title} screenshot`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-left-top transition duration-[1.2s] ease-out group-hover:scale-[1.06]"
            />
          ) : (
            <Illustration kind={p.visual} accent={accent} />
          )}
        </Window>
      </div>

      {/* shine sweep on hover */}
      <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 transition-none group-hover:animate-[shine_1.1s_ease-out] group-hover:opacity-100" />

      {!p.cover && (
        <span className="absolute bottom-2.5 right-3 rounded-full bg-black/40 px-2 py-0.5 text-[9px] font-medium uppercase tracking-wider text-white/70 backdrop-blur">
          Illustration
        </span>
      )}
    </div>
  );
}

const hostOf = (u) => (u ? u.replace(/^https?:\/\//, '').replace(/\/$/, '') : '');

function Window({ url, accent, children }) {
  return (
    <div className="relative h-full w-full translate-y-[3%] overflow-hidden rounded-t-xl border border-b-0 border-white/10 bg-[#0E0E0E] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] transition duration-700 ease-out group-hover:translate-y-0">
      <div className="flex h-6 items-center gap-1.5 border-b border-white/10 bg-[#161513] px-2.5">
        <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
        <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
        <span className="h-2 w-2 rounded-full bg-[#28C840]" />
        {url && (
          <span className="ml-2 flex h-3.5 min-w-0 flex-1 items-center gap-1 truncate rounded bg-white/5 px-2 text-[8px] text-white/50">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: accent }} />
            <span className="truncate">{url}</span>
          </span>
        )}
      </div>
      <div className="relative h-[calc(100%-1.5rem)]">{children}</div>
    </div>
  );
}

/* ---------------- illustrations ---------------- */

function Illustration({ kind, accent }) {
  switch (kind) {
    case 'website':
      return <WebsiteArt accent={accent} />;
    case 'crm':
      return <CrmArt accent={accent} />;
    case 'complaints':
      return <ComplaintArt accent={accent} />;
    case 'faculty':
      return <FacultyArt accent={accent} />;
    case 'automation':
      return <AutomationArt accent={accent} />;
    default:
      return <CrmArt accent={accent} />;
  }
}

const bar = 'rounded-full bg-white/10';
const loop = (delay = 0, duration = 3) => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' });

function WebsiteArt({ accent }) {
  return (
    <div className="flex h-full flex-col bg-[#0B0B0B] p-[5%]">
      <div className="flex items-center justify-between">
        <span className="h-2.5 w-14 rounded-full" style={{ background: accent }} />
        <div className="flex gap-2">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`${bar} h-1.5 w-6`} />
          ))}
        </div>
      </div>
      <div className="mt-[7%] grid flex-1 grid-cols-[1.2fr_1fr] gap-[5%]">
        <div className="flex flex-col justify-center gap-2">
          <motion.span className="h-3 w-[90%] rounded-full bg-white/80" initial={{ width: '0%' }} animate={{ width: ['0%', '90%', '90%'] }} transition={loop(0, 4)} />
          <motion.span className="h-3 w-[65%] rounded-full" style={{ background: accent }} animate={{ width: ['0%', '0%', '65%', '65%'] }} transition={loop(0, 4)} />
          <span className={`${bar} mt-1 h-1.5 w-[80%]`} />
          <span className={`${bar} h-1.5 w-[60%]`} />
          <div className="mt-2 flex gap-2">
            <motion.span className="h-4 w-14 rounded-full" style={{ background: accent }} animate={{ scale: [1, 1.08, 1] }} transition={loop(0.5, 2)} />
            <span className="h-4 w-12 rounded-full border border-white/20" />
          </div>
        </div>
        <motion.div className="rounded-lg border border-white/10" style={{ background: `linear-gradient(135deg, ${accent}55, #B8862B33)` }} animate={{ y: [0, -4, 0] }} transition={loop(0, 4)}>
          <Globe className="m-auto mt-[30%] h-1/3 w-1/3 text-white/70" strokeWidth={1.25} />
        </motion.div>
      </div>
      <div className="mt-[5%] grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <motion.div key={i} className="h-8 rounded-md border border-white/10 bg-white/5 p-1.5" animate={{ opacity: [0.5, 1, 0.5] }} transition={loop(i * 0.4, 3)}>
            <span className="block h-1.5 w-3/5 rounded-full" style={{ background: accent }} />
            <span className={`${bar} mt-1 block h-1 w-4/5`} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function CrmArt({ accent }) {
  const heights = [45, 70, 55, 85, 60, 95, 75];
  return (
    <div className="flex h-full bg-[#0B0B0B]">
      <div className="flex w-[18%] flex-col gap-2 border-r border-white/10 p-[3%]">
        <span className="h-2 w-3/4 rounded-full" style={{ background: accent }} />
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.span key={i} className="h-1.5 rounded-full" animate={{ backgroundColor: i === 1 ? [accent, '#ffffff1a', accent] : '#ffffff1a' }} transition={loop(0, 3)} style={{ width: `${60 + (i % 2) * 20}%` }} />
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-[4%] p-[4%]">
        <div className="grid grid-cols-3 gap-2">
          {[Users, FileText, CircleCheck].map((I, i) => (
            <motion.div key={i} className="rounded-md border border-white/10 bg-white/5 p-1.5" animate={{ y: [0, -2, 0] }} transition={loop(i * 0.3, 3)}>
              <I className="h-2.5 w-2.5" style={{ color: accent }} />
              <span className="mt-1 block h-2 w-3/5 rounded-full bg-white/70" />
              <span className={`${bar} mt-1 block h-1 w-4/5`} />
            </motion.div>
          ))}
        </div>
        <div className="flex flex-1 items-end gap-[4%] rounded-md border border-white/10 bg-white/[0.03] p-[4%]">
          {heights.map((h, i) => (
            <motion.span
              key={i}
              className="flex-1 rounded-t-sm"
              style={{ background: `linear-gradient(to top, ${accent}, #B8862B)` }}
              animate={{ height: [`${h * 0.4}%`, `${h}%`, `${h * 0.7}%`, `${h * 0.4}%`] }}
              transition={loop(i * 0.15, 4)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ComplaintArt({ accent }) {
  const rows = ['Resolved', 'In Progress', 'Pending'];
  const colors = ['#34D399', '#FBBF24', '#F87171'];
  return (
    <div className="grid h-full grid-cols-[1fr_1.1fr] gap-[4%] bg-[#0B0B0B] p-[4%]">
      <div className="relative overflow-hidden rounded-md border border-white/10 bg-white/[0.03]">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
          <path d="M0 35 L30 30 L45 50 L70 40 L100 55 M20 0 L25 100 M60 0 L55 100 M0 75 L100 70" stroke="#ffffff1a" strokeWidth="1" fill="none" />
        </svg>
        {[
          [25, 22],
          [60, 55],
          [38, 72],
          [78, 28],
        ].map(([x, y], i) => (
          <motion.span key={i} className="absolute" style={{ left: `${x}%`, top: `${y}%` }} animate={{ y: [0, -4, 0] }} transition={loop(i * 0.35, 2)}>
            <MapPin className="h-3.5 w-3.5 -translate-x-1/2 -translate-y-full" style={{ color: colors[i % 3], fill: `${colors[i % 3]}55` }} />
          </motion.span>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        <span className="h-2 w-1/2 rounded-full" style={{ background: accent }} />
        {rows.map((r, i) => (
          <motion.div key={r} className="flex items-center gap-2 rounded-md border border-white/10 bg-white/5 p-1.5" animate={{ x: [8, 0, 0, 8], opacity: [0, 1, 1, 0] }} transition={{ ...loop(i * 0.5, 5), times: [0, 0.15, 0.85, 1] }}>
            <span className="h-2 w-2 rounded-full" style={{ background: colors[i] }} />
            <span className="flex-1">
              <span className="block h-1.5 w-4/5 rounded-full bg-white/60" />
              <span className={`${bar} mt-1 block h-1 w-1/2`} />
            </span>
            <span className="rounded px-1 text-[6px] font-semibold" style={{ background: `${colors[i]}33`, color: colors[i] }}>
              {r}
            </span>
          </motion.div>
        ))}
        <div className="mt-auto flex gap-1.5">
          {['த', 'EN'].map((l) => (
            <span key={l} className="rounded border border-white/15 px-1.5 text-[7px] text-white/70">
              {l}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function FacultyArt({ accent }) {
  return (
    <div className="flex h-full flex-col bg-[#0B0B0B] p-[4%]">
      <div className="flex items-center gap-2">
        <CalendarDays className="h-3 w-3" style={{ color: accent }} />
        <span className="h-2 w-1/3 rounded-full bg-white/60" />
        <motion.span className="ml-auto flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[7px] font-semibold text-white" style={{ background: accent }} animate={{ opacity: [0.6, 1, 0.6] }} transition={loop(0, 2)}>
          <Sparkles className="h-2 w-2" /> AI
        </motion.span>
      </div>
      <div className="mt-[4%] grid flex-1 grid-cols-5 grid-rows-4 gap-1">
        {Array.from({ length: 20 }).map((_, i) => {
          const away = i === 7;
          const sub = i === 7;
          return (
            <motion.span
              key={i}
              className="rounded-sm border border-white/10"
              animate={
                sub
                  ? { backgroundColor: ['#F8717155', '#F8717155', `${accent}aa`, `${accent}aa`], borderColor: ['#F87171', '#F87171', accent, accent] }
                  : { backgroundColor: i % 3 === 0 ? '#ffffff14' : '#ffffff08' }
              }
              transition={away ? { ...loop(0, 4), times: [0, 0.4, 0.55, 1] } : undefined}
            />
          );
        })}
      </div>
    </div>
  );
}

function AutomationArt({ accent }) {
  const nodes = [
    { I: Send, x: 10, y: 50, c: '#29A9EB' },
    { I: Bot, x: 37, y: 25, c: accent },
    { I: Search, x: 37, y: 75, c: '#B8862B' },
    { I: Globe, x: 64, y: 50, c: '#F1D27A' },
    { I: Table2, x: 90, y: 50, c: '#34A853' },
  ];
  const edges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
    [3, 4],
  ];
  return (
    <div className="relative h-full bg-[#0B0B0B]">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {edges.map(([a, b], i) => (
          <path
            key={i}
            d={`M${nodes[a].x} ${nodes[a].y} C ${(nodes[a].x + nodes[b].x) / 2} ${nodes[a].y}, ${(nodes[a].x + nodes[b].x) / 2} ${nodes[b].y}, ${nodes[b].x} ${nodes[b].y}`}
            stroke={accent}
            strokeOpacity="0.6"
            strokeWidth="0.8"
            fill="none"
            vectorEffect="non-scaling-stroke"
            className="dash-flow"
          />
        ))}
      </svg>
      {nodes.map(({ I, x, y, c }, i) => (
        <motion.span
          key={i}
          className="absolute flex h-[22%] w-[13%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-lg border bg-[#161513]"
          style={{ left: `${x}%`, top: `${y}%`, borderColor: `${c}88` }}
          animate={{ boxShadow: [`0 0 0 0 ${c}00`, `0 0 16px 2px ${c}66`, `0 0 0 0 ${c}00`] }}
          transition={loop(i * 0.45, 2.25)}
        >
          <I className="h-1/2 w-1/2" style={{ color: c }} />
        </motion.span>
      ))}
    </div>
  );
}
