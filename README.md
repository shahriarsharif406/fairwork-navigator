# FairWork Navigator

Free, private tool for platform workers (riders, drivers, online workers) who face an unexplained deactivation, pay cut or other automated decision.
Built for the **Code for Change** student hackathon.

**Understand -> Document -> Act**

1. **Scope check** - which parts of the EU Platform Work Directive (EU) 2024/2831 may be relevant, with links to EUR-Lex. No legal verdict, no score.
2. **Evidence vault** - dated evidence with a SHA-256 fingerprint computed in the browser. Stored only in IndexedDB on your device.
3. **Action pack** - request for written reasons, human review (2-week reply), confirmation that a human took the decision, system information, GDPR access and data portability. Export as PDF or JSON.

## Principles
- Not legal advice; never states employment status.
- No account, no backend, no upload, no AI API.
- Every legal point is source-linked. The Directive covers platform work performed in the Union (Art. 1(3)).
- SHA-256 shows a file is unchanged since it was logged on the device. It is not a trusted timestamp.

## Run
```
npm install
npm run dev
npm run build
```
React + Vite + Tailwind, three.js (react-three-fiber), framer-motion, jsPDF, idb.

All demo cases use fictional data.
