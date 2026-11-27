import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bell, Banknote, MessageSquare, Star, Paperclip, Fingerprint, Trash2 } from 'lucide-react'

const KICON = { notification: Bell, payment: Banknote, support: MessageSquare, rating: Star, other: Paperclip } as const
import { addEvidence, clearEvidence, deleteEvidence, KINDS, listEvidence, type Evidence, type Kind } from '../lib/db'

export default function Vault({ ev, setEv, next, back }: { ev: Evidence[]; setEv: (e: Evidence[]) => void; next: () => void; back: () => void }) {
  const [kind, setKind] = useState<Kind>('notification')
  const [title, setTitle] = useState('')
  const [when, setWhen] = useState('')
  const [note, setNote] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [busy, setBusy] = useState(false)
  const [fileKey, setFileKey] = useState(0)
  const [err, setErr] = useState('')
  useEffect(() => { listEvidence().then(setEv).catch(() => setErr('Could not open local storage in this browser.')) }, [setEv])

  async function add() {
    if (!title.trim()) { setErr('Give the item a short title.'); return }
    setBusy(true); setErr('')
    try {
      await addEvidence({ kind, title: title.trim(), occurredAt: when, note, file })
      setEv(await listEvidence())
      setTitle(''); setNote(''); setFile(null); setWhen(''); setFileKey((k) => k + 1)
    } catch { setErr('Could not save this item.') } finally { setBusy(false) }
  }
  return (
    <section aria-labelledby="s2" className="card3d bg-mint p-6 md:p-8">
      <p className="chip inline-block bg-white">Step 2 of 3 - Document</p>
      <h2 id="s2" className="mt-3 text-3xl md:text-4xl font-extrabold">Build your evidence vault</h2>
      <p className="mt-1 font-semibold">Everything stays in this browser. Nothing is uploaded. Each file gets a SHA-256 fingerprint so you can show it was not changed after you logged it.</p>

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <label className="font-bold">Type
          <select className="field mt-1" value={kind} onChange={(e) => setKind(e.target.value as Kind)}>
            {KINDS.map((k) => <option key={k.id} value={k.id}>{k.label}</option>)}
          </select>
        </label>
        <label className="font-bold">When did it happen?
          <input type="datetime-local" className="field mt-1" value={when} onChange={(e) => setWhen(e.target.value)} />
        </label>
        <label className="font-bold md:col-span-2">Short title
          <input className="field mt-1" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Suspension notice from the app" />
        </label>
        <label className="font-bold md:col-span-2">Notes (what it shows)
          <textarea className="field mt-1" rows={2} value={note} onChange={(e) => setNote(e.target.value)} />
        </label>
        <label className="font-bold md:col-span-2">Screenshot or file (optional)
          <input key={fileKey} type="file" className="field mt-1" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
        </label>
      </div>
      {err && <p role="alert" className="mt-3 font-bold text-ink">! {err}</p>}
      <div className="mt-4"><button className="btn bg-sun" onClick={add} disabled={busy}>{busy ? 'Saving...' : 'Add to vault'}</button></div>

      <h3 className="mt-8 font-display text-2xl font-extrabold">Timeline ({ev.length})</h3>
      {ev.length === 0 ? <p className="mt-2 font-semibold">Nothing yet. Add the notice, a payment statement and any support chat.</p> : (
        <ol className="mt-3 grid gap-3 border-l-[4px] border-ink pl-4">
          <AnimatePresence initial={false}>{ev.map((e) => { const KI = KICON[e.kind]; return (
            <motion.li layout initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, scale: 0.9 }} key={e.id} className="relative rounded-2xl border-[3px] border-ink bg-white p-4">
              <span className="absolute -left-[27px] top-5 h-4 w-4 rounded-full border-[3px] border-ink bg-hot" aria-hidden="true" />
              <div className="flex flex-wrap items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-xl border-[3px] border-ink bg-sky"><KI size={18} strokeWidth={2.8} /></span><span className="chip bg-sky">{KINDS.find((k) => k.id === e.kind)?.label}</span>
                <span className="text-sm font-bold">{e.occurredAt ? e.occurredAt.replace('T', ' ') : 'date not set'}</span>
              </div>
              <p className="mt-1 font-display text-lg font-extrabold">{e.title}</p>
              {e.note && <p className="text-sm">{e.note}</p>}
              {e.fileName && <p className="text-sm font-semibold">File: {e.fileName}</p>}
              <p className="mt-1 flex items-start gap-1 break-all font-mono text-xs"><Fingerprint size={14} className="mt-0.5 shrink-0" />{e.fileName ? 'File SHA-256' : 'Entry fingerprint (text record)'} {e.sha256}</p>
              <button className="mt-2 inline-flex items-center gap-1 text-sm font-bold underline" onClick={async () => { if (!confirm('Remove this item from the vault?')) return; await deleteEvidence(e.id); setEv(await listEvidence()) }}>< Trash2 size={14} /> Remove</button>
            </motion.li>
          ) })}</AnimatePresence>
        </ol>
      )}
      <div className="mt-6 flex flex-wrap justify-between gap-3">
        <button className="btn bg-white" onClick={back}>Back</button>
        <div className="flex gap-3">
          {ev.length > 0 && <button className="btn bg-white" onClick={async () => { if (confirm('Delete all evidence from this browser?')) { await clearEvidence(); setEv([]) } }}>Delete all</button>}
          <button className="btn bg-coral" onClick={next}>Next: take action</button>
        </div>
      </div>
    </section>
  )
}
