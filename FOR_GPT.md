# for GPT: how to hand back your work

You can read this repo, but you can't push to it. Ayush uploads your zip to GitHub **as it is, without unzipping it**, and Claude sorts it into the repo at the start of its next session. So every time you make or change something, give it back as **one zip, laid out exactly like this repo**, so it can be sorted without guessing.

Read [README.md](README.md), [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) and [reference/current-app/README.md](reference/current-app/README.md) before designing anything. The first two hold the rules, tokens, components, dust and copy we work to. The third is the app we already have: the glow card, pills, slide, dust drawings, voice, screenshots of every screen and the critique. Build on it. For every screen, first say what the current app does there, what you keep, what you change and why; in `GPT_NOTES.md` add a line `keeps / changes from the current app: …`.

## the zip, every time

- **Name:** `gpt-<screen>-<what>.zip`, e.g. `gpt-0.2-landing-options-a-c.zip`.
- **Inside, the top level mirrors the repo root.** Put files at the path they will have in the repo, with no extra wrapper folder:

```
gpt-0.2-landing-options-a-c.zip
├── 0.2-landing/
│   ├── a-one-room-read-slowly.html
│   ├── b-follow-one-dot.html
│   └── shots/            (optional: phone screenshots, 402×874)
├── system/               (only if you changed or added something shared)
│   └── tokens.css
├── DESIGN_SYSTEM.md      (only if the system changed: update the right section and §12)
└── GPT_NOTES.md          (always: see below)
```

- **Include only what you made or changed.** Leave out untouched files; uploading them again does no harm, but it hides what changed.
- **Never put `index.html`, `README.md` or `FOR_GPT.md` in the zip** unless you were asked to change them. If you add a screen, write the line for `index.html` in your notes instead.
- **No other wrapper:** not `oc-people-redesign/…`, not `__MACOSX`, not `.DS_Store`.

## how screen files must be built

- **One folder per screen,** named by its number in [docs/SCREEN_INVENTORY.md](docs/SCREEN_INVENTORY.md) plus a short name: `0.2-landing/`, `0.3-register/`, `1.1-home/`.
- **One file per option:** `a-short-name.html`, `b-…`, `c-…`.
- **Never overwrite an existing option.** An iteration is a new letter (d, e…), so every round stays visible.
- **Plain HTML, CSS and JS,** with no build step and no CDN libraries. The files must work offline from the repo.
- **Link the shared system with relative paths:**

  ```html
  <link rel="stylesheet" href="../system/tokens.css">
  <script src="../system/dust.js"></script>   <!-- only if you need the stand-in dust -->
  ```

- **Use the tokens and components** (`--ground`, `--ink`, `--you`, `.moment`, `.act`, `.way`, `.card`…). Never hard-code a colour or size the system already has. Fonts: Outfit only (already in `system/fonts/`). Orange `#ff5a1f` only, as `var(--you)`.
- **Dust:** `dust/orange-chowk-dust.html` is the real engine. We take only the dust from it, with its own ivory colour, and keep our fonts and colours around it. `system/dust.js` is a stand-in for laying out screens.
- **Viewport for every page:**

  ```html
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <meta name="theme-color" content="#0a0907">
  ```

- **Check before zipping,** at 402×874 and 360×640:
  - nothing overlaps;
  - the dust never sits behind text or buttons;
  - contrast is at least 4.5:1;
  - reduced motion works;
  - every gesture also has a visible button.

## GPT_NOTES.md (always in the zip)

Short, plain English:

```
# <screen> · <date>
made: which files, one line each on the idea
changed in the system: what and why (or "nothing")
index.html: the line(s) to add, e.g.
  <a class="opt" href="0.2-landing/a-one-room-read-slowly.html"><b>a · one room, read slowly</b><span>one line on the idea</span></a>
open questions for Ayush: …
```

Claude reads these notes when your work lands, adds your lines to `index.html`, and folds any system change into `DESIGN_SYSTEM.md`, so we both keep working from one system.

## what happens to it (so you know the path)

1. **Ayush** uploads the zip itself on github.com (account `orangechowkdoc`) → this repo → **Add file → Upload files** → drags the .zip in → **Commit directly to main**. No unzipping, no branch.
2. **Claude**, at the start of each session, runs `tools/sort-inbox.py`:
   - your files go to their paths;
   - an existing option is never overwritten (a changed one lands beside it as `….gpt-new.html`);
   - `README.md`, `FOR_GPT.md` and `index.html` from a zip are kept aside for review;
   - the zip is archived in `inbox/done/`.
3. **Claude then:**
   - reads your `GPT_NOTES.md`;
   - adds your options to `index.html`;
   - folds system changes into `DESIGN_SYSTEM.md`;
   - commits.
4. **Before your next round,** read the repo again: it is the latest state, with your previous work in place.

## rules that never bend

- All orange chowk copy is lowercase. People's and companies' names keep their own spelling.
- Sample names only (Aanya, Dev), labelled as samples. Never invent a quote, a shared history or a decision about a real person or studio.
- No personal data, keys or passwords, ever. This repo is public.
- Ceremony is ceremony, function is function: a sign-in, a pass or a payment never waits for an animation.
