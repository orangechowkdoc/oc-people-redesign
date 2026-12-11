# Tokens: what the rules say vs what the code uses (phase 1, read-only)

Written 10 dec 2026 with the design-tokens skill, in read mode: no token file in the code was created or changed. The skill would normally write a `tokens.css`; that waits until Ayush settles the clashes below (Gate 1) and approves Phase 4.

## Where tokens live today

| source | side | notes |
|---|---|---|
| `claude/styles.css` | team (OS) | the token file. Byte-identical copies in `app/public/kit/styles.css` and `os/public/door/styles.css` (checked by md5, 10 dec). Dark only: no light theme. |
| `landing/public/guest.css` | guest pages | a hand-made subset of styles.css (same colour and easing values today) |
| `app-one.html` `:root` | people app (demo) | its own tokens, inline: `--verm`, `--title`, `--sec`, `--faint`, `--g`, `--t-title`, `--soft`, `--glide`; dark and light |
| `claude/pages/oc-people.js` | people app engine | colours as constants (`CREAM`, `VERM`, `AMB`), `MORPH=2400`, reduced motion (`RM`). Identical copy in `people-app/public/`. |
| `claude/dot-engine.js` | both | identical in `reference/`, `app/public/kit/`, `os/public/door/`; **the landing copy differs** (`landing/public/dot-engine.js`) |
| `dust-layer.js` | both | identical in all four places |

Nothing stops these copies drifting (BUILD_MAP says the kit "fixes it"; it hasn't yet). The people app does not read `styles.css` at all.

## Agreements (safe to make one token each)

| token | value | used by |
|---|---|---|
| ground | `#000` | all |
| cream (titles, dust) | `#FFF6EE` / `255,246,238` | all |
| vermilion | `#FF5A1F` | all (dark) |
| secondary text | `rgba(244,238,232,0.56)` | all |
| faint text | `rgba(244,238,232,0.32)` | all |
| card corner | `46px` | both cards |
| card side inset on phone | `8px` | both |

## Disagreements

| # | what | team side (styles.css, DESIGN.md, AGENTS §4, START_HERE) | people side (TYPE.md, LAYOUT.md, demo) | note |
|---|---|---|---|---|
| T1 | **title size** | AGENTS §4 (25 nov, "a rule for every screen we make"): headline ~22px on a 390 phone, 28 at most | 30px | the newest written rule for "every screen" and the newest people-side rule disagree by 8px |
| T2 | **body size** | AGENTS §4: 13px, line-height 1.6+ | 17px, 1.5 | |
| T3 | **weights** | DESIGN.md: 400 and 500 only; styles.css titles 400 | TYPE.md: 300 and 500 only, "no 400"; AGENTS: headline 300 | three different weight rules |
| T4 | **smallest type** | styles.css `.mono` 10px; START_HERE 10px; AGENTS meta 11px | "nothing below 13px" | |
| T5 | **mono face** | Geist Mono for one metadata line per screen | not loaded anywhere in the demo; APP_STORY: "one typeface (Outfit)" | the kickoff lists "Outfit + Geist Mono" as a hard rule |
| T6 | **extra sizes in the demo** | | TYPE.md allows 30/17/13 (+24 for card numbers); the demo also uses 15 (dotted pill) and 20 (section titles in the card); 16 is the hidden code field (stops iOS zooming) and 11 a debug overlay, both fine | drift inside the people side itself |
| T7 | **easing** | `--ease cubic-bezier(.32,.72,0,1)` (iOS sheet curve), `--arc` | `--soft cubic-bezier(.4,0,.2,1)`, `--glide (.65,0,.35,1)`; the engine uses exponential approach | no shared motion token |
| T8 | **durations** | quick 220 · move 540 · travel 900 · settle 380 · grow 620 ms; opening under 1.5 s | morph 2400 ms; card 0.9 s; moments ~3 s held; opening ~3.4 s | the opening rule (≤1.5 s, START_HERE and SITEMAP) vs the demo's 3.4 s |
| T9 | **light theme** | "planned, not designed"; styles.css has none | built: paper `#F6F3EF`, ink `#16120F`, vermilion `#E5480F` | the only light palette is the demo's |
| T10 | **buttons** | hollow pill `.calm` (40px, cream ring) + filled vermilion `.confirm` on desktop | slide (58px capsule) + dotted pill (15px, 1.3px dotted) | AGENTS §4: "no filled/pill buttons", the only pill is the small translucent "send my request →" |
| T11 | **picture size** | hero box 207px on phone | home 230 (LAYOUT.md); APP_MAP §2 says the home chowk was cut to "HH 118" | check which the demo uses (Phase 2) |
| T12 | **amber** | `--accent-glow rgba(255,110,40,.95)`; card gradient stops `#E8410F → #B92C08 → #4A1407` | `AMB 255,154,74` for the light's core | two different "hot" colours for light |
| T13 | **orange card** | the card is filled with the vermilion gradient (`--card-grad`), or ash when quiet | the card is black inside with only an edge of light | same name, two looks |

## What a single token file would need (for Phase 3/4, after Gate 1)

One `tokens.css` read by the demo, the kit and the guest pages, so nothing is copied by hand:
- colour: ground, cream, sec, faint, line, vermilion (+ paper variants), one "hot" core value;
- type: one family token (Outfit, Youth later), the agreed size set (T1–T6), two weights, the mono token only if T5 keeps it;
- layout: the 342 column, 416 card column, 24 gutter, 56 air above the card, gap minimums 16/32/56, card corner 46, inset 8;
- motion: morph 2400, card 900, one easing family, the reduced-motion values;
- both themes, dark first (the skill's rule; dark is the design here).
