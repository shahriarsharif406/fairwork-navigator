import regularUrl from '../assets/fonts/DejaVuSans.ttf?url'
import boldUrl from '../assets/fonts/DejaVuSans-Bold.ttf?url'
import type { Evidence } from './db'
import { KINDS } from './db'
import type { CaseInfo } from './letters'
import { DISCLAIMER } from '../data/rules'
import type { ScopeSummary } from './summary'

const kindLabel = (k: string) => KINDS.find((x) => x.id === k)?.label ?? k

export function downloadBlob(name: string, blob: Blob) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 2000)
}

export function exportJson(c: CaseInfo, ev: Evidence[], letter: string, scope: ScopeSummary) {
  const data = {
    generatedBy: 'FairWork Navigator',
    generatedAt: new Date().toISOString(),
    disclaimer: DISCLAIMER,
    note: 'SHA-256 values are fingerprints computed on the device when the item was logged. They show a file is unchanged since then; they are not a trusted timestamp.',
    case: c,
    scopeCheck: { note: 'Indicators are signs to note, not a legal test or result.', ...scope },
    evidence: ev.map(({ blob: _b, ...rest }) => rest),
    letter,
  }
  downloadBlob('fairwork-case-pack.json', new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
}

async function b64(url: string) {
  const buf = new Uint8Array(await (await fetch(url)).arrayBuffer())
  let s = ''
  for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode(...buf.subarray(i, i + 0x8000))
  return btoa(s)
}

export async function exportPdf(_c: CaseInfo, ev: Evidence[], letter: string, scope: ScopeSummary) {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'pt', format: 'a4' })
  doc.addFileToVFS('DejaVuSans.ttf', await b64(regularUrl)); doc.addFont('DejaVuSans.ttf', 'DejaVu', 'normal')
  doc.addFileToVFS('DejaVuSans-Bold.ttf', await b64(boldUrl)); doc.addFont('DejaVuSans-Bold.ttf', 'DejaVu', 'bold')
  const W = doc.internal.pageSize.getWidth() - 100
  let y = 60
  const ensure = (h: number) => { if (y + h > 790) { doc.addPage(); y = 60 } }
  const write = (t: string, size = 10.5, bold = false, gap = 4) => {
    doc.setFont('DejaVu', bold ? 'bold' : 'normal'); doc.setFontSize(size)
    for (const line of doc.splitTextToSize(t, W) as string[]) { ensure(size + 3); doc.text(line, 50, y); y += size + 3 }
    y += gap
  }
  write('Case pack', 22, true, 2)
  write(`FairWork Navigator - generated ${new Date().toISOString().slice(0, 10)}`, 9, false, 10)
  write('1. Request letter', 14, true)
  write(letter, 10.5)
  y += 8
  write('2. Scope check (indicators, not a legal test)', 14, true)
  write(`Country: ${scope.country}. ${scope.coveredByDirective ? 'The Directive covers platform work performed in the Union (Art. 1(3)).' : 'The EU Directive covers platform work performed in the Union; other rules may apply where you work.'}  Situation: ${scope.incident}.`, 10)
  scope.indicators.forEach((i) => write(`- ${i.question}  ${i.answer.toUpperCase()}`, 9.5, false, 1))
  y += 6
  write('Provisions that may be relevant (with sources)', 12, true)
  scope.rights.forEach((r) => { write(`${r.art}: ${r.title}`, 10, true, 0); write(r.url, 8, false, 3) })
  y += 6
  write('Questions to put to the platform', 12, true)
  scope.questions.forEach((q, i) => write(`${i + 1}. ${q}`, 9.5, false, 1))
  y += 8
  write('3. Evidence index (chronological)', 14, true)
  if (!ev.length) write('No evidence items logged.')
  ev.forEach((e, i) => {
    write(`${i + 1}. ${e.title}  [${kindLabel(e.kind)}]`, 10.5, true, 1)
    write(`Happened: ${e.occurredAt || 'n/a'}   Logged on device: ${e.loggedAt}`, 9, false, 1)
    if (e.fileName) write(`File: ${e.fileName} (${e.fileSize ?? 0} bytes)`, 9, false, 1)
    write(`${e.fileName ? 'File SHA-256' : 'Entry fingerprint (text record)'}: ${e.sha256}`, 8, false, 1)
    if (e.note) write(`Note: ${e.note}`, 9.5, false, 6)
  })
  y += 6
  write('Notes', 12, true)
  write('SHA-256 values are fingerprints computed on the device when the item was logged. They show a file is unchanged since then; they are not a trusted timestamp.', 9)
  write(DISCLAIMER, 9)
  doc.save('fairwork-case-pack.pdf')
}
