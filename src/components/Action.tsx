import { useMemo, useState } from 'react'
import type { Evidence } from '../lib/db'
import { buildLetter, REQUESTS, type CaseInfo, type RequestId } from '../lib/letters'
import { exportJson, exportPdf } from '../lib/export'
import { DISCLAIMER } from '../data/rules'
import { buildScopeSummary, type Ans } from '../lib/summary'
import { Copy, FileDown, FileJson, ListChecks, Check } from 'lucide-react'

export default function Action({ c, setC, ev, ans, picked, setPicked, back }: { c: CaseInfo; setC: (c: CaseInfo) => void; ev: Evidence[]; ans: Ans; picked: RequestId[]; setPicked: (p: RequestId[]) => void; back: () => void }) {
  const scope = useMemo(() => buildScopeSummary(c, ans), [c, ans])
  const [copied, setCopied] = useState(false)
  const letter = useMemo(() => buildLetter(c, picked, ev), [c, picked, ev])
  const toggle = (id: RequestId) => setPicked(picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id])
  return (
    <section aria-labelledby="s3" className="card3d bg-sky p-6 md:p-8">
      <p className="chip inline-block bg-white">Step 3 of 3 - Act and export</p>
      <h2 id="s3" className="mt-3 text-3xl md:text-4xl font-extrabold">Ask for what you are entitled to ask</h2>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <label className="font-bold">Your name<input className="field mt-1" value={c.name} onChange={(e) => setC({ ...c, name: e.target.value })} /></label>
        <label className="font-bold">Platform<input className="field mt-1" value={c.platform} onChange={(e) => setC({ ...c, platform: e.target.value })} /></label>
        <label className="font-bold">Date of decision<input type="date" className="field mt-1" value={c.decisionDate} onChange={(e) => setC({ ...c, decisionDate: e.target.value })} /></label>
        <label className="font-bold">Type of work<input className="field mt-1" value={c.workType} onChange={(e) => setC({ ...c, workType: e.target.value })} /></label>
        <label className="font-bold md:col-span-2">What happened, in a few neutral sentences
          <textarea className="field mt-1" rows={3} value={c.decision} onChange={(e) => setC({ ...c, decision: e.target.value })} />
        </label>
      </div>
      <fieldset className="mt-5">
        <legend className="font-display text-xl font-extrabold">What do you want to ask?</legend>
        <div className="mt-2 grid gap-2 md:grid-cols-2">
          {REQUESTS.map((r) => (
            <label key={r.id} className="flex cursor-pointer items-start gap-3 rounded-2xl border-[3px] border-ink bg-white p-3 font-semibold">
              <input type="checkbox" className="mt-1 h-5 w-5 accent-[#6a2cf5]" checked={picked.includes(r.id)} onChange={() => toggle(r.id)} />
              <span>{r.label}<span className="chip ml-2 bg-sun">{r.art}</span></span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-6 rounded-3xl border-[3px] border-ink bg-white p-5">
        <h3 className="flex items-center gap-2 font-display text-2xl font-extrabold"><ListChecks strokeWidth={2.8} /> Questions to ask the platform</h3>
        <ul className="mt-2 grid gap-1.5 font-semibold">{scope.questions.map((q) => <li key={q} className="flex gap-2"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-hot" />{q}</li>)}</ul>
        <p className="mt-2 text-sm font-semibold">These go into your case pack too.</p>
      </div>
      <h3 className="mt-6 font-display text-2xl font-extrabold">Your letter</h3>
      <textarea readOnly aria-label="Generated letter" className="field mt-2 font-mono text-sm" rows={18} value={letter} />
      <div className="mt-4 flex flex-wrap gap-3">
        <button className="btn bg-sun" onClick={async () => { await navigator.clipboard.writeText(letter); setCopied(true); setTimeout(() => setCopied(false), 1800) }}>{copied ? <><Check size={18} strokeWidth={3} /> Copied</> : <><Copy size={18} strokeWidth={2.8} /> Copy letter</>}</button>
        <button className="btn bg-mint" onClick={() => { void exportPdf(c, ev, letter, scope) }}><FileDown size={18} strokeWidth={2.8} /> Download PDF case pack</button>
        <button className="btn bg-white" onClick={() => exportJson(c, ev, letter, scope)}><FileJson size={18} strokeWidth={2.8} /> Download JSON</button>
      </div>
      <p className="mt-4 rounded-2xl border-[3px] border-ink bg-white p-3 text-sm font-semibold">We cannot promise the platform will answer or change its decision. This pack helps you keep your own evidence in order and share it with a union, worker organisation or adviser. {DISCLAIMER}</p>
      <div className="mt-6"><button className="btn bg-white" onClick={back}>Back</button></div>
    </section>
  )
}
