# Recorded browser runs

All runs use retries=0. Earlier failures and incomplete attempts remain visible. Focused confirmations do not change the original result.

## Latest source confirmation

| Project | Result | Passed / planned |
| --- | --- | --- |
| core | passed | 11/11 |
| firefox | passed | 11/11 |
| small-screen | passed | 11/11 |
| webkit | passed | 11/11 |

## All retained runs

| Run | Outcome | Completed / planned | Passed | Failed / other |
| --- | --- | --- | --- | --- |
| confirmation-core-results.json | passed | 11/11 | 11 | {} |
| confirmation-firefox-results.json | passed | 11/11 | 11 | {} |
| confirmation-small-screen-results.json | passed | 11/11 | 11 | {} |
| confirmation-webkit-results.json | passed | 11/11 | 11 | {} |
| discovery-results.json | failed | 8/8 | 1 | {"failed":7} |
| expanded-discovery-results.json | failed | 10/10 | 8 | {"failed":2} |
| expanded-repair-results.json | passed | 5/5 | 5 | {} |
| final-core-results.json | passed | 24/24 | 24 | {} |
| final-firefox-results.json | passed | 24/24 | 24 | {} |
| final-small-screen-results.json | passed | 24/24 | 24 | {} |
| final-webkit-results.json | failed | 24/24 | 15 | {"failed":9} |
| layers-after-results.json | passed | 8/8 | 8 | {} |
| layers-before-results.json | failed | 2/2 | 0 | {"failed":2} |
| repair-1-results.json | failed | 8/8 | 3 | {"failed":5} |
| repair-2-results.json | failed | 4/4 | 1 | {"failed":3} |
| repair-3-results.json | passed | 8/8 | 8 | {} |
| trace-probe-results.json | failed | 3/3 | 0 | {"failed":3} |
| webkit-gap-repair-results.json | failed | 6/6 | 3 | {"failed":3} |
| webkit-input-probe-results.json | failed | 4/4 | 3 | {"failed":1} |
| webkit-owned-preview-results.json | passed | 6/6 | 6 | {} |

## Focused matrix

The final headed projects each select 18 new cross-surface scenarios and 6 related existing regressions. Browser logs record exact engine versions. Source verification and static/unit logs are separate evidence. See REPORT-EN.md for procedures and limits.

### final-webkit-results.json: retained failures

- nested editor to parent transfers exactly once and remains editable
- canvas block into fused-note: actual block stays visible and insertion is previewed between peers
- note editor to passive fused-note previews a real slot and transfers once
- live note editor to live note editor transfers selected content once
- live fused-note editor to live fused-note editor transfers selected content once
- canvas fused-note stays above note while targeting its editor
- canvas fused-note stays above fused-note while targeting its editor
- canvas note stays above note while targeting its editor
- canvas note stays above fused-note while targeting its editor
