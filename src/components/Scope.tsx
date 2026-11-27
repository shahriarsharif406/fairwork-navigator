import { EU27, INCIDENTS, INDICATORS, RIGHTS, ELA_GUIDE, type IncidentId } from '../data/rules'
import type { CaseInfo } from '../lib/letters'
import type { Ans } from '../lib/summary'
import { Banknote, Shirt, Eye, Clock, Users } from 'lucide-react'

const ICONS = { pay: Banknote, conduct: Shirt, monitor: Eye, schedule: Clock, clients: Users } as const


export default function Scope({ c, setC, ans, setAns, next }: {
  c: CaseInfo; setC: (c: CaseInfo) => void; ans: Ans; setAns: (a: Ans) => void; next: () => void
}) {
  const inEU = EU27.includes(c.country)
  const picked = c.country !== ''
  const yes = INDICATORS.filter((i) => ans[i.id] === 'yes')
  const rights = RIGHTS.filter((r) => r.for === 'all' || r.for.includes(c.incident as IncidentId))
  return (
    <section aria-labelledby="s1" className="card3d bg-sun p-6 md:p-8">
      <p className="chip inline-block bg-white">Step 1 of 3 - Understand</p>
      <h2 id="s1" className="mt-3 text-3xl md:text-4xl font-extrabold">Which rights might apply to you?</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="block font-bold">Where do you do the work?
          <select className="field mt-1" value={c.country} onChange={(e) => setC({ ...c, country: e.target.value })}>
            <option value="">Choose a country...</option>
            {EU27.map((x) => <option key={x}>{x}</option>)}
            <option value="Outside the EU">Outside the EU / other</option>
          </select>
        </label>
        <label className="block font-bold">What happened?
          <select className="field mt-1" value={c.incident} onChange={(e) => setC({ ...c, incident: e.target.value })}>
            {INCIDENTS.map((i) => <option key={i.id} value={i.id}>{i.label}</option>)}
          </select>
        </label>
      </div>

      <fieldset className="mt-6">
        <legend className="font-display text-xl font-extrabold">Five control indicators</legend>
        <p className="text-sm font-medium">From the EU labour authority guide (<a className="underline font-bold" href={ELA_GUIDE} target="_blank" rel="noreferrer">source</a>). These are signs to note, not a legal test.</p>
        <div className="mt-3 grid gap-3">
          {INDICATORS.map((i) => (
            <div key={i.id} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-[3px] border-ink bg-white px-4 py-3">
              <span className="flex items-center gap-3 font-semibold"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border-[3px] border-ink bg-sun">{(() => { const I = ICONS[i.id]; return <I size={20} strokeWidth={2.6} /> })()}</span>{i.q}</span>
              <span role="radiogroup" aria-label={i.q} className="flex gap-2">
                {(['yes', 'no', 'unsure'] as const).map((v) => (
                  <label key={v} className="cursor-pointer">
                    <input type="radio" className="peer sr-only" name={`ind-${i.id}`} checked={ans[i.id] === v} onChange={() => setAns({ ...ans, [i.id]: v })} />
                    <span className="chip block bg-white peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-4 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink">{v}</span>
                  </label>
                ))}
              </span>
            </div>
          ))}
        </div>
      </fieldset>

      {picked && (
        <div className="mt-6 rounded-3xl border-[3px] border-ink bg-white p-5" aria-live="polite">
          <h3 className="text-2xl font-extrabold">What this means</h3>
          {inEU ? (
            <p className="mt-1">The Directive covers platform work performed in the Union, wherever the platform is based (Art. 1(3)). Countries must put it into national law by <b>2 December 2026</b>. Progress differs by country and changes quickly, so ask a local worker organisation what applies today.</p>
          ) : (
            <p className="mt-1 font-semibold">This EU Directive covers platform work performed in the Union (Art. 1(3)). Work done elsewhere is not covered by it, but you can still keep evidence and ask the platform for an explanation. Your country may have its own rules.</p>
          )}
          {inEU && (
            <>
              <p className="mt-3 font-semibold">You noted {yes.length} of 5 control indicators as "yes". There is no pass mark: whether control exists is decided under national law by a court or authority.</p>
              <ul className="mt-4 grid gap-3 md:grid-cols-2">
                {rights.map((r) => (
                  <li key={r.id} className="rounded-2xl border-[3px] border-ink bg-mint p-4">
                    <p className="chip inline-block bg-white">{r.art}</p>
                    <h4 className="mt-2 font-display text-lg font-extrabold">{r.title}</h4>
                    <p className="mt-1 text-sm font-medium">{r.plain}</p>
                    {r.caution && <p className="mt-2 text-sm font-bold">Careful: {r.caution}</p>}
                    <a className="mt-2 inline-block text-sm font-bold underline" href={r.url} target="_blank" rel="noreferrer">Read the law (EUR-Lex)</a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
      <div className="mt-6 flex justify-end"><button className="btn bg-coral" onClick={next}>Next: document it</button></div>
    </section>
  )
}
