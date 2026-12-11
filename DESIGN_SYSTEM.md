# orange chowk · people app · design system (working, 11 dec 2026)

One file you can hand to another designer or AI so it can carry on the redesign. It holds the design rules we are working to, the tokens and components built so far, the dust, the copy rules, and where the screen-by-screen work stands. Everything here is a working study: the founder (Ayush) decides, and these values can still change.

Sources it is distilled from: the 10 dec architecture (`docs/orange-chowk-people-app-architecture.md`), the design language and dictionary (`docs/orange-chowk-design-language.md`), the dust engine (`dust/orange-chowk-dust.html`) and the screen studies in this repo. Where an older rule disagrees with these, these win.

---

## 1 · what we are designing

**orange chowk** is an invite-only creative community in India (jaipur, delhi, mumbai; 85+ gatherings). Its main gathering is **real talk**: a studio hosts, the founder tells how the work was really made, then the whole room (about 50 people) joins the conversation. No stage, no panel, no audience.

**the people app** is a web app (installable, feels like an app; ios and android later) for the creatives themselves. It is their first handshake with orange chowk.

- **Three tabs.** **home** is the world of orange chowk: the shelf, gatherings across cities, a real talk story, and the pass one tap away. **pulse** is our voice, the directory, say hello, the inbox and shared knowledge. **you** is identity, seats, rooms, your people, notes, membership and whatsapp circles.
- **Who's who** (never shown as labels to the person):
  - **registered**: anyone with a basic profile, unscreened, made with an email code.
  - **insider**: someone we have met at an offline gathering.
  - **member**: paid ₹1,200 for one year; renewal is by choice.
- **The gathering flow.** ask for a seat → we read it → accepted or "not this time" (shown quietly, in the app only, never mailed) → hold my seat · ₹{fee} → you're in → pass → door → the room stays under you.
- **The feel.** Calm, generous negative space, never a tech page, never confusing. Think of a quiet studio at night, not a ticket desk.

## 2 · the organising idea

> every dot is a creative. the orange one is you.

Think of recognising someone across a courtyard: you see the whole gathering, then one person comes into focus. Every screen is built on that shift of attention. The dust is the people. One orange point is you, or the one thing that matters to you right now.

## 3 · the ten rules we design by

1. **Choose the composition by what the person is trying to do** (§4). One journey can pass through several.
2. **Ceremony is ceremony, function is function.** Moments may take their time. Tasks never wait for a moment. A sign-in, a pass or a payment is never behind an animation.
3. **Motion follows intent** (§6). Every animation can be interrupted, and a tap is accepted while the dust is still moving.
4. **Orange is attention, not decoration.** You, a threshold, a consequential action, something waiting for you. Never two oranges competing. The meaning is also carried by words or shape, never by colour alone.
5. **The canvas never holds a control.** Text and buttons are real HTML on top of the dust. If the dust fails, the screen still works.
6. **Negative space.** About a third of every screen stays empty. Nothing touches the edges, nothing overlaps, and text never sits on busy dust.
7. **Every gesture has a visible alternative.** Touch the dot, or tap "touch the orange one", which is a button. Swipe, or there is a labelled button.
8. **The bottom card has three states**: action, explore, resting (§8).
9. **Write like the person who opened the studio door** (§10). Lowercase, specific, honest, never a ticket desk.
10. **One ecosystem.** Every screen reuses the same tokens, components and dust forms. A new screen adds to the system and never forks it.

## 4 · five compositions

| composition | what gets the space | used for |
|---|---|---|
| **moment** (M) | one gesture, a formation, a few words; time to land | first welcome, acceptance, the handshake, you're in |
| **exploration** (E) | one invitation into the wider world, plus an obvious way to see what else is here | home, the shelf, upcoming gatherings |
| **utility** (U) | the task first; input, result, price or pass always in view | pulse search, applications, register, checkout, the door, the pass |
| **collection** (C) | scan names, dates and small cues; keep the place on return | your rooms, your people, saved things |
| **reading** (R) | a comfortable column of type; the dust settles at the edges; artwork in full colour | real talk stories, letters, the landing story |

## 5 · colour, type, space (tokens)

Dark first. Light mode follows from the same token names later; colours are named by purpose, not by value.

| token | value | purpose |
|---|---|---|
| `--ground` | `#0a0907` | warm near-black, the night of the chowk |
| `--lift` | `#13110e` | the card, one step up |
| `--ink` | `#f2eee5` | warm ivory: titles, names, the dust |
| `--soft` | `#b9b2a8` | secondary text (~9:1 on ground) |
| `--quiet` | `#8c867d` | hints and meta (~5.3:1); nothing goes dimmer than this |
| `--line` | `#2e2a25` | hairlines |
| `--line-strong` | `#4a453e` | outlines of controls |
| `--you` | `#ff5a1f` | vermilion: your dot and what is waiting for you |
| `--you-soft` | `rgba(255,90,31,.16)` | its glow |

**Type.** One family: **Outfit** (Google Fonts, weights 300 / 400 / 500), standing in for the licensed face. It is light by default.

| token | value | use |
|---|---|---|
| `--t-moment` | `clamp(30px, 8.6vw, 38px)`, weight 300, tracking −.035em, line-height 1.12 | a moment's line; the important word can go to 500 |
| `--t-title` | 26px, tracking −.025em | a screen's title |
| `--t-body` | 17px, line-height 1.5 | reading and actions |
| `--t-small` | 14px | meta and hints |

- Use `text-wrap: balance` on moment lines.
- Contrast is ≥ 4.5:1 for all text.
- No eyebrow kickers: no small uppercase labels above titles.

**Space.** `--s1 6 · --s2 12 · --s3 20 · --s4 32 · --s5 52 · --s6 84` (px). The gutter is 24px. Groups are tight and the gaps between groups are generous.

**Touch and shape.**
- Tap targets are at least 48px.
- The card radius is 30px (top corners only).
- Pills are fully rounded.

**Phone first.** The reference device is iPhone 17 (402×874 pt) in Safari, which has its URL bar at the bottom. Respect `env(safe-area-inset-*)`, and never put a control where the Safari bar sits.

## 6 · motion

| intent | duration | for |
|---|---|---|
| ceremonial | ~2.8 s | a mark taking shape, the first welcome, the chowk forming |
| exploratory | ~1.2 s | a formation opening into content, a room forming after a touch |
| functional | ≤ 0.32–0.4 s | tabs, back, cards, returning to results; a ready pass shows **immediately** |

- **Easing.** `--ease-out: cubic-bezier(.16,1,.3,1)` for UI. Dust uses a soft in-out cubic.
- **Interrupting.** A second tap or "skip" lands the formation at once. When someone changes direction, the particles carry on from where they are now and never jump.
- **Feedback.** Contact gives visible feedback (a ripple from the finger, or a press state at scale .98).
- **Reduced motion.** Forms land instantly, with no drift and no ripples. The still composition keeps the full meaning.
- **Performance.** Animate transform and opacity only, with no live blur. The dust pauses when the page is hidden.

## 7 · the dust (our material)

A particle is a person. Close up you can follow one point; from far away the relationships draw the space. It never shows a real headcount, a directory or a live location.

**Symbolic forms** (each must read when still):
- **the chowk**: a square in plan. Double walls, an entrance in the middle of each side, four paths going out, and a sparse courtyard floor. It is the community.
- **the room**: a ring of people with you taking a place in it. It is a gathering.
- **the arch**: a threshold. You're in; the pass.
- **the horizon**: the ground of the chowk seen from where you stand, as rows opening towards you. It is a calm ground under text.
- **the plaza**: an even, loosely jittered grid, like people standing around a square (not stars). It is the resting state before something forms.
- **field**: scattered across the screen.
- **gather**: everyone drawn loosely to a centre (a breath).

**How it behaves.**
- **Spatial**: your point has a place among the others.
- **Responsive**: a touch moves the nearby group and it settles back (ripple ~1.6 s).
- **Transformative**: a shared field becomes an individual mark (the handshake, later).

**Rendering.**
- Dust is warm ivory, with dot sizes of about 0.55–2px and random opacity of .28–.83.
- Idle drift is ±1.1px.
- You are drawn as a 4.2px vermilion dot with a soft radial glow that breathes.
- Device pixel ratio is capped at 2.

**The engine: `dust/orange-chowk-dust.html` ("dust studies 01").** This is the real one; share this file with anyone working on the dust. It is a single HTML file with no libraries:
- **How it draws.** A `dustField(canvas, N)` function renders a true 3D point cloud on a 2D canvas. Light builds up per pixel (a warm ivory lookup table), on a dark ground with a soft vignette.
- **How many points.** 25,600 points on a good phone. It steps down by itself to 12,800 and then 6,500 when frames run slow.
- **Fallback.** It drops to a still JPEG for each study if anything fails.
- **The three studies, each with a gesture and a button alternative:**
  1. **the chowk**: four sets of six stepped terraces, stairs into the centre, a gate on each of the four axes, and you at the centre. Drag to turn it and look through another entrance ("turn the chowk"). Line: "every dot, a creative."
  2. **the room**: a circle of folded filaments with the centre left free, and your orange point taking a place in it. Touch sends a ripple ("send a ripple"). Line: "we make room for each other."
  3. **your mark**: draw one line and it repeats six times around your orange point ("try a line", "save mark"). Line: "and this one is you."
- **Motion and control.** Studies blend into each other over about 1.9 s. Pause and play are there, reduced motion is respected, and the arrow keys change study.
- **What we take from it: the dust only** (decided by Ayush, 11 dec). The dust's own colour (warm ivory points) stays as the engine draws it. Everything around the dust (fonts, the orange, text colours, buttons) is ours: **Outfit**, **`#ff5a1f`** and the tokens in §5. The engine's DM Sans and `#ff8134` stay inside the study file and are not used on screens.

**Stand-in for screen studies: `system/dust.js`.** This is a small 2D engine we used only to lay out screens quickly (forms: chowk, room, arch, horizon, plaza, field, gather; you = particle 0). It does **not** replace the engine above. When a screen is chosen, its dust is rebuilt on `orange-chowk-dust.html`'s renderer.

```js
const d = Dust(canvas, {n: 1400, seed: 17});
d.place('plaza', {box: {cx, cy, r}});
d.form('chowk', {intent: 'ceremony', box: {cx, cy, r}, from: 'centre', stagger: .4});
d.ripple(x, y, power); d.youAt(x, y); d.showYou(true|false)
```

## 8 · components (shared, `system/tokens.css`)

| class | what it is | rule |
|---|---|---|
| `.dust` | fixed full-screen canvas under everything | `pointer-events: none`; never holds a control |
| `.moment` | a moment's line, 300 weight; `b` at 500 for the one word that matters | few words, room to land |
| `.sub` | secondary line in `--soft` | one thought |
| `.meta` | small line in `--quiet` | hints, dates, "been here before? sign in" |
| `.act` | **primary action**: full width, 56px tall, outlined pill (1px `--line-strong`), ink text, press = scale .98 | one commitment per screen; orange is not spent on it by default; can carry a thin arrow icon, left-aligned text |
| `.way` | **the quiet way**: an underlined text link naming its destination | e.g. "explore gatherings and stories" |
| `.card` | **bottom card** on `--lift` with a top hairline and 30px top radius; slides up (`.on`) | three states: **action** (one commitment, its cost beside it) · **explore** (names the destination: "rooms · your people · notes") · **resting** (recedes while reading, no filler line). On keyboard open, the field, its action and any error stay visible. |
| `.skip` | top-right "skip" for ceremonies | always present while a ceremony runs |
| `.mark-word` | "orange chowk" top-left, small, `--soft` | the only logo for now |

**The glow card is the incumbent.** Before the redesign, the card was black inside with vermilion glowing in from the edges (inset `#E8410F` / `#B92C08`, radius ~46). Ayush loved it and made it the default. The plain `.card` above is a study. The glow card is a strong candidate for the **action** state, so show both when it matters. See `reference/current-app/`.

**Not used:** filled "continue" buttons, gradients, photos as decoration, avatars with initials, red for errors (errors are plain lowercase text), dashboards, progress percentages, badges.

## 9 · the first visit (rules from the design language)

- **The landing tells our story; the app becomes their story.** Start with a real detail from a room: what a creative brought to it, what someone took away, where the conversation went next.
- **Actions.** "join orange chowk" (the application / registration), "welcome home" (the route into home), and "explore gatherings and stories" when the destination is unclear. A returning visitor can act at once ("been here before? sign in").
- **The dust introduction** is short and skippable, and the first touch teaches the first gesture.
- **Links.** A gathering or article link opens straight on its destination. Long public stories stay readable from a shared link.
- **Back.** Respect browser history, the back gesture, ordinary scrolling and direct links. Going back returns to the same item and scroll position. Never make anyone navigate a 3D scene to reach their pass.

## 10 · voice and copy

- **Case.** Everything is lowercase. People's names, company names and whatever people type keep their own spelling and capitals (Aanya, NorBlack NorWhite, Khoj).
- **Verbs.** Lead with a verb that says what will happen. They mean different things: **apply** = ask to be considered · **join** = take up an available place · **enter** = step into something already open · **rsvp** = answer a real invitation.
- **Money.** Let a welcome be personal and a receipt be exact: amount, term, next step and restriction come before commitment ("hold my seat · ₹{fee}" / "seats can't be cancelled or transferred.").
- **Honesty.** Never invent shared history, a note from the founder or a reason for a decision. Sample content is labelled as sample.
- **Read it back.** Can the person tell what happens next, what it costs, who will see it, and whether they can change their mind? If a line needs two readings, rewrite it.

**Dictionary.**

| word | means |
|---|---|
| gathering | what someone can attend; real talk is one kind |
| seat / pass | the place they request / what they show at the door once confirmed |
| room | a gathering they were physically part of; it stays under you |
| insider | someone we met at an offline gathering (a receipt alone can't say that) |
| your people | a private collection (was "keep"); adding someone sends them nothing |
| say hello | asking for an introduction; numbers change hands only if both agree |
| pulse | our voice, the directory, shared knowledge |
| the shelf | a shared, hand-curated space |
| the handshake / your mark | the welcome someone helps shape / the identity they take away |

**Working lines** (copy sheet):

| where | words |
|---|---|
| first encounter | every dot, a creative. the orange one is you. |
| home, between gatherings | from a studio in jaipur, a playlist for a long afternoon. |
| applying to join | tell us a little about what you make. / apply to join |
| gathering application | what draws you to this conversation? / ask for a seat |
| sent | it's with us now. we'll write if there's a place for you. |
| accepted | Aanya, we'd love to have you in the room. |
| complimentary invite | we've set a seat aside for you. can you make it? / rsvp |
| not this time (app only) | not this time. |
| closed | this room is closed. |
| before paying | hold my seat · ₹{fee} / seats can't be cancelled or transferred. |
| payment pending | we're checking whether your payment went through. please wait before trying again. |
| failed | your payment didn't go through. try again |
| confirmed | you're in, Aanya. / show my pass |
| after | what stayed with you? |
| missed | we missed you at {studio}. / explore what's next |
| membership | join orange chowk · ₹1,200 for one year / renew by choice. gatherings are separate. |
| the handshake | draw a line around your dot. see what takes shape. |
| first search | who are you looking for? |
| no match | we couldn't find a match yet. try another city or a broader craft. |
| your people | what would you like to remember about Dev? |
| introduction | if you both agree, you and Dev will each get the other's whatsapp number. |

## 11 · how we work, screen by screen

1. **Inventory.** There is a screen inventory (`docs/SCREEN_INVENTORY.md`, 66 screens and states, each tagged with a composition, who sees it, and keep / change / new). We go **in order**, one screen at a time, and even "keep" screens are rethought so everything fits together.
2. **Options.** For each screen: 3+ options, look at them on the iPhone 17 simulator, the founder picks, we mix and iterate.
3. **The system.** Every option is built only from `system/tokens.css` + `system/dust.js`. Anything new that more than one screen will need goes into the system, never into one page. After the first ~5 screens, the system populates the rest.
4. **Checks before showing.**
   - Check at 402×874 and at a small phone (360×640).
   - Nothing overlaps.
   - The dust never sits behind text or buttons.
   - Contrast ≥ 4.5:1.
   - Reduced motion works.
   - Every gesture has a button alternative.

**Order:**
- **0** arriving: 0.1 first encounter · 0.2 landing / story · 0.3 register · 0.4 sign in · 0.5 deep links.
- **1** home: 1.1–1.7.
- **2** a seat: 2.1–2.12.
- **3** the door and the room: 3.1–3.6.
- **4** the shelf.
- **5** pulse: 5.1–5.11.
- **6** you: 6.1–6.11.
- **7** becoming a member: 7.1–7.9.

## 12 · where we are (11 dec)

**0.1 first encounter** has five studies; the choice is parked until later:

| | idea | how it behaves |
|---|---|---|
| a · the chowk forms | pure ceremony | scattered dust gathers into the chowk with you at its centre (~3.7 s, a tap lands it); the actions rise in the card |
| b · find your dot | the first touch teaches the gesture | you touch the orange dot, the others make room in a ring, "the orange one is you." |
| c · the sentence | no wait | words and actions are there at once; your dot is the sentence's full stop; the chowk is the ground below (horizon) |
| d · mix | b's touch + a's chowk | a calm plaza grid with you off centre, "touch the orange one" → everyone gathers into the chowk around you → "the orange one is **you.**" → the card rises |
| e · mix (current lead) | c + b + a | words and actions there at once; touch the full stop and it lifts out of the sentence into the ground, which becomes the chowk around you; "we make room for each other." Nobody has to wait; the ceremony rewards the curious |

What these established:
- **Layout.** The moment line sits in the upper third. The actions are at the bottom, left-aligned for utility moments or in the card for ceremony moments. The dust lives in the band between them, computed from the real positions of the text and buttons.
- **Copy.** Actions read: "join orange chowk" (primary `.act`) · "explore gatherings and stories" (`.way`) · "been here before? sign in" (`.meta`).

**0.1 f (from GPT, 11 dec):** `f-gpt-single-file.html` is one self-contained file. It draws the dust with WebGL, shows a glowing bead with the lines one by one, then "enter the chowk" and a glimpse of the shelf. It uses Manrope and its own oranges, not Outfit and `--you`, so it needs bringing onto the tokens if chosen.

**1.1 home: three studies from GPT (11 dec), nothing chosen yet.** Each takes `?state=first` (new) and `?state=pass` (going today).
- a · the record: one shelf find takes the whole stage, and swiping turns the same dust into a chair, a room or a mark. Nav is a pull-up card.
- b · the story: one real talk told through an object, the chair, with gatherings below.
- c · the courtyard: "welcome home, Aanya." above the chowk, with four ways in listed (shelf, gatherings, real talks, our people).
- On a pass day, orange leaves the dust and moves to the glow card at the bottom ("show my pass"), which follows our orange rule.
- Local to `1.1-home/`, not yet in the system: a pure black ground, the new objects engine (`objects.js`, adapted from dust studies 01) and the card treatments.
- GPT's question: does home feel more like orange chowk when you meet one thing first, or when you see all four ways in?

**Decided (Ayush, 11 dec), later the same day:**
- **Dust is GPT's, and it is used everywhere:** GPT's engines, plus their dust colour (warm ivory on pure black). That means `1.1-home/objects.js` for the courtyard, disc, chair, room and mark, and f's WebGL field for the first encounter. Everything else is ours: Outfit, our ink/soft/quiet, `--you` #ff5a1f, our cards and buttons. Where the dust is drawn, the ground is pure black (#000) so the canvas has no seam.
- **Ayush loves f.** 0.1 g is f with our type and orange; its dust is unchanged.
- **The home flow (1.1 d):**
  - Home is the courtyard, drawn big like b, with the greeting, "enter the chowk" and today's one important thing (the next gathering, or the glow card with the pass on a pass day).
  - "enter the chowk" walks you in, and the dust becomes the disc.
  - The shelf is full-screen stories like reels: the disc (playlist), then the chair (real talk), then the room (gathering), then the mark (our people). You swipe up through them.
  - "← the chowk" walks you back out.
- **The app view:** `app.html` runs the studies full screen and joins the open screen to home. The notch on the right edge switches options.

**Decided (Ayush, 11 dec), evening: one dust, one story (1.1 e, now the default in `app.html`):**
- **One dust rule.** f's WebGL dust carries the whole journey. objects.js is no longer drawn as a second canvas: GPT's chair, woodshop room and six-fold mark are rebuilt as extra point groups inside f's engine, so they share its grain, blur, light and colour.
- **The chowk is home.** It is the same chowk the open screen parts into, so there is no stitch. First visit: the full opening, then the chowk. Returning visit: a short 2.4 s settle into the chowk.
- **Entering is f's own gate walk** (4 s through the arch onto the disc). Leaving is the same shot in reverse (3.3 s). Nothing cuts.
- **The shelf is reels on one stage.** Swipe up or down. The old story's dust loosens outward while the new one gathers, over 1.3 s. Order: disc (playlist), chair (real talk), woodshop (gathering), mark (our people). Drag sideways to turn the object.
- **The story page** is our lift card from 38% down. The object stays visible above it, smaller and higher. It has a title, a meta line, a hairline, a lede (21 px), the body (17/1.62), a pull quote (24 px, left rule), and an end row with a "save for later" pill and "next on the shelf" (a link that walks to the next story).
- **The tabs stay** (home, pulse, you) at the chowk and on the shelf, with icons, so you can move around without walking out first.
- **On a pass day** orange leaves the chowk and lives in the glow card only.
- d (two canvases) is kept as a study and is superseded by e.

**Decided (Ayush, 11 dec), night: hybrid. The app's interactions come over exactly (1.1 f, now the default):**
- The way we work: the interactions we worked hard on in the current app (`reference/current-app/`) are lifted **as code**, not redrawn, and the new design grows around them.
- In f, from `demo/app-one.html` and `demo/oc-people.js`, unchanged: the card's box (`--ct` = height − 190 − safe bottom, 8 px in, radius 46, transparent); its hairline of light (`makeEdge`, `buildEdges`, `border`, `warmRGB`, drawn on `#fx`); the grip; the 17 px card line; the nav with the three tab icons (dust that closes into a line on the tab you're on); and opening by sliding the same card up to 91 px under the safe area.
- Stories sit centred, like "real talk at Khoj": title, a soft line, a small meta line, page dots just above the card, "← the chowk" centred at the top.
- **The card's three sizes, from the app's code:** closed = the slim bar with only the three places (`cardBase` 116, used while walking), half = the one line and the places (64; the default at the chowk and on the shelf), full = the card slid up (the `sheet` spring: tap, drag or flick). The card never fades: it only changes size and slides.
- **Rule: 3D is free.** You can turn the chowk and every shape a full 360°, with no clamps and no spring back, and the dust answers your finger. Let people play with it.
- **The chowk is for play.** Tapping or dragging it only moves the dust. A flick keeps it turning. Only the "enter the chowk" pill walks you in.
- **The dot is you (1.1 g, replaces the shelf dot as "next" from f):** when you swipe, the story pours into the dot and the next one grows out of it. Hold the dot for about a second and the story pours into you and is kept: it gets an orange "kept" on its meta line, and the you tab warms. Orange = yours.
- **The back sign moves like the app's `go()`:** the old line fades and slides away in .5 s, and the new one arrives at 700 ms. The top line stays on through the gate instead of blinking out. Walking back out goes through the gate.
- **GPT's corner controls stay:** sound in the top-left on every screen; skip only during the ceremony. The top line is ink, not grey.

**0.2 landing / story** is next: a reading composition built on a real detail from a room (brought / took away / went next), ending in the same three actions.

**Parked idea (3.1b, the pass).** Our own dust code instead of a generic QR:
- unique to each person (their mark) and to each real talk, so the pass becomes an artefact people keep;
- still at rest, with a short animation only while it is being scanned;
- read by our own door scanner, with a plain QR and a manual check as fallback;
- past passes stay unique even if someone changes their mark.

## 13 · open questions

- Final palette and fonts (these are studies; the licensed display face is "Youth", not supplied yet).
- Light mode values.
- The final dust renderer (2D canvas vs WebGL) needs testing on a budget android phone, an older iphone and a desktop browser.
- Sound and haptics: optional, one quiet sound when a mark settles, the rest silent.

---

## appendix · `system/tokens.css` (as built)

```css
/* orange chowk · redesign 5 · shared system (grows screen by screen)
   source: docs/orange-chowk-design-language.md (10 dec 2026)
   colours by purpose, dark first; light mode to follow from the same names. */

@font-face{font-family:"Outfit";font-style:normal;font-weight:300 500;font-display:swap;
  src:url("fonts/outfit-latin.woff2") format("woff2");
  unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+20B9,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:"Outfit";font-style:normal;font-weight:300 500;font-display:swap;
  src:url("fonts/outfit-latin-ext.woff2") format("woff2");
  unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1E00-1E9F,U+20A0-20C4,U+2C60-2C7F,U+A720-A7FF}

:root{
  color-scheme:dark;
  /* ground and ink */
  --ground:#0a0907;          /* warm near-black, the night of the chowk */
  --lift:#13110e;            /* the card, one step up from the ground */
  --ink:#f2eee5;             /* warm ivory: titles, names, the dust */
  --soft:#b9b2a8;            /* secondary text, ~9:1 on ground */
  --quiet:#8c867d;           /* hints and meta, ~5.3:1 on ground, never below this */
  --line:#2e2a25;            /* hairlines */
  --line-strong:#4a453e;     /* outlines of controls */
  /* attention */
  --you:#ff5a1f;             /* your dot, and what is waiting for you */
  --you-soft:rgba(255,90,31,.16);

  /* type: one family, three weights, few sizes */
  --font:"Outfit",system-ui,sans-serif;
  --t-moment:clamp(30px,8.6vw,38px);   /* a moment's line */
  --t-title:26px;                      /* a screen's title */
  --t-body:17px;                       /* reading and actions */
  --t-small:14px;                      /* meta, hints */
  --lh-tight:1.12; --lh-body:1.5;
  --track-moment:-.035em; --track-title:-.025em;

  /* space: tight groups, generous separation */
  --s1:6px; --s2:12px; --s3:20px; --s4:32px; --s5:52px; --s6:84px;
  --gutter:24px;

  /* motion follows intent */
  --ease-out:cubic-bezier(.16,1,.3,1);
  --ease-soft:cubic-bezier(.4,0,.2,1);
  --t-fn:320ms;        /* functional: tabs, back, the pass. never block a tap */
  --t-explore:1200ms;  /* exploratory: a formation opening into content */
  --t-ceremony:2800ms; /* ceremonial: a mark taking shape, the first welcome */

  /* touch */
  --tap:48px;
  --radius-card:30px;
  --radius-pill:999px;
}

*{box-sizing:border-box;margin:0}
html,body{height:100%;background:var(--ground);color:var(--ink);font:300 var(--t-body)/var(--lh-body) var(--font);
  -webkit-font-smoothing:antialiased;-webkit-text-size-adjust:100%;-webkit-tap-highlight-color:transparent;overscroll-behavior:none}
::selection{background:var(--you);color:var(--ground)}
:focus-visible{outline:2px solid var(--ink);outline-offset:4px;border-radius:6px}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;touch-action:manipulation}
a{color:inherit}

/* ---------- shared components (named once, reused on every screen) ---------- */

/* the dust ground: the canvas sits under everything and never holds a control */
.dust{position:fixed;inset:0;width:100%;height:100%;display:block;pointer-events:none}

/* moment line: few words, room to land */
.moment{font-size:var(--t-moment);line-height:var(--lh-tight);letter-spacing:var(--track-moment);font-weight:300;text-wrap:balance}
.moment b{font-weight:500}
.sub{font-size:var(--t-body);color:var(--soft);font-weight:300}
.meta{font-size:var(--t-small);color:var(--quiet);font-weight:300}

/* primary action: one commitment, outlined, full width. orange is never spent on it by default */
.act{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:56px;padding:0 24px;
  border:1px solid var(--line-strong);border-radius:var(--radius-pill);font-size:var(--t-body);font-weight:400;color:var(--ink);
  transition:border-color var(--t-fn) var(--ease-out),background var(--t-fn) var(--ease-out),transform 120ms var(--ease-out)}
.act:active{transform:scale(.98);background:rgba(242,238,229,.06);border-color:var(--ink)}
/* the quiet way: a text link that names its destination */
.way{display:inline-flex;align-items:center;gap:8px;min-height:var(--tap);font-size:var(--t-body);color:var(--soft);font-weight:300;
  text-decoration:underline;text-decoration-color:var(--line-strong);text-underline-offset:6px;text-decoration-thickness:1px}
.way:active{color:var(--ink)}

/* the bottom card: action · explore · resting (design language §03) */
.card{position:fixed;left:0;right:0;bottom:0;background:var(--lift);border-top:1px solid var(--line);
  border-radius:var(--radius-card) var(--radius-card) 0 0;
  padding:var(--s3) var(--gutter) calc(var(--s3) + env(safe-area-inset-bottom));
  transform:translateY(105%);transition:transform 520ms var(--ease-out)}
.card.on{transform:none}

.skip{position:fixed;top:calc(env(safe-area-inset-top) + 8px);right:12px;min-height:var(--tap);padding:0 12px;
  font-size:var(--t-small);color:var(--quiet);z-index:5}
.mark-word{position:fixed;top:calc(env(safe-area-inset-top) + 8px);left:var(--gutter);min-height:var(--tap);display:flex;align-items:center;
  font-size:var(--t-small);color:var(--soft);letter-spacing:-.01em;z-index:5}

@media (prefers-reduced-motion:reduce){
  :root{--t-fn:0ms;--t-explore:0ms;--t-ceremony:0ms}
  .card{transition:none}
}
```
