import { INDICATORS, INCIDENTS, RIGHTS, EU27, type IncidentId } from '../data/rules'
import type { CaseInfo } from './letters'

export type Ans = Record<string, 'yes' | 'no' | 'unsure' | undefined>

export const QUESTIONS: Record<IncidentId, string[]> = {
  suspension: [
    'Was this decision taken or supported by an automated system?',
    'Was it taken by a human being? Who is my contact person to discuss it?',
    'What are the specific facts and reasons for the decision? Please give them in writing.',
    'Which data about me was used, and where can I see it?',
    'How do I ask for a review, and by when will I get a written reply?',
  ],
  pay: [
    'How was my pay for these tasks calculated? Which data or rules were used?',
    'Was the change decided or supported by an automated system?',
    'Why was a payment refused or reduced? Please give the reasons in writing.',
    'How do I ask for a review, and by when will I get a written reply?',
  ],
  rating: [
    'How was my rating or task allocation decided, and which data was used?',
    'Is an automated monitoring or decision system involved?',
    'Can I get an explanation and a contact person to discuss it?',
    'How do I ask for a review of the decision?',
  ],
  other: [
    'Which automated systems affected this decision?',
    'What are the reasons for it? Please give them in writing.',
    'Who is my contact person, and how do I ask for a review?',
  ],
}

export interface ScopeSummary {
  country: string
  coveredByDirective: boolean
  incident: string
  indicators: { question: string; answer: string }[]
  rights: { art: string; title: string; url: string }[]
  questions: string[]
}

export function buildScopeSummary(c: CaseInfo, ans: Ans): ScopeSummary {
  const inc = c.incident as IncidentId
  return {
    country: c.country || 'not chosen',
    coveredByDirective: EU27.includes(c.country),
    incident: INCIDENTS.find((i) => i.id === inc)?.label ?? c.incident,
    indicators: INDICATORS.map((i) => ({ question: i.q, answer: ans[i.id] ?? 'not answered' })),
    rights: RIGHTS.filter((r) => r.for === 'all' || r.for.includes(inc)).map((r) => ({ art: r.art, title: r.title, url: r.url })),
    questions: QUESTIONS[inc] ?? QUESTIONS.other,
  }
}
