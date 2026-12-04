# Beta 02 — CS-E, CS-C, CS-B, CS-A results

Date 2026-12-04 · Branch `dev` (uncommitted on top of `ee0f506`) · Windows 11
Engines: Playwright Chromium 151, WebKit 26.5, Firefox 153 · Contracts: Node 24 (Vite-bundled)
CS-D (folder autosave) is reported separately in [CS-D-REPORT.md](CS-D-REPORT.md).

## Summary

| Case study | Tickets | Tests | Result | Defects fixed |
|---|---|---|---|---|
| CS-E Backup & restore | SCRUM-171–174, SCRUM-63 | `beta02-cs-e-backup.spec.ts` (2 × 3 engines) | **6/6** | 4 |
| CS-C Media & links | SCRUM-146–148 | `beta02-cs-c-media.spec.ts` (3 × 3 engines) | **9/9** | 9 (4 UI, 1 security) |
| CS-B Files | SCRUM-140–145 | `beta02-cs-b-files.spec.ts` (4 × 3 engines) + `scripts/delimited.spec.ts` (9) | **12/12 + 9/9** | 3 |
| CS-A Tables & columns | SCRUM-30/31 (131–139) | `beta02-cs-a-tables.spec.ts` (3 × 3 engines) + existing `editor-scale.spec.ts` | **9/9** | 1 |
| SCRUM-60 heavy-table typing | — | production benchmark, 3 runs | **Not measurable here** (see below) | — |

## CS-E — "New laptop, restore everything"

Format **v2** now carries the local AI conversations (SCRUM-63 / 174 decision: *included*).

| Criterion | Result |
|---|---|
| 171: all cards, links and file bytes in the backup | PASS (bytes compared exactly) |
| 171: export states what is excluded | PASS: "…and your AI conversations… does not include your sign-in or the folder connection." |
| 172: clean profile reproduces graph + exact bytes | PASS (second isolated browser profile) |
| 172: replaced only after confirmation | PASS: Cancel changes nothing; the question names what's inside ("3 cards, 1 file, 2 AI conversations") |
| 173: malformed / future / damaged refused first | PASS for 8 cases (not JSON, truncated, foreign, version 999, no version, bad card, bad base64, bad chat): refused **before** any question, "Nothing was changed" |
| 174 / 63: conversations round-trip with ownership | PASS: merge by id; an unrelated local chat is kept; a newer local copy wins; another account's chat keeps its owner and stays hidden from the guest |
| 63: no auth token in the backup | PASS (planted token absent) · v1 graph-only backups still restore |

Defects fixed: (1) restore accepted malformed cards and missing versions and loaded them;
(2) asset bytes were written before the file was fully validated; (3) the "replace your canvas?"
question was asked before the file was even read; (4) profile errors went through the sign-in
error mapper, so a restore message containing "invalid" or "rate" showed "That email and password
do not match."

## CS-C — "Moodboard with links"

| Criterion | Result |
|---|---|
| 146: stored images decode and open full screen | PASS (natural size checked in the viewer) |
| 146: broken / missing / unreachable media recoverable, no script | PASS: each states its problem on a solid surface |
| 147: embeds resolve kind + metadata | PASS (YouTube, Spotify, plain page; offline routes) |
| 147: unsafe schemes / failed third party contained | PASS: `javascript:` bookmark opens nothing; iframe sandboxed; embed URLs are https |
| 148: alignment and size persist; stored picture unchanged | PASS (SHA-256 identical after resize + reload) |
| 148: gallery focal point honoured | PASS (after fix) |

Defects fixed:
1. **Security:** the bookmark card opened its raw URL with `window.open`, so a pasted or imported
   `javascript:` link could run with the app's origin. It now opens only http(s) URLs.
2. **Gallery focal point ignored in the reader preview:** unselected boards cropped from the
   centre, then jumped on selection.
3. **Undecodable video showed a silent black player.** Images and videos now say they can't be
   shown or played.
4. **Failure messages were see-through** over overlapping cards (media classes forced a
   transparent background).
5. **The expand button sat on top of the failure text.**
6. **Full-screen viewer rendered `<img src="">`** while resolving the file, which re-requests the page.
   It now shows a loader, with Download and Open disabled until ready.
7. **WebKit logged an error on every embed** (`allow-presentation` sandbox flag).
8. UI: the canvas media node used a 12px corner while the media used 32px. That left dark corner
   slivers and a double, mismatched selection ring; it's now one ring on the media radius.
9. UI: the viewer header let the app's top bar ghost through; the "Canvas" breadcrumb had no edge
   over cards; the passive "▶Video" fallback was see-through and unspaced; the link fallback button
   hardcoded white-on-white colours for the light theme.

## CS-B — "Drop my files in"

| Criterion | Result |
|---|---|
| 140: picker, drop, paste store bytes by reference, no base64 | PASS (paste skipped on Firefox: synthetic paste carries no files there; recorded) |
| 141: >100 MiB refused | PASS (existing F5) · 141: storage full keeps graph and files | PASS |
| 142: real viewer · unknown type safe fallback | PASS (existing F2 + new) |
| 143: peek / rail · identity across surfaces and reload | PASS (existing F3/F4 + new) |
| 144: quoted CSV fields · embedded separators/newlines | PASS (9 contracts + rendered sheet) |
| 145: rename persists · download is byte-exact | PASS (existing F7 + new) |

Defects fixed in the CSV parser: (1) Excel's byte-order mark became part of the first header;
(2) a quoted multi-line field made the viewer claim "1 more row" that didn't exist; (3) past the
500-row cap the hidden-row count was wrong for multi-line fields.

## CS-A — "Plan a trip in a table"

| Criterion | Result |
|---|---|
| 131 exact text / trailing space · 134 stable columns · 135 literal delimiters · 136 scroll | PASS (existing `editor-scale.spec.ts`) |
| 132: insert/delete rows and columns, no shifted values | PASS |
| 133: Tab / Shift+Tab keep typing; Tab on last cell grows; survives reload | PASS |
| 137: removing a populated column warns with a count; Cancel keeps; Undo restores | PASS (after fix) |
| 138: editing one column keeps siblings and nested assets | PASS |

Defect fixed: **removing a column silently deleted everything in it.** It now asks
("Remove this column and the 2 blocks in it? You can undo this with Ctrl+Z."); empty columns go
without a question.

## SCRUM-60 — not measurable in this environment

The production benchmark ran (3 runs, 99 samples each) and its **functional** checks passed
(typing, save, reload, verified content). The timing is invalid: input-to-second-frame p95
≈ 1.8 s with means of 673–1462 ms. That's the signature of the browser throttling animation
frames in a background window, not editor cost. The 50 ms gate must be measured on a visible,
focused browser window. SCRUM-60 stays open.

## Found along the way (outside Beta 02)

* **Connecting two cards by dragging was broken.** The source dot lived inside the card's inert
  content under the interaction overlay. It's now rendered by the interaction layer; in far-zoom
  overview it stays an edge anchor but isn't grabbable. B8/B8b green.
* Pre-existing canvas failures N1/N2/B9/G3 → **SCRUM-245** (Beta 03).
