import { openDB } from 'idb'

export type Kind = 'notification' | 'payment' | 'support' | 'rating' | 'other'
export const KINDS: { id: Kind; label: string }[] = [
  { id: 'notification', label: 'Notification / email' },
  { id: 'payment', label: 'Payment statement' },
  { id: 'support', label: 'Support chat' },
  { id: 'rating', label: 'Rating / job history' },
  { id: 'other', label: 'Other' },
]

export interface Evidence {
  id: string
  kind: Kind
  title: string
  occurredAt: string
  note: string
  loggedAt: string
  fileName?: string
  fileType?: string
  fileSize?: number
  sha256: string
  blob?: Blob
}

const dbp = () =>
  openDB('fairwork', 1, { upgrade(db) { db.createObjectStore('evidence', { keyPath: 'id' }) } })

export async function sha256Hex(buf: ArrayBuffer): Promise<string> {
  const d = await crypto.subtle.digest('SHA-256', buf)
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

export async function addEvidence(
  input: { kind: Kind; title: string; occurredAt: string; note: string; file?: File | null },
): Promise<Evidence> {
  const loggedAt = new Date().toISOString()
  let sha: string
  if (input.file) sha = await sha256Hex(await input.file.arrayBuffer())
  else sha = await sha256Hex(new TextEncoder().encode(`${input.title}|${input.occurredAt}|${input.note}|${loggedAt}`).buffer as ArrayBuffer)
  const ev: Evidence = {
    id: crypto.randomUUID(), kind: input.kind, title: input.title, occurredAt: input.occurredAt,
    note: input.note, loggedAt, sha256: sha,
    ...(input.file ? { fileName: input.file.name, fileType: input.file.type, fileSize: input.file.size, blob: input.file } : {}),
  }
  await (await dbp()).put('evidence', ev)
  return ev
}

export async function listEvidence(): Promise<Evidence[]> {
  const all: Evidence[] = await (await dbp()).getAll('evidence')
  const key = (e: Evidence) => e.occurredAt || '9999'
  return all.sort((a, b) => key(a).localeCompare(key(b)) || a.loggedAt.localeCompare(b.loggedAt))
}
export async function deleteEvidence(id: string) { await (await dbp()).delete('evidence', id) }
export async function clearEvidence() { await (await dbp()).clear('evidence') }
