# orange chowk · people app redesign

The redesign of the orange chowk people app, screen by screen. Claude and GPT both work here, and Ayush decides.

## read first, in this order

1. [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md): the rules, tokens, components, dust and copy we work to, and where things stand. It is the source of truth.
2. [reference/current-app/README.md](reference/current-app/README.md): **the current app we're building on**: the demo, its card, pills, dust drawings, screenshots and critique. Don't reinvent what's there.
3. [docs/SCREEN_INVENTORY.md](docs/SCREEN_INVENTORY.md): all 66 screens and states, in the order we design them.
4. [FOR_GPT.md](FOR_GPT.md): how GPT hands work back (one zip, laid out like this repo, uploaded as it is).
5. [docs/orange-chowk-people-app-architecture.md](docs/orange-chowk-people-app-architecture.md) and [docs/orange-chowk-design-language.md](docs/orange-chowk-design-language.md): the founder's documents (10 dec). They govern product, access, pricing and the design language.

## what's where

| path | what |
|---|---|
| `DESIGN_SYSTEM.md` | the working design system |
| `system/tokens.css` | colours, type, space, motion and shared components; every screen links it |
| `system/fonts/` | Outfit (open font licence), weights 300–500 |
| `system/dust.js` | a small stand-in dust engine for laying out screens |
| `dust/orange-chowk-dust.html` | **the real dust engine** (dust studies 01); we take only the dust from it |
| `0.1-first-encounter/` … | one folder per screen, named by its inventory number; options a, b, c… and a `shots/` folder |
| `index.html` | a list of every screen and option |
| `docs/` | the founder's documents and the screen inventory |
| `reference/current-app/` | the app before the redesign: working demo, design language, 222 screenshots, critique |

## how to look at it

Open a terminal in this folder and start a local server:

```
python3 -m http.server 8767
```

Then open http://localhost:8767 on the phone simulator (iPhone 17, 402×874) or in a browser at phone width. Every screen is plain HTML, CSS and JS, with no build step.

## how we work together

- **One screen at a time, in inventory order.** For each screen, make options in a new folder (`0.2-landing/a-….html`, `b-…`), each built only from `system/`. Ayush picks or asks for a mix, and we iterate.
- **Never edit another option in place.** Add a new letter instead (d, e…), so every iteration stays visible.
- **The system grows, it doesn't fork.** If a screen needs something more than one screen will use (a colour, a component, a dust form), add it to `system/` and describe it in `DESIGN_SYSTEM.md` in the same commit.
- **Decisions go into `DESIGN_SYSTEM.md` §12 ("where we are")**, with the date and who decided. Ayush's decisions win over anything older.
- **GPT's work arrives as zips.** Ayush uploads each zip straight to `main`, without unzipping it.
- **Claude, at the start of every session:**
  1. `git pull`
  2. `python3 -I tools/sort-inbox.py`, to look first
  3. `python3 -I tools/sort-inbox.py --go`
  4. Read `inbox/done/<zip>/GPT_NOTES.md`, add the options to `index.html`, fold any system change into `DESIGN_SYSTEM.md`, then commit ("sort gpt zip: …") and push.
- **Commits.** One plain sentence saying what changed, e.g. "0.2 landing: options a–c".

## rules that never bend

- No real personal data, keys or passwords in this repo. Sample names only (Aanya, Dev), labelled as samples.
- All orange chowk copy is in lowercase. People's and companies' names keep their own spelling.
- Never invent a quote, a shared history or a reason for a decision about a real person or studio.
- Check every screen on a phone (402×874 and 360×640): nothing overlaps, contrast is at least 4.5:1, reduced motion works, and every gesture has a visible button too.
