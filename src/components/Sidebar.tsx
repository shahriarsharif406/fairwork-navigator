import { Compass, FolderLock, Send, Check, Circle, Wand2, ShieldCheck, Eraser } from 'lucide-react'
import type { CaseInfo } from '../lib/letters'
import type { Evidence } from '../lib/db'
import { INDICATORS } from '../data/rules'
import type { Ans } from '../lib/summary'

const STEPS = [
  { name: 'Understand', sub: 'Rights & scope', Icon: Compass, bg: 'bg-sun' },
  { name: 'Document', sub: 'Evidence vault', Icon: FolderLock, bg: 'bg-mint' },
  { name: 'Act', sub: 'Letter & export', Icon: Send, bg: 'bg-sky' },
]

export default function Sidebar({ step, go, c, ans, ev, picked, onSample, onWipe, busy }: {
  busy: boolean;
  step: number; go: (n: number) => void; c: CaseInfo; ans: Ans; ev: Evidence[]; picked: string[]; onSample: () => void; onWipe: () => void
}) {
  const answered = INDICATORS.filter((i) => ans[i.id]).length
  const checks = [
    { ok: !!c.country, label: 'Country chosen' },
    { ok: answered > 0, label: `Indicators noted (${answered}/5)` },
    { ok: ev.length > 0, label: `Evidence logged (${ev.length})` },
    { ok: c.decision.trim().length > 10, label: 'Decision described' },
    { ok: picked.length > 0, label: `Requests chosen (${picked.length})` },
  ]
  const done = checks.filter((x) => x.ok).length
  const R = 34, C = 2 * Math.PI * R
  return (
    <aside className="lg:sticky lg:top-4 lg:self-start" aria-label="Case workspace">
      <div className="card3d bg-white p-4">
        <div className="flex items-center gap-4">
          <svg width="86" height="86" viewBox="0 0 86 86" role="img" aria-label={`Case pack ${done} of 5 items ready`}>
            <circle cx="43" cy="43" r={R} fill="none" stroke="#e9e1ff" strokeWidth="11" />
            <circle cx="43" cy="43" r={R} fill="none" stroke="#e4217a" strokeWidth="11" strokeLinecap="round"
              strokeDasharray={C} strokeDashoffset={C * (1 - done / 5)} transform="rotate(-90 43 43)" style={{ transition: 'stroke-dashoffset .6s cubic-bezier(.2,.9,.3,1.2)' }} />
            <text x="43" y="50" textAnchor="middle" className="font-display" fontSize="22" fontWeight="800" fill="#1a0b3d">{done}/5</text>
          </svg>
          <div>
            <p className="font-display text-xl font-extrabold leading-tight">Case pack</p>
            <p className="text-sm font-semibold">Completeness only. Not a legal score.</p>
          </div>
        </div>
        <ul className="mt-3 grid gap-1.5 text-sm font-bold">
          {checks.map((x) => (
            <li key={x.label} className="flex items-center gap-2">
              {x.ok ? <span className="grid h-5 w-5 place-items-center rounded-full bg-mint border-2 border-ink"><Check size={12} strokeWidth={4} /></span> : <Circle size={20} strokeWidth={2.5} className="text-ink/40" />}
              <span className={x.ok ? '' : 'text-ink/60'}>{x.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <nav aria-label="Steps" className="mt-4 grid gap-3">
        {STEPS.map((s, i) => (
          <button key={s.name} onClick={() => go(i)} aria-current={i === step ? 'step' : undefined}
            className={`card3d flex cursor-pointer items-center gap-3 p-3 text-left ${s.bg} ${i === step ? 'translate-x-2' : 'opacity-90'}`}>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-[3px] border-ink bg-white"><s.Icon strokeWidth={2.6} /></span>
            <span><span className="block font-display text-lg font-extrabold leading-tight">{i + 1}. {s.name}</span><span className="text-sm font-bold">{s.sub}</span></span>
          </button>
        ))}
      </nav>

      <div className="mt-4 grid gap-2">
        <button className="btn justify-center bg-hot !text-white" disabled={busy} onClick={onSample}><Wand2 size={18} strokeWidth={2.8} /> {busy ? 'Loading sample…' : 'Try a fictional case'}</button>
        <button className="btn justify-center bg-white" onClick={onWipe}><Eraser size={18} strokeWidth={2.8} /> Erase my data</button>
      </div>
      <p className="mt-3 flex items-start gap-2 rounded-2xl border-[3px] border-ink bg-white p-3 text-xs font-bold"><ShieldCheck size={18} className="shrink-0" /> Everything stays in this browser. Nothing is uploaded.</p>
    </aside>
  )
}
