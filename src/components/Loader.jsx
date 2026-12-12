import { useEffect, useRef, useState } from 'react';
import { SiReact, SiNodedotjs, SiExpress, SiMongodb, SiDocker, SiKubernetes, SiTerraform } from 'react-icons/si';
import { FaAws } from 'react-icons/fa';

const COMMAND = 'npm run build -- --portfolio';
const MODULES = [
  { name: 'react', icon: SiReact, color: '#61DAFB' },
  { name: 'node', icon: SiNodedotjs, color: '#5FA04E' },
  { name: 'express', icon: SiExpress, color: '#E5E7EB' },
  { name: 'mongodb', icon: SiMongodb, color: '#47A248' },
  { name: 'aws', icon: FaAws, color: '#FF9900' },
  { name: 'docker', icon: SiDocker, color: '#2496ED' },
  { name: 'k8s', icon: SiKubernetes, color: '#326CE5' },
  { name: 'terraform', icon: SiTerraform, color: '#844FBA' },
];
const FLOATERS = ['</>', '{ }', '=>', '( )', '&&', '[ ]', '//', '#!', '::', '!=', '0x1F', '<div>'];

/**
 * Developer-style intro: a terminal "builds" the portfolio, then calls onDone.
 * Driven by timers (not animation frames) so it always finishes. Click / any key skips.
 */
export default function Loader({ onDone }) {
  const [typed, setTyped] = useState('');
  const [stage, setStage] = useState(0); // 0 typing · 1 header · 2 modules · 3 compiling · 4 compiled · 5 ready
  const [mods, setMods] = useState(0);
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const finished = useRef(false);
  const timers = useRef([]);

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    setLeaving(true);
    timers.current.push(setTimeout(onDone, 550));
  };

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const k = reduce ? 0.35 : 1; // speed factor
    const at = (ms, fn) => timers.current.push(setTimeout(fn, ms * k));

    // 1. type the command
    const typeMs = 38;
    for (let i = 1; i <= COMMAND.length; i++) at(120 + i * typeMs, () => setTyped(COMMAND.slice(0, i)));
    let t = 120 + COMMAND.length * typeMs + 220;
    at(t, () => setStage(1));
    // 2. resolve modules one by one
    t += 260;
    at(t, () => setStage(2));
    MODULES.forEach((_, i) => at(t + 120 + i * 130, () => setMods(i + 1)));
    t += 120 + MODULES.length * 130 + 150;
    // 3. compile with progress bar
    at(t, () => setStage(3));
    const steps = 25;
    for (let i = 1; i <= steps; i++) at(t + i * 36, () => setPct(Math.round((i / steps) * 100)));
    t += steps * 36 + 180;
    at(t, () => setStage(4));
    at(t + 320, () => setStage(5));
    at(t + 900, finish);

    const skip = () => finish();
    window.addEventListener('keydown', skip);
    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
      window.removeEventListener('keydown', skip);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  return (
    <div
      onClick={finish}
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#030303] px-4 transition-all duration-500 ease-out ${
        leaving ? 'pointer-events-none opacity-0 blur-sm' : 'opacity-100'
      }`}
      role="status"
      aria-label="Loading portfolio"
    >
      {/* backdrop */}
      <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(212_175_55/0.22),transparent)]" />
      <div className="absolute left-[60%] top-[35%] h-[380px] w-[380px] rounded-full bg-[radial-gradient(closest-side,rgb(166_124_30/0.18),transparent)]" />
      {FLOATERS.map((f, i) => (
        <span
          key={i}
          className="loader-float pointer-events-none absolute select-none font-mono text-sm text-white/[0.07] md:text-base"
          style={{ left: `${(i * 83) % 100}%`, top: `${(i * 37 + 11) % 100}%`, animationDelay: `${i * 0.6}s`, animationDuration: `${7 + (i % 4)}s` }}
        >
          {f}
        </span>
      ))}

      {/* terminal */}
      <div
        className={`relative w-full max-w-[640px] overflow-hidden rounded-2xl border border-white/10 bg-[#0C0C0C]/90 shadow-[0_40px_120px_-30px_rgb(212_175_55/0.45)] backdrop-blur-xl transition-transform duration-500 ${
          leaving ? 'scale-[1.04]' : 'loader-in'
        }`}
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
        <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
          <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
          <span className="h-3 w-3 rounded-full bg-[#28C840]" />
          <span className="ml-3 font-mono text-xs text-white/40">muthu@portfolio: ~/muthu-suresh-n</span>
          <span className="ml-auto font-mono text-[10px] text-white/25">zsh</span>
        </div>

        <div className="min-h-[300px] space-y-1.5 p-5 font-mono text-[12.5px] leading-relaxed text-slate-300 sm:text-[13.5px]">
          <p>
            <span className="text-[#28C840]">➜</span> <span className="text-[#F1D27A]">~/portfolio</span>{' '}
            <span className="text-white">{typed}</span>
            {stage === 0 && <span className="caret ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-[#F1D27A]" />}
          </p>

          {stage >= 1 && (
            <p className="loader-line text-white/40">
              &gt; muthu-suresh-n@2.0.0 build
              <br />
              &gt; vite build --mode production
            </p>
          )}

          {stage >= 2 && (
            <div className="loader-line pt-1">
              <p>
                <span className="text-[#E6B450]">▸</span> Resolving stack{' '}
                <span className="text-white/40">
                  ({mods}/{MODULES.length})
                </span>
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {MODULES.slice(0, mods).map(({ name, icon: Icon, color }) => (
                  <span key={name} className="loader-chip inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px]">
                    <Icon className="h-3.5 w-3.5" style={{ color }} />
                    <span className="text-white/80">{name}</span>
                    <span className="text-[#28C840]">✓</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {stage >= 3 && (
            <p className="loader-line flex items-center gap-2 pt-1">
              <span className="text-[#E6B450]">▸</span> Compiling sections
              <span className="relative h-2.5 max-w-[220px] flex-1 overflow-hidden rounded-sm border border-white/10 bg-white/5">
                <span
                  className="absolute inset-y-0 left-0 bg-[repeating-linear-gradient(90deg,#F1D27A_0_6px,#D4AF37_6px_8px)] transition-[width] duration-150"
                  style={{ width: `${pct}%` }}
                />
              </span>
              <span className="w-10 text-right tabular-nums text-white">{pct}%</span>
            </p>
          )}

          {stage >= 4 && (
            <p className="loader-line text-[#28C840]">
              ✓ Compiled successfully <span className="text-white/40">— 0 errors, 0 warnings</span>
            </p>
          )}

          {stage >= 5 && (
            <p className="loader-line pt-2">
              <span className="text-[#FEBC2E]">★</span>{' '}
              <span className="bg-gradient-to-r from-[#F1D27A] to-[#E8C56B] bg-clip-text font-semibold text-transparent">Ready.</span>{' '}
              <span className="text-white">Launching portfolio of Muthu Suresh N</span>
              <span className="caret ml-1 inline-block h-4 w-2 translate-y-0.5 bg-white/70" />
            </p>
          )}
        </div>

        {/* bottom progress */}
        <div className="h-[3px] w-full bg-white/5">
          <div
            className="h-full bg-gradient-to-r from-[#D4AF37] to-[#B8862B] transition-[width] duration-300 ease-out"
            style={{ width: `${stage >= 5 ? 100 : stage >= 3 ? 55 + pct * 0.4 : stage >= 2 ? 20 + (mods / MODULES.length) * 35 : (typed.length / COMMAND.length) * 20}%` }}
          />
        </div>
      </div>

      <p className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[11px] text-white/25">press any key or click to skip</p>
    </div>
  );
}
