# Devpost text (draft - fill after live link is final)

**Project name:** FairWork Navigator
**Tagline (≤60 chars):** Know your rights, keep your proof, ask the right questions.

## Inspiration
Delivery riders, drivers and online workers are managed by apps that can suspend an account or cut pay with little or no explanation. In the EU, the Platform Work Directive (2024/2831) gives workers rights to written reasons, human review and human decision-making, and countries must put it into national law by 2 December 2026. But few workers know these rights exist or how to use them. Regulators elsewhere are also looking at how platforms set worker pay (for example the US FTC's October 2026 inquiry, and the ILO's new platform-work Convention No. 193).

## What it does
A free, private web app in three steps:
1. **Understand** - pick your country and what happened; see which Directive rights may be relevant, in plain language, each linked to the official text. Five control indicators are shown as things to note, never as a legal verdict or a score.
2. **Document** - build a dated evidence vault. Each file gets a SHA-256 fingerprint computed in the browser, and everything stays on your device.
3. **Act** - generate a request for written reasons, human review (2-week reply), confirmation that a human took the decision, information on the automated systems, GDPR access and data portability. Export a PDF or JSON case pack to share with a union, worker organisation or adviser.

## How we built it
React, Vite and Tailwind; three.js (react-three-fiber) for the 3D compass; framer-motion; IndexedDB for local storage; WebCrypto for hashing; jsPDF for export. There is no backend, no account and no AI API, so private evidence never leaves the device. The legal logic is a rule table checked against the EUR-Lex text, not a language model, so the app cannot invent legal references.

## Challenges
Staying accurate. We read the Directive articles directly, found that several secondary summaries cite the wrong article numbers (for example, the human-decision rule is Art. 10(5) and portability is Art. 9(6)), and designed the app to avoid verdicts. National law varies and is still being adopted, so the app says what the Directive says and tells people to ask a local organisation what applies today.

## Accomplishments
A tool that is useful in under a minute, works offline-first, and keeps the worker in control of their own data.

## What we learned
The hard part of rights tools is not writing letters; it is helping people organise credible evidence and understand scope honestly.

## What's next
Country-specific modules as laws are adopted, more languages, and testing the workflow with worker organisations. We have not tested with real workers yet; the demo uses a fictional case.

## Built with
react, typescript, vite, tailwindcss, three.js, react-three-fiber, framer-motion, indexeddb, webcrypto, jspdf, github-pages

## Try it / links
- Live: https://shahriarsharif406.github.io/fairwork-navigator/
- Code: https://github.com/shahriarsharif406/fairwork-navigator
- Video: (YouTube URL, after approval)

## Additional info (disclosures)
Information tool, not legal advice. Solo student project built during the hackathon period. Built with AI coding assistance (Claude). Demo data is fictional.

## Image captions (after live link approval)
1. Home: "FairWork Navigator - a 3D compass guides workers through three steps."
2. Step 1: "Which rights might apply? Plain language, linked to the law."
3. Step 2: "Evidence vault with SHA-256 fingerprints, stored only on your device."
4. Step 3: "A ready request for reasons and human review, exported as a case pack."
