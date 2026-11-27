# FairWork Navigator - Test Report 2 (redesign)

Tester: independent QA. Date: 2026-11-27. Build: vite preview on :4173, headless Chrome (swiftshader).
Scripts and artefacts: /tmp/test2 (fw_t2_main.py, fw_t2_sample_timing.py, fw_t2_sticky.py, pack.pdf, pack.json, *.png).

## Results by check

| # | Check | Result | Evidence |
|---|-------|--------|----------|
| 1 | No errors, no h-scroll, screenshots, mobile chips | PASS | 0 page errors and 0 console errors at 1440x900 and 390x844 on all 3 steps. scrollWidth = viewport (1440 / 390). Mobile step chips at y=-602, form at y=-469 (chips above form), sidebar below. Screenshots look clean. Only warnings: `THREE.Clock deprecated` and swiftshader "GPU stall" (environment only). |
| 2 | Fictional case + reload | PASS (slow) | Country=Germany; 5 radios checked (yes/unsure/yes/yes/no); vault has 3 items: 2 PNGs with File SHA-256, 1 text record with entry fingerprint; 5 of 6 requests ticked. Ring reached 5/5 after 3.4 s, 3.5 s, 4.4 s (3 runs), so at exactly 3 s it showed 4/5 with "Evidence logged (0)". After reload: "Evidence logged (3)" and 5/5 at once, 5 radios still checked. |
| 3 | Erase my data | PARTIAL FAIL | Confirm accepted -> IndexedDB count 0, vault "Timeline (0)", country empty, 0 radios, name/platform/date/decision empty, survives reload. BUT ring shows **1/5**, not 0/5 (see D1). |
| 4 | Step 3 letter, PDF, JSON | PASS | Toggling requests changes the letter (1161 -> 1973 -> 1797 chars). PDF (2 pages, pdftotext): letter, "2. Scope check" with 5 indicators + YES/UNSURE/YES/YES/NO, 9 provisions each with eur-lex.europa.eu/eli/dir/2024/2831/oj/eng#art_N URL, 5 questions, evidence index with 2 file SHA-256 + 1 entry fingerprint. JSON parses; keys include scopeCheck (indicators, rights with url, questions); evidence has no `blob` key. |
| 5 | Sticky, Tab order, focus, radios | PASS | Aside `position: sticky`, stays at top=16 px while scrolling step 3. Tab order: hero links -> sidebar steps -> sample/erase -> form fields -> checkboxes -> letter -> Copy/PDF/JSON -> Back -> footer link. Every stop has a 4 px solid outline (one date sub-field reports none, it is Chrome's internal segment). ArrowRight on `ind-pay` moved to and selected "no"; chip shows a 4 px outline. |
| 6 | "Why now" facts | PARTIAL | See below. |

## Defects

**D1 - Erase leaves the ring at 1/5 (Medium).** Repro: load the fictional case, click "Erase my data", accept. Ring reads "Case pack 1 of 5"; "Requests chosen (2)" stays ticked. A fresh visit also starts at 1/5. That looks like data is left over, right after the user asked for everything to be erased.
Fix: in `wipe()` (and the initial state) set `picked` to `[]`, or leave the requests item out of the count until the decision is described.

**D2 - Request choice is not saved (Low).** Repro: load the sample (5 requests), reload. The sidebar shows "Requests chosen (2)" and step 3 has only the 2 defaults ticked, but the case and answers were restored.
Fix: keep `picked` in localStorage (`fw-picked`) like `fw-case`, and clear it in `wipe()`.

**D3 - Letter numbering follows click order (Low).** Repro: step 3, untick then retick the first request ("reasons"). It moves from item 1 to item 6 in the letter and the PDF, so the main request ends up last.
Fix: in `buildLetter`, order by the list: `REQUESTS.filter(r => picked.includes(r.id))`.

**D4 - Sample case loads slowly with no feedback (Low).** Repro: click "Try a fictional case". It takes 3.4-4.4 s here (loggedAt values are about 1.5 s apart because of canvas toBlob). During that time the ring shows 4/5 and "Evidence logged (0)", and a second click starts the load again.
Fix: disable the button and show "Loading sample..." until done, or ship the 2 PNGs as static assets and skip the canvas.

**D5 - Both sample files are named `sample-screenshot.png` (Nit).** The PDF evidence index lists two files with the same name. Fix: `suspension-notice.png` and `payment-statement.png`.

**D6 - On mobile the sample/erase buttons are at the very bottom (Nit).** The sidebar is `order-2`, so on 390 px "Try a fictional case" comes after the whole form. Fix (optional): repeat a small "Try a fictional case" link under the mobile step chips.

**D7 - Console warning `THREE.Clock` deprecated (Nit).** Fix: use `THREE.Timer` or ignore it.

## Content accuracy ("Why now" tiles)

- **ILO C193 adopted June 2026: supported.** Search results include an HRW item dated 2026-06-12 ("ILO adopts landmark treaty on gig work"), a Eurofound entry titled "Adoption of ILO Convention No 193, 12 June 2026" and the ILO "Convention No. 193" record-of-decisions page.
- **"406 to 8 votes": NOT VERIFIED.** WebFetch hit its usage limit, and the egress proxy blocked curl to hrw.org, ilo.org, eurofound and eur-lex (403), so no page text could be read. Search results do not show the count. Before the demo, check the ILO record-of-decisions page and add the abstention number, or change the tile to "Adopted 12 June 2026".
- **2 Dec 2026 (Art. 29) and two weeks to reply to a review request (Art. 11(2)): not checked live** (EUR-Lex blocked). Both match the tester's own knowledge of Directive (EU) 2024/2831 (Art. 29(1) transposition by 2 December 2026; Art. 11(2) "without undue delay and in any event within two weeks"). Low risk, but confirm on EUR-Lex.

Verdict: CONDITIONAL PASS - the core flows, exports, accessibility and layout work; fix D1-D3 and confirm the 406-8 vote count before submitting.
