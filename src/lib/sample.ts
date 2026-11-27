import { addEvidence, clearEvidence, listEvidence, type Evidence } from './db'
import type { CaseInfo } from './letters'
import type { Ans } from './summary'

export const SAMPLE_CASE: CaseInfo = {
  name: 'Alex Courier (fictional)', platform: 'DeliverNow (fictional platform)', country: 'Germany',
  workType: 'Food delivery courier', incident: 'suspension', decisionDate: '2026-11-20',
  decision: 'My account was suspended without a reason. The app showed a short automated message and I can no longer accept orders. I had no warning and could not reach a person.',
}
export const SAMPLE_ANS: Ans = { pay: 'yes', conduct: 'unsure', monitor: 'yes', schedule: 'yes', clients: 'no' }

function png(name: string, lines: string[], bg: string): Promise<File> {
  const c = document.createElement('canvas'); c.width = 640; c.height = 300
  const g = c.getContext('2d')!
  g.fillStyle = bg; g.fillRect(0, 0, 640, 300)
  g.fillStyle = '#1a0b3d'; g.font = 'bold 26px sans-serif'
  lines.forEach((t, i) => { g.font = i === 0 ? 'bold 30px sans-serif' : '22px sans-serif'; g.fillText(t, 28, 70 + i * 52) })
  return new Promise((res) => c.toBlob((b) => res(new File([b!], name, { type: 'image/png' })), 'image/png'))
}

export async function loadSampleEvidence(): Promise<Evidence[]> {
  await clearEvidence()
  await addEvidence({ kind: 'notification', title: 'Suspension notice in the app', occurredAt: '2026-11-20T09:12', note: 'Automated message, no reason given.', file: await png('sample-suspension-notice.png', ['Account suspended', 'Reason: policy review', 'Contact: none available'], '#ffd23f') })
  await addEvidence({ kind: 'payment', title: 'Weekly payment statement', occurredAt: '2026-11-18T18:00', note: 'Shows last paid week.', file: await png('sample-payment-statement.png', ['Weekly payment', 'Week 46: paid', 'Week 47: pending'], '#2ee6a6') })
  await addEvidence({ kind: 'support', title: 'Support chat, no human reply', occurredAt: '2026-11-20T10:05', note: 'Bot replies only.', file: null })
  return listEvidence()
}
