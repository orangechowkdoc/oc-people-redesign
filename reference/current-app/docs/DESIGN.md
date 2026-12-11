# OC OS design language

Values mirror `styles.css` (which wins if they ever differ). This file holds what values can't: the taste and why. Written 14 Oct 2026 from the whole design arc; every DON'T below was a real miss.

## 1. Overview: what it is, how it should feel

**One sentence:** OC OS is the private memory and outbox of a small team running a curated creative community, so that nothing about a person, a brand or a gathering lives only in someone's head.

**It should feel like** a calm dark room with one thing lit at a time: quiet, premium, slightly poetic, an instrument you read rather than a tool you operate. Benchmarks Ayush trusts: Apple, Creed, BIG (restraint, one strong idea, material honesty), Veri, premium native iOS. Colour is light, not paint.
**It should never feel like** event software, a CRM, a project board, a dashboard, a dark-mode template, a social feed, or a thing that asks you to administer it.

### Non-negotiable principles
1. **One family, a different idea per screen.** The family is the materials (below). Each main screen gets its own structural idea, drawn from the true picture of its data. Today = a moment; review = a person; gatherings = a line of time; brands = distance from us; people = everyone held by the team (a 3d web of the team and collaborators round the city dust ring, insiders a globe inside; official 17 Oct); check-in = the door; NBNW = the room. Test: cover the text on two screens; if you can't tell them apart, redo one. *Why:* on 12 Oct four screens wore today's layout and felt like a component library.
2. **The picture before the list.** Open on what the thing looks like drawn on paper (a line, a ring, a map, a field), never on filters or rows. Dense reading goes to the page register one step away.
3. **Orange means ours and important, once per screen.** Vermilion is the orange economy: the community's own colour, "the green for us". It marks what speaks, needs you, is now, is paid, is in the circle. Where everything is orange nothing is. Never a warning colour, never decoration.
4. **The card is the one action; everything that reaches people is slide to send.** AI drafts, a person approves at a glance, undo for 10 seconds. One pill per screen; a second action is a quiet word.
5. **Honest and equal.** Sample data is labelled, approximate things say so, nothing fakes an integration or a metric. No scores, ranks or speakers: everyone is equal; we judge intention, not metrics.
6. **Space: calm, never filled.** Every screen keeps a lot of negative space (about a third empty). Small quiet type (headline light, about 22px on a 390px phone; body 13px, line height 1.6+), short narrow lines, nothing touching the edges, the nav or the card, nothing overlapping. When room runs out the type steps down and the block moves up; long copy is cut, not squeezed. Lists are stacked (name, what they do, then small metadata) with generous padding. Check at 390px and 490px wide. *Why:* 25 Nov, the after-the-night welcome came out huge and crowded on a narrow screen and overlapped the nav.

## 2. Colour (tokens)
| token | value | use |
|---|---|---|
| `--bg` | #000 | pure black; no warm black, no gradients |
| `--cream` | #FFF6EE | headings, lit dots, the pill (one cream; #FFF5EC and #FFF3E8 were merged into it 14 Oct) |
| `--text` | #F4EEE8 | body; secondary text is this at alpha |
| `--sec` / `--faint` / `--line` | text .56 / .32 / cream .1 | secondary text, metadata, hairlines |
| `--accent` | #FF5A1F | vermilion, meaning only; glow `0 0 6px rgba(255,110,40,.95)` on dots |
| `--card-red` | #B92C08 | text and icons on a cream surface (pressed pill, tick, slide arrow) |
| **the card (default, 14 Oct)** | `--card-grad` = #000 inside, `--card-glow` (closed) / `--card-glow-open` (grown) | the NBNW glow card: black inside, vermilion glowing in from the edges (inset glows of #E8410F and #B92C08, inset top hairline rgba(255,214,190,.4)); no outer glow |
| `--card-orange` (second card, on trial) | #E8410F 0 → #B92C08 90 → #4A1407 230 → #1C0B07 420 → #120806 | the orange gradient card; inset top hairline rgba(255,214,190,.5). Turn on with `data-card="orange"` on `<html>` or `?card=orange` (remembered; `?card=glow` returns) |
| `--card-ash` | warm grey, same stops | the card with its light off (quiet today); untouched by the card switch |
| dot field | rgba(244,238,232,.11), r .7px, 9px grid phone / 10px iPad+desktop | texture only |
Also `#FF8A5A` (a person's own words, brand quotes). No red for errors; errors are a plain lowercase line.

## 3. Type
Outfit (stand-in for the brand face Youth; web font pending) for everything read; Geist Mono for at most one small metadata line per screen (10px, .04em). Weights 400 and 500 only. Hierarchy by scale contrast: in the page register names are big (26–46px) and everything else small and quiet. Greeting 24–26; labels 15–16; small 12–13; sheet titles 26–30. Dot numerals (5×7 glyphs) only for the single hero number of a screen, never inside a shape. **Everything lowercase**, our own names too (orange chowk, real talk, cities, days, months, instagram, whatsapp); only other brands' names and people's names keep capitals, out of respect. Voice: a friend across a table ("Riya replied, our move"), no exclamation marks, no hype, no fake urgency; their own words in vermilion or as the hero; copy written last and cut in half.

## 4. Layout and the two registers
Drawn on stages: phone 390×844 (grid 9), iPad landscape 1180×820 (grid 10), desktop 1440×900 (grid 10), scaled to fit; real builds use the same proportions.
**Phones fill the screen (rule, 15 Oct; the standard brands use):** design at 390 wide, but on a real phone the screen is the full width and the phone's own height (`100dvh`, never a fixed 844), with room for the notch and home bar (`env(safe-area-inset-*)`). Anchor things to the top (bars, headings) or the bottom (the card), and place the middle (the picture) from the real height, so a small iPhone SE and a Pro Max both look made for them; nothing is letterboxed, no bare black bands. Check at 375×667, 390×844, 430×932 and 360×800. The fixed 390×844 frame is only for reviewing on a laptop. **Stage register**: black, sparse, one lit thing, for seeing and orienting. **Page register**: editorial, big names, generous space, almost no chrome, for reading and deciding (iPad/desktop show the page inline under the picture, phone in the card). Tabs never move: today · gatherings · people · brands · pulse. Phone: tabs and capture live inside the card; iPad/desktop: words top-left (current one with a 5px vermilion dot), "+" as a cream circle top-right. Lots of negative space; the hero sits small in a lot of black. Edges dissolve: nothing sits in a box; a field or map fades into black. Less, then fewer: show few things; more appear as you come closer.

## 5. Dots, marks and shapes
lit dot = a person, seat or brand present (3.2px phone / 3.4px iPad; **never bigger because there are fewer**); vermilion dot = meaning, ours; ring = tentative or not yet; square = a slot or gathering; asterisk (tiny cluster) = tentative ("15*" pencilled); dashed edge = pencilled; hairline + corner label = annotation or AI note; hairline roads faded at the rim = a place. Card radius 46; pill radius 20 (height 40); slide track 48. **No legend for home-made dot codes**; the one exception is a first-weeks hint with a settings toggle.

## 6. Motion
Slow, springy, settling; never bounces for attention. Things appear outward from the centre. Motion stands in for haptics: a card leaves in the direction of the decision. Direct manipulation has inertia (flick decay ×0.94 per 16ms on the timeline, ×0.93 on maps) and a reading head snaps to what it is nearest. Key curves: card grows 0.62s cubic-bezier(.32,.72,0,1); swipe between moments 0.7s cubic-bezier(.22,.9,.22,1); dots appear 1s cubic-bezier(.2,.8,.2,1) delayed by distance; breathing 5.5s. Ripple: once, on arriving at something that needs you (warm) or is calm (white); never loops for attention. Opening on every launch < 1.5s, a tap skips it. Transform and opacity only; canvas redraws only when dirty. Everything respects reduced motion.
**Motion is colour, plus one tap pulse (15 Oct):** dots don't wiggle or drift. Where something moves it means something and travels as colour (orange through still dots). Calm heroes answer a tap with one pulse ring (`alive.js`, `{tap:true}`), then stillness; busy screens don't.

**Nothing runs when nothing moves (rule, 15 Oct):** animation loops (`requestAnimationFrame`, timers) run only while something is actually changing; ambient motion (drift, breathing, a passing light) rests after ~12 s without a touch and wakes on the next one; everything stops when the tab is hidden (`visibilitychange`) and restarts on return; no infinite CSS animations (a hint pulses 3 times, then rests); no polling while hidden; no wake locks, autoplay sound or background sync unless a screen truly needs it. *Why:* Ayush saw the pages in his screen time; idle pages should cost nothing.

**The motion grammar (rule, 17 Oct, Raghu: "rules that can be used everywhere regardless of the context"):** eleven moves cover every screen. Pick the move by what is happening, never invent a new one. All use `OCMotion` (oc-controls.js): transform and opacity only, timings quick 220 · move 540 · travel 900 · settle 380 ms, ease `cubic-bezier(.32,.72,0,1)`, arcs `(.45,.05,.25,1)`; reduced motion = instant; low-end phones get fewer grains, same design.
| what happens | the move | way back |
|---|---|---|
| **open** a thing (row, tile, dot, card) | it grows from where you tapped into its page: the row's line becomes the headline, the tile's mark becomes the home's mark, the dot becomes the person; the rest rises in after it (60 ms stagger, 8 px) | **close** = exact reverse: the rest steps out, the headline/mark travels home into what you tapped |
| **arrive** on a screen | centre first (the picture), then the words, then the card | leaving = the card first, then the words |
| **send** (a task, a note, a letter, a reply) | the words fold into one vermilion dot that arcs to where it lands (a space's dot, a person, a gathering), lands with a ripple, and the new row unfolds there | undo for 10 s brings the row back into the bar |
| **reply / comment** | your words rise from the bar into the thread; your dot is vermilion until it has been seen, then cream | delete folds it to "deleted · undo" |
| **think / wait** (ask, a draft, a payment check) | the screen's own dust gathers into one breathing vermilion dot; the result blooms out of it | none |
| **decide** (accept · not this time · look closer) | the state shows on the card (vermilion edge, ash, dashed + asterisk), then it leaves straight in that direction | undo walks it back the same way |
| **switch** (spaces, tabs, lists) | the content slides 28px; the headline cross-fades (200 ms); never both move | the same, the other way |
| **hop** (← → between people or items) | the view travels to the next one (the web turns, the globe turns, the city glides); arrows loop, never end | the other arrow |
| **tick / done** | the ring fills vermilion, then settles to ash | untick drains it |
| **zoom** into a picture (a knot, the globe, a city) | the camera flies in with the lines kept sharp; what isn't in focus dims | empty space or back flies out the same path |
| **breathe** (calm heroes only) | colour moves through still dots, one tap pulse; rests after ~12 s | none; busy screens (lists, gatherings, brands) never breathe |

## 7. Components (rendered in `components.html`)
- **Hollow pill `.calm`**: 1px cream ring, 40px, cream label; fills cream on tap; when it must wait (`data-proc`) it shrinks to a 40px circle with a ring spinner, a tick draws, then it opens back out with the result (`data-done`). Spinner runs as long as the real request; failure opens back out with a plain line, never red. `.calm-quiet` for the second action.
- **Send on desktop (rule, 15 Oct):** no slide to send on desktop or iPad with a mouse. A hollow "send", then a vermilion confirm pill (`.confirm`, filled #FF5A1F, cream label: "yes, send to Name →"); Enter confirms, Esc cancels. Phone keeps slide to send.
- **Slide to send `.oc-slide`** (phone): 48px hollow track, cream knob, vermilion trail, release past 85%, working ring, tick, `undo` for 10s (production must really hold the send 10s). Keyboard: Enter on the knob.
- **The card `.oc-card` / `.card`** (rule since 14 Oct): **default is the NBNW glow card**, black inside with vermilion glowing in from the edges: the strong glow while closed, the softer glow once it grows open (styles.css applies both automatically; a page can also add `.open`). The orange gradient is kept as the second card until Ayush chooses (`?card=orange`). Every page draws its card from `--card-grad`; never hard-code a card colour. Closed = number · the one action · number; the action grows it **straight up where it is** into the sheet (grabber, backdrop dim .55, Esc closes; the action sits at the foot of the visible card). Phone: full width, 8px insets. iPad x780 w320, desktop x980 w340, bottom-right. Never moves sideways, never centred, never a side sheet, never full screen. The attendee-facing pages (landing, pay, pass) always use the glow card.
- **The standard nav and card (rule, 16 Oct, Raghu: "same as gatherings throughout")**: every OS screen uses gatherings' card and icons, from one shared part, `OCNav` in `oc-controls.js`. Phone: the card 374×250 at top 640 (its foot runs past the screen), the summary row (number · six-dot glyph + the one action · number), then the five icons (today ring, gatherings square, people three dots, brands two rings, pulse blocks; the current one cream, the rest at .6) and the cream capture button. iPad/desktop: the five words top-left with the vermilion dot on the current one, capture top-right, the card bottom-right 320×200 / 340×200. Guest pages (landing, pitch, studio page, member page, seat link, recap) have no OS nav.
- **How the open card's contents look (rule, 16 Oct, Raghu: "make this the card rule", then "it's about the design"):** the card can hold whatever the moment needs (lists, toggles, filters, a form) and its title says what that moment needs. What the rule fixes is the look: rows put the word left and its state right on the same line (the state quieter, brighter only when it needs you); a row that needs you carries its one move in a small line under the word; what needs you sits on top and finished or later rows go faint; no stray hint lines. On phone the card grows only as tall as its contents and never covers the screen's heading; on iPad/desktop it grows only up to just under the text above it. When a screen gets busy, controls move into the card so the screen keeps its negative space.
- **Reading head**: an orange line at a fixed screen position while the world slides under it (gatherings timeline, brands radar arm); whatever passes under it is what is read; releases snap to the nearest thing within ~22px.
- **Motion system** (rule, 17 Oct, Raghu: "seamless, perfectly integrated, smooth on low-end devices, it's a web app"): one shared part, `OCMotion` in `oc-controls.js`. Transform and opacity only. Every move has its way back: closing reverses opening (a task's headline travels home into its row, a project's mark shrinks back into its tile). One vermilion dot carries a thing from where it starts to where it lands. Timings: quick 220 ms, move 540 ms, travel 900 ms, settle 380 ms; ease `cubic-bezier(.32,.72,0,1)`, arcs `(.45,.05,.25,1)`. Low-end phones (≤4 cores, ≤4 GB or data saver) draw fewer grains at a lower canvas resolution, never a different design. Reduced motion: instant.
- **Talk on everything** (rule, 17 Oct, Raghu): every object (a moment in today, a gathering and each of its sections, a person, a brand, a piece, a task) carries a conversation, not just accept / decline or choices. Every comment has reply, reactions, edit and delete; anything can be assigned and re-dated. One shared element, designed once (ARCHITECTURE.md §4). @ only offers people who belong to where you are (ARCHITECTURE.md §2b).
- **Voice notes** (18 Oct, Raghu): hold the send arrow to speak (slide left to cancel; tap it with the bar empty to start, tap again to send, esc cancels). The empty bar's button shows three dot columns, so you can see it speaks. A note is a row of dot columns; they light vermilion as it plays, with the time counting down. The words follow under it, written out (AI in the build), so a note can be read in a room where it can't be played. Recording edges the bar vermilion, with one breathing dot.
- **Hop arrows** (rule, 17 Oct, Raghu: "we need those arrows every time"): whenever one person (or item) is open over a picture, quiet ← → sit either side of it, and the keyboard arrows do the same, so you can travel to the next one without hunting for a tap. Plain text arrows at .62 cream, 44px targets, no circles.
- **Sentence bar** (people): plain words filter, no AI; the headline reads the sentence back.
- **Hold-and-slide lens** (touch): hold ~230ms, slide, a name floats above the finger, lift to open; dots pick within 30px, labels have 38px-tall zones; the page doesn't scroll while sliding.
- **Keyboard first on iPad/desktop**: → yes, ← no, ↑ look closer, Z undo, Esc close, Enter go, typing starts find.

## 8. DO / DON'T, with the reason
| DO | because |
|---|---|
| Find the true picture (line, ring, distance, map, field) and let it be the screen | the data has a shape; decoration doesn't |
| Make everything changeable by the right person: every page, project, task, person, date and comment can be renamed, edited, assigned, re-dated or deleted (archived), and every comment has reply | it's the team's working memory, not a record; things change and whoever owns them must be able to fix them in place (Raghu, 17 Oct) |
| Use vermilion for one meaning per screen | rare orange reads as important; two ideas in one colour need a legend |
| Show whose move it is by position, order and plain words | coloured dots for state need legends |
| Let edges dissolve into black; show few things, more on zoom | boxes and filled shapes read as widgets; Ayush: "not a weird shape blob" |
| Give small touch targets a bigger hit zone and a lens | dots are 6–14px; fingers aren't |
| Use `styles.css`, `oc-controls.js`, `dot-engine.js`; add a component once | six pages once carried six copies of the controls and four creams |
| Place things by `LAYOUT.md` (registers, gutters, head and card positions) and build from the parts in `components.html` | alignment is a rule, not a per-page choice; that is what makes the pages one ecosystem (18 Oct) |
| Draw every card from `--card-grad` and the card rule | one switch moves every screen between the glow card and the orange card |
| DON'T reuse today's layout (shape → dot numeral → label → pill) on another screen | it stops feeling special within a day (12 Oct) |
| DON'T open a screen on a list, filter bars, a legend, KPI tiles or bento | that is a CRM; the brands room did it and Ayush said "no picture" |
| DON'T put a dot-matrix numeral inside the room ring | decoration; plain "22 · of 50" |
| DON'T make dots bigger because a craft or city has fewer people | uniform pitch is honest; size is not data |
| DON'T put an outer glow on the card, or use translucent glass buttons, solid or ember pills, hold-to-send | light lives inside the card; the hollow pill and slide were chosen after trying them |
| DON'T move the card to the centre or open side sheets | looked off; the card grows in place |
| DON'T fill a city outline with dots, trace a district blob, or cluster dots in spirals | a place is made of its lines (the brands map); clusters need a count to read |
| DON'T track who sat beside whom, show co-attendance webs, tree rings, a 3D globe, connection graphs | not a metric OC wants or can know; "its the person and their journey" |
| DON'T give anyone a pedestal: no speakers, panel, ranks or scores | everyone at OC is equal; roles are only came · hosted · helped · brought someone |
| DON'T write explanatory ledes, mono on every line, red for errors, initials avatars, photography, handwriting fonts | quiet premium; copy cut in half |

## 9. Taste ledger (what Ayush loved and rejected)
Loved: the orange line as a reading head ("just like a share market chart"), the inline gatherings page on iPad/desktop ("quicker, better"), the card bottom-right growing upward, the hollow pill that morphs to a tick, the brands radar with a sweep and swelling dots, the Jaipur map as hairline roads fading into black ("loveee it, freeze it"), the crossing as the overview with cities as equal columns and one craft per swipeable page, the door (check-in: a hairline door, the room filling upward), the NBNW glow card (made the default for every design, 14 Oct).
Rejected: translucent pill, solid cream and ember pills, hold-to-send, month columns for gatherings, a filled dotted city silhouette, a city/district switch, hairline-row list openings, the first people field (co-attendance web), a people overview with dots that grow for small crafts, the long flat strip and scroll version of the crossing.

## 10. Method for a new screen
1. Who, which device, one verb. 2. Draw the true picture on paper. 3. One structural idea, not today's. 4. Pick the register(s). 5. One orange idea. 6. Copy last, cut in half. 7. Render at phone, iPad, desktop and look next to `reference/`; ask "does it look like any dark app?" 8. Show Ayush with the idea in one sentence; iterate.
**Before showing:** fills every phone height (no bands)? goes still when idle and hidden? own idea? first thing a picture? one orange idea and readable without a legend? dense content in the page register? one action, ends calm? keyboard on iPad/desktop, thumb on phone? lowercase, sample data labelled? seen rendered? card from `--card-grad`? With colour removed would it look like a CRM? If yes, start from the picture.
