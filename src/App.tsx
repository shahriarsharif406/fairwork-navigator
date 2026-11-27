import { Suspense, lazy, useEffect, useState } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import Scope from './components/Scope'
import Sidebar from './components/Sidebar'
import { loadSampleEvidence } from './lib/sample'
import { SAMPLE_CASE, SAMPLE_ANS } from './lib/sample'
import { clearEvidence } from './lib/db'
import type { Ans } from './lib/summary'
import type { RequestId } from './lib/letters'
import { CalendarClock, Timer, Globe2 } from 'lucide-react'
import Vault from './components/Vault'
import Action from './components/Action'
import { emptyCase, type CaseInfo } from './lib/letters'
import { listEvidence, type Evidence } from './lib/db'
import { DISCLAIMER } from './data/rules'

const Hero3D = lazy(() => import('./components/Hero3D'))

function webgl() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')) } catch { return false }
}


export default function App() {
  const [step, setStep] = useState(0)
  const [c, setC] = useState<CaseInfo>(() => { try { return { ...emptyCase, ...JSON.parse(localStorage.getItem('fw-case') || '{}') } } catch { return emptyCase } })
  const [ans, setAns] = useState<Ans>(() => { try { return JSON.parse(localStorage.getItem('fw-ans') || '{}') } catch { return {} } })
  const [ev, setEv] = useState<Evidence[]>([])
  const [picked, setPicked] = useState<RequestId[]>(() => { try { return JSON.parse(localStorage.getItem('fw-picked') || '[]') } catch { return [] } })
  const [busy, setBusy] = useState(false)
  useEffect(() => { try { localStorage.setItem('fw-picked', JSON.stringify(picked)) } catch { /* ignore */ } }, [picked])
  const [gl] = useState(webgl)
  const still = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  useEffect(() => { listEvidence().then(setEv).catch(() => {}) }, [])
  useEffect(() => { try { localStorage.setItem('fw-ans', JSON.stringify(ans)) } catch { /* private mode */ } }, [ans])
  useEffect(() => { try { localStorage.setItem('fw-case', JSON.stringify(c)) } catch { /* private mode */ } }, [c])
  const loadSample = async () => {
    if (busy) return
    setBusy(true)
    setC(SAMPLE_CASE); setAns(SAMPLE_ANS); setPicked(['reasons', 'review', 'human', 'systems', 'portable'])
    setEv(await loadSampleEvidence()); setBusy(false); go(0)
  }
  const wipe = async () => {
    if (!confirm('Erase all case details and evidence from this browser?')) return
    await clearEvidence(); setEv([]); setC(emptyCase); setAns({}); setPicked([]); go(0)
  }
  const go = (n: number) => { setStep(n); document.getElementById('app')?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' }) }

  return (
    <MotionConfig reducedMotion="user">
    <div className="mx-auto max-w-7xl px-4 pb-16">
      <header className="grid items-center gap-4 py-8 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.2, 0.9, 0.3, 1] }}>
          <p className="chip inline-block bg-sun">Free - private - no account</p>
          <h1 className="mt-4 text-5xl font-extrabold leading-[0.95] text-white md:text-7xl" style={{ textShadow: '4px 4px 0 #1a0b3d' }}>FairWork<br />Navigator</h1>
          <p className="mt-5 max-w-md text-xl font-bold text-white" style={{ textShadow: '2px 2px 0 #1a0b3d' }}>Got deactivated by an app? Know your rights, keep your proof, ask the right questions.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#app" className="btn bg-sun" onClick={() => setStep(0)}>Start the 60-second check</a>
            <a href="#how" className="btn bg-white">How it works</a>
          </div>
        </motion.div>
        <div className="h-[340px] md:h-[460px]" role="img" aria-label="A 3D compass pointing toward fair work">
          {gl ? <Suspense fallback={null}><Hero3D still={still} /></Suspense> : <div className="grid h-full place-items-center text-8xl">🧭</div>}
        </div>
      </header>

      <section id="how" className="grid gap-4 md:grid-cols-3" aria-label="How it works">
        {[['1', 'Understand', 'See which EU platform-work rights may apply to your case.', 'bg-sun'], ['2', 'Document', 'Keep dated evidence with a tamper-evident fingerprint, on your device only.', 'bg-mint'], ['3', 'Act', 'Generate a request for reasons and human review, and export a case pack.', 'bg-sky']].map(([n, t, d, bg]) => (
          <motion.div key={n} whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 30 }} viewport={{ once: true }} className={`card3d ${bg} p-5`}>
            <span className="grid h-12 w-12 place-items-center rounded-full border-[3px] border-ink bg-white font-display text-2xl font-extrabold">{n}</span>
            <h2 className="mt-3 text-2xl font-extrabold">{t}</h2><p className="mt-1 font-semibold">{d}</p>
          </motion.div>
        ))}
      </section>

      <section aria-label="Why now" className="mt-8 grid gap-4 md:grid-cols-3">
        {[[CalendarClock, '2 Dec 2026', 'Deadline for EU countries to put the Platform Work Directive into national law (Art. 29).', 'bg-white'],
          [Timer, '2 weeks', 'Time a platform has to answer a worker\'s review request in writing (Art. 11(2)).', 'bg-white'],
          [Globe2, '12 Jun 2026', 'ILO adopted Convention No. 193 on decent work in the platform economy. It binds only countries that ratify it.', 'bg-white']].map(([Icon, big, txt, bg]) => { const I = Icon as typeof CalendarClock; return (
          <div key={big as string} className={`card3d ${bg as string} flex items-center gap-4 p-4`}>
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-[3px] border-ink bg-tang"><I strokeWidth={2.6} /></span>
            <div><p className="font-display text-3xl font-extrabold leading-none text-grape">{big as string}</p><p className="mt-1 text-sm font-semibold">{txt as string}</p></div>
          </div>) })}
      </section>

      <div id="app" className="mt-10 grid scroll-mt-6 gap-6 lg:grid-cols-[290px_1fr]">
        <div className="order-2 lg:order-1"><Sidebar step={step} go={go} c={c} ans={ans} ev={ev} picked={picked} busy={busy} onSample={loadSample} onWipe={wipe} /></div>
        <main className="order-1 lg:order-2">
          <nav aria-label="Steps (mobile)" className="mb-3 flex gap-2 lg:hidden">
            {['Understand', 'Document', 'Act'].map((n, i) => (
              <button key={n} onClick={() => go(i)} aria-current={i === step ? 'step' : undefined} className={`chip flex-1 cursor-pointer ${i === step ? 'bg-ink text-white' : 'bg-white'}`}>{i + 1}. {n}</button>
            ))}
          </nav>
          <motion.div key={step} initial={{ opacity: 0, y: 20, rotateX: 6 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 0.45 }}>
            {step === 0 && <Scope c={c} setC={setC} ans={ans} setAns={setAns} next={() => go(1)} />}
            {step === 1 && <Vault ev={ev} setEv={setEv} next={() => go(2)} back={() => go(0)} />}
            {step === 2 && <Action c={c} setC={setC} ev={ev} ans={ans} picked={picked} setPicked={setPicked} back={() => go(1)} />}
          </motion.div>
        </main>
      </div>

      <footer className="mt-12 rounded-3xl border-[3px] border-ink bg-white p-5 text-sm font-semibold">
        <p>{DISCLAIMER}</p>
        <p className="mt-2">Sources: <a className="underline" href="https://eur-lex.europa.eu/eli/dir/2024/2831/oj/eng" target="_blank" rel="noreferrer">Directive (EU) 2024/2831</a>. Student hackathon prototype built for Code for Change. Demo cases use fictional data.</p>
      </footer>
    </div>
    </MotionConfig>
  )
}
