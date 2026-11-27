# FairWork Navigator - Independent Test Report (2026-11-27)

Build: `dist/` served by `vite preview` on :4173. Chrome via Python Playwright (swiftshader). Scripts and screenshots: `/tmp/test/t1.py..t5.py`, `*.png`, `pack.pdf`, `pack.json`. No src/config files were edited.

## Results

| # | Area | Result | Evidence |
|---|------|--------|----------|
| 1 | Load, console, layout 1366x900 + 390x844 | PASS (minor notes) | 0 console errors/pageerrors (only THREE.Clock deprecation + swiftshader GPU-stall warnings). scrollWidth == innerWidth at both sizes; no element right edge beyond viewport. Screenshots desk-top.png, mob-full.png reviewed. |
| 2 | Step 1 Scope | PASS | Germany: "Art. 1(3)" text present, 8 rights cards, every "Read the law (EUR-Lex)" link -> eur-lex ELI URL with `#art_N`. "Outside the EU": not-covered message, 0 cards. All 15 radio chips toggle (aria-checked moves within each group). No "you are an employee", "probability", "score", "%", "likely" anywhere; only "You noted N of 5 ... There is no pass mark". |
| 3 | Step 2 Vault | PASS with 1 major defect | ev.txt: app SHA-256 `607e440c...9dea` == `sha256sum`. Item without file saved. Order: undated, 2026-10-01, 2026-11-20 (sorted). Reload -> 3 items persist (IndexedDB). Remove -> 2. Delete all (confirm) -> 0, still 0 after reload. Empty title -> role=alert "Give the item a short title." |
| 4 | Step 3 Action + exports | PASS with 1 major defect | Letter updates live; default list = reasons/review/human; after toggling (+portable, -human) list is exactly 1 reasons, 2 review, 3 portable. Copy: clipboard == letter, "Copied!" shown. PDF: valid PDF 1.3, 2 pages; pdftotext contains full letter, ENDMARKER and all 150 chars of an unbroken URL (wrapped, not cut), both evidence hashes. JSON: valid, keys generatedBy/generatedAt/disclaimer/note/case/evidence/letter; no `blob` key, no file bytes. |
| 5 | Keyboard + contrast | PARTIAL (major focus-ring issue) | Every control reachable by Tab in logical order; Space/Enter operate radio chips. Contrast below. |
| 6 | Reduced motion / no WebGL | PASS (minor note) | `--disable-gpu --disable-webgl`: getContext('webgl') false, 0 canvases, compass emoji fallback rendered (nowebgl.png), vault add works, 0 errors. Reduced-motion: R3F frameloop 'demand', Float speed 0, CSS transitions killed. |
| 7 | Legal accuracy | PASS with minor wording issues | No legal verdicts; Art 1(3), 5, 9, 9(6), 10(5), 11(1), 11(2), 18, 21, 22 summaries consistent with the verified facts. Issues listed below. |

Contrast (WCAG 2.x): ink #1a0b3d on #ffd23f 12.55:1, on #2ee6a6 11.20:1, on #4cc9f0 9.42:1, on #ff5d73 6.10:1, on white 18.12:1, white on ink chip 18.12:1 - all AA/AAA. White headline on gradient: vs #6a2cf5 6.38, #e4217a 4.38, but vs #ff8a3d 2.35 and #4cc9f0 1.92 (orange/sky radial areas). The 4px/2px ink text-shadow outlines the glyphs, so it is legible in screenshots, but the raw ratio fails where the sky radial sits behind the left edge of the H1/subtitle.

## Defects

**D1 MAJOR - PDF garbles non-Latin-1 characters (names, platform, description).**
Repro: Step 3, name `Łukasz Dvořák-Ștefănescu`, Download PDF. pdftotext shows "Aukasz DvoYák-tefnescu". JSON is correct. Polish, Czech, Romanian, Baltic, Greek, Bulgarian workers get a corrupted signature/description in a document meant for a platform or adviser.
Fix: embed a Unicode TTF in jsPDF (`addFileToVFS` + `addFont`, e.g. Inter or Noto Sans with Latin Ext + Greek + Cyrillic) and use it for all text.

**D2 MAJOR - File input not cleared after "Add to vault"; next item silently saved without the file shown.**
Repro: Step 2, add item with ev.txt -> input still displays "ev.txt" (`files.length == 1`) while React state `file` is null. Add a second item: the user sees the file selected, but the item is saved with no file and a metadata-only hash.
Fix: reset the input (`ref.current.value = ''` or change a `key` on the input) after a successful add.

**D3 MAJOR - Focus indicator on non-`.btn` buttons is the thin 1px browser default.**
Repro: Tab to step nav chips, the yes/no/unsure chips, or "Remove". Computed outline "auto 1px"; in kb-chip.png the focused "unsure" chip is barely distinguishable on white; the dark selected chip shows no visible ring. `.btn:focus-visible` rule does not cover `.chip` or plain buttons.
Fix: add `button:focus-visible, [role=radio]:focus-visible { outline: 4px solid #1a0b3d; outline-offset: 3px }` (white outline on the dark selected chip / nav over gradient).

**D4 MINOR - Radio chips are not a real radio pattern.** 15 separate Tab stops, Arrow keys do not move between options (tested). Fix: native `<input type=radio>` styled as chips, or roving tabindex + arrow handling.

**D5 MINOR - Letter request "Confirm a human took the decision" is pre-checked for every incident and is worded only for account restriction/suspension.** With incident "Pay cut" or "Rating", the letter still says "the decision to restrict, suspend or end my account". Art. 10(5) card is hidden for "rating" but the request stays. Fix: preselect requests by incident; reword to "the decision described above" and keep "or any decision of equivalent detriment".

**D6 MINOR - "Human review" label for Art. 11(2).** Card title "Human review within two weeks", request label and How-it-works card say "human review"; Art. 11(2) is a right to request review with a written reply within two weeks (human oversight is Art. 10). Fix: "Review and written reply within two weeks".

**D7 MINOR - Letter grammar/edge cases.** Default yields "I work through your platform in Germany as Delivery / ride-hailing." With country "Outside the EU" it reads "in Outside the EU". Fix: "doing delivery / ride-hailing work"; omit country when not an EU state.

**D8 MINOR - Hard-coded, unverifiable status claim.** DISCLAIMER and Scope say national law "as of 27 Nov 2026, was not fully in force in most countries" / "most had not fully done so". Not in the verified facts and will go stale on 2 Dec 2026. Fix: "may not yet be in force in your country - check with a local organisation", or cite a source with a date.

**D9 MINOR - Art. 5 card wording.** "For relationships that started earlier it applies only from 2 December 2026" - "earlier" than what is unclear. Fix: "For contractual relationships already running on 2 December 2026, it applies only from that date."

**D10 MINOR - "free of charge" in the portability request** (letter, Art. 9(6)) is not among the verified facts. Either confirm it in the Art. 9(6) text or drop it.

**D11 MINOR - Metadata-only hash labelled like a file fingerprint.** Items without a file show "SHA-256 ..." computed over title|date|note|loggedAt, so the user cannot reproduce it. Fix: label as "Record ID (no file attached)" or omit.

**D12 MINOR - Undated items sort to the top of the "chronological" timeline and PDF index.** Fix: sort undated items last and flag them "date not set - add one".

**D13 MINOR - "Remove" deletes evidence instantly, with no confirm or undo.** Risky for a stressed user. Fix: confirm, or a 5 s Undo toast.

**D14 MINOR - Framer Motion animations ignore prefers-reduced-motion.** Hero fade/slide, How-it-works cards and step transitions (rotateX) still animate. The CSS media rule does not affect them. Fix: wrap the app in `<MotionConfig reducedMotion="user">`.

**D15 MINOR - Mobile: the "What happened?" select truncates options** ("Account suspended or ended - E..."). Fix: shorter option labels; show the hint below the select.

**D16 MINOR - Indicator answers are not persisted** (case is in localStorage, `ans` is not), so they reset on reload. Also the "Art. 18, 22" card links only to Art. 18. Fix: persist `ans`; add a second link to Art. 22.

Not verified: that the EUR-Lex `#art_N` anchors land on the exact article (no outbound network check); the ELA/EURES guide content.

Verdict: functionally solid and legally careful; fix D1-D3 (PDF Unicode, file-input reset, focus rings) before submission.
