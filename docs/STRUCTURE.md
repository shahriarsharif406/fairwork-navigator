# FairWork Navigator - structure

Flow: Understand -> Document -> Act -> Export (single page app, no backend, no accounts).

| Module | What it does | Tech |
|---|---|---|
| 1 Scope Check | Country/work type/incident + 5 control indicators (from ELA guide, NOT Directive text). Shows which Directive articles may be relevant. No verdict, no score. | rule table in `src/data/rules.ts` |
| 2 Evidence Vault | Add notices, payment statements, chats, ratings. SHA-256 fingerprint of each file in the browser. Chronological timeline. Stored only in IndexedDB on the device. | idb, WebCrypto |
| 3 Action Pack | Pick requests (reasons, human review, human decision check, system info, GDPR access, portability). Builds letter + evidence index. | `src/lib/letters.ts` |
| Export | PDF case pack + JSON. | jsPDF |

Principles: no legal verdict; no AI by default; no private data leaves the device; every legal point links to EUR-Lex; the Directive applies to platform work performed in the Union (Art. 1(3)).

Verified text (EUR-Lex 2024/2831, read 27 Nov 2026): Art 5(1),(6); 9(1),(3),(6); 10(5); 11(1)-(2); 18; 20; 21; 22.
