import { useMemo, useState } from 'react'
import type { Evidence } from '../lib/db'
import { buildLetter, REQUESTS, type CaseInfo, type RequestId } from '../lib/letters'
import { exportJson, exportPdf } from '../lib/export'
import { DISCLAIMER } from '../data/rules'

export default function Action({ c, setC, ev, back }: { c: CaseInfo; setC: (c: CaseInfo) => void; ev: Evidence[]; back: () => void }) {
  const [picked, setPicked] = useState<RequestId[]>(c.incident === 'suspension' ? ['reasons', 'review', 'human'] : ['reasons', 'review'])
  const [copied, setCopied] = useState(false)
  const letter = useMemo(() => buildLetter(c, picked, ev), [c, picked, ev])
  const toggle = (id: RequestId) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))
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
      <h3 className="mt-6 font-display text-2xl font-extrabold">Your letter</h3>
      <textarea readOnly aria-label="Generated letter" className="field mt-2 font-mono text-sm" rows={18} value={letter} />
      <div className="mt-4 flex flex-wrap gap-3">
        <button className="btn bg-sun" onClick={async () => { await navigator.clipboard.writeText(letter); setCopied(true); setTimeout(() => setCopied(false), 1800) }}>{copied ? 'Copied!' : 'Copy letter'}</button>
        <button className="btn bg-mint" onClick={() => { void exportPdf(c, ev, letter) }}>Download PDF case pack</button>
        <button className="btn bg-white" onClick={() => exportJson(c, ev, letter)}>Download JSON</button>
      </div>
      <p className="mt-4 rounded-2xl border-[3px] border-ink bg-white p-3 text-sm font-semibold">We cannot promise the platform will answer or change its decision. This pack helps you keep your own evidence in order and share it with a union, worker organisation or adviser. {DISCLAIMER}</p>
      <div className="mt-6"><button className="btn bg-white" onClick={back}>Back</button></div>
    </section>
  )
}
