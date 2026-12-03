# digidaw — reference map

## Niche reference
Duolingo (gamified micro-learning). Mechanics researched via third-party breakdowns (blakecrosley.com design guide, Duolingo blog "Duolingo 101", deconstructoroffun.com, DEV "why gamification works and when it doesn't", arXiv 2203.16175 on gamification misuse).

| Duolingo mechanic | digidaw | Why |
|---|---|---|
| Learning path of units → lesson nodes | Kept: 4 units × 3 lessons, zigzag nodes (done / current / locked) | Core structure, gives a clear "next step" |
| Short lessons, instant feedback | Kept: 4 questions, explanation after every answer | Learning, not just scoring |
| Wrong answers come back later | Kept: missed question re-queued at end | Same as Duolingo, no punishment |
| XP + daily goal | Kept: 10 XP + 2 per first-try correct; goal 10/20/30 | |
| Streak | Kept, gentle: resets silently, no guilt copy | Brief says avoid worry |
| Badges/achievements | Kept: 5 general + 1 per unit | |
| Hearts (lose on mistakes) | **Dropped** | Fear of being wrong; brief says no anxiety |
| Leagues / leaderboards | **Dropped** | No real other users; competitive pressure |
| Gems shop / paywall | **Dropped** | Out of scope |

Finance features added for the SMA audience: savings goals (Nabung), weekly allowance log split Kebutuhan/Keinginan (Uang saku), money glossary.

## Code reused (actual code, not redrawn)
| Source | What | Where in digidaw |
|---|---|---|
| Hub `prompt-clean-dashboard-kit` — Vertix `vx-` set | floating pill top bar, card, balance + 2 buttons, wallets grid, metric tiles with hot tile, spending-limit meter, icon rail | top bar, Nabung balance card + goals, Profil/results tiles, daily-goal + allowance meters, bottom nav (rail turned horizontal) |
| Same kit — Wink `wk-seg`, `wk-row`, `wk-advice` | segmented control, label/number list, advice card | XP goal / type pickers, records + badges lists, tips + lesson feedback |
| Same kit — Relink `rl-day` | day pills | "Minggu ini" savings days |
| `design/components/snappy-slider` (port of hub `prompt-snappy-slider`) | range + presets + number entry, copied unchanged | target amount in "Target baru" |
| `design/components/accordion` (port of hub `prompt-accordion`) | native details accordion, copied unchanged | Kamus uang |

Kit CSS was copied with its values; only widths/heights were re-set for 375–480px (kit is fixed 1440).

## Built new (no library match)
- Lesson path nodes (round 3D buttons). Closest kit piece is the `vx-rail` round button; enlarged and given done/current/locked states.
- Lesson option buttons and feedback states (green/red), using kit tokens.

## Interaction states
- Buttons: hover darken, :active scale .97, :focus-visible orange ring, disabled .4.
- Nodes: press-down (translateY 4px, shadow collapses).
- Meter fill animates width .5s; all motion off under prefers-reduced-motion.
- Sheets: Escape and backdrop tap close modal sheets; lesson exit asks to confirm only if progress exists.

## Round 2 direction (user request 2026-11-20): Duolingo-style UI + original mascots
User asked for the app to look like Duolingo and for unique Duolingo-style cartoon mascots instead of emoji.
- Researched: Duolingo blog "Shape language: Duolingo's art style" (few vector shapes, round/bouncy/bright, exaggerated features, clear silhouettes) and third-party design-system summaries (white canvas, chunky bottom-shadow buttons, bold rounded type, 2px borders).
- Applied as a visual language only. NOT copied: Duo the owl or any Duolingo character, logo, Feather font, exact screens. Brand colour stays digidaw orange; Nunito stands in for a rounded display face.
- Mascots (characters.js, hand-built SVG, 5 expressions each: happy/think/cheer/oops/wink):
  Dawi (piggy bank, main guide, encouraging), Koko (gold coin, hyper), Dompi (wallet with glasses, careful), Gembok (padlock guard with star badge, serious). One per unit; lesson mascot changes face on answer (think → cheer/oops).
- Fluent emoji PNGs from round 1 removed.
- Preview sheet: design/mascots.html.

## Round 3 (2026-11-20): motion, hub micro-interactions, tools
- duolingo.com observed (not cloned): /learn needs login and redirects to the landing page, so the path itself could not be inspected. Measured on the landing CTA: 12px radius, colour layer on ::before with a 4px solid bottom shadow, 700 15px, letter-spacing .8px, 50px tall. Hero characters animate with Lottie (idle motion), copied here only as an idea: CSS breathe loop on mascots.
- Hub micro-interactions used (Kinetics, ~/design-library/_shared/sources/kinetics/effects.json, CSS copied into motion.css): #2 Number Counter (XP in top bar, tool totals), #10 Like Burst (particles on correct answer and lesson complete), #12 Push Button (60ms press), #16 Quantity Stepper (latte audit), #56 Elastic Progress (all bars), #64 Success Check (correct-answer icon draws itself), #102 Error Shake (wrong answer, scam red flag). All off under prefers-reduced-motion.
- New tab Alat: Anggaran 50/30/20 (reuses hub snappy-slider), Audit latte factor (prices are editable examples, totals computed only), Cek pinjol dan penipuan (8 red-flag questions). OJK facts used, checked 2026-11-20: Kontak OJK 157, WhatsApp 081-157-157-157, legal P2P lenders may only access camera, microphone and location. A "18+ only" claim was left out because no source confirmed it.
- Mascot images: design/mascot-prompts.md; set USE_IMAGES in characters.js once PNGs exist.
