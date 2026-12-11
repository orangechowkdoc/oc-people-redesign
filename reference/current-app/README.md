# the current app: what we already have (start here, don't reinvent)

This folder is the people app as it stands before the redesign: the working demo, its design language, screenshots of every journey, and the critique of it. A lot of care went into it. **The redesign builds on it.** Keep what works, change what the new architecture or the critique asks for, and say which you are doing. Everything is open to change, but nothing gets thrown away without a reason.

**Rule for every new screen:**
1. Find the matching screen in the current app (screenshots below) and say in one line what it does today.
2. List what you **keep** (its idea, drawing, words, interaction), what you **change**, and **why**. The reason is either the new architecture (`../../docs/`) or the critique (`docs/REVIEW.md`).
3. Only then design the options.

## what's here

| path | what |
|---|---|
| `demo/app-one.html` + `demo/oc-people.js` | the working demo (one file plus its dust and card engine). Open `reference/current-app/demo/app-one.html` from the local server. It runs on sample data; the `/api/...` calls in it belong to the old backend and are not needed to look at it. |
| `shots/app-story/` | 44 screenshots of every state, named by journey (`00-opening`, `01-home`, `02-home-accepted`, `03-gathering`, `04-door`, `05-pass`, `08-shelf`, `10-pulse-first`, `12-person`, `13-you`, `17-join-…`, `19-keep-…`) |
| `shots/walkthrough/` | 178 screenshots from a tap-by-tap walk through the demo on iPhone 17; the last six characters of each name are the ids quoted in `docs/REVIEW.md` |
| `docs/APP_STORY.md` | the demo's own story: who it's for, every journey and screen (its paths point at the old repo) |
| `docs/DESIGN.md` | the design language before the redesign: tokens, the card, components, motion grammar, do / don't, and the **taste ledger** (what Ayush loved and rejected) |
| `docs/LAYOUT.md`, `docs/styles.css` | the old layout rules and the shared stylesheet the card and pills come from |
| `docs/WHY_THE_UI.md`, `docs/UI_PRINCIPLES.md` | why the UI is the way it is |
| `docs/REVIEW.md` | the 10 dec critique of the demo (score 22/40): what works, F1–F16, W1–W10 |
| `docs/TOKENS.md` | where tokens disagreed between the rules and the demo |
| `docs/INFORMATION_ARCHITECTURE.md` | the demo's screens, navigation and flows per kind of person |

## the pieces we worked hard on (reuse them, restyle them, but know them)

**The glow card** is the signature surface:
- black inside, with vermilion glowing **in** from the edges (inset glows of `#E8410F` and `#B92C08`) and an inset top hairline `rgba(255,214,190,.4)`;
- no outer glow ever, and a large continuous radius (~46px) with a small grabber;
- a strong glow while closed and a softer glow once it grows open;
- it grows straight up where it sits: never sideways, never centred, never full screen;
- in `docs/styles.css`: `--card-grad`, `--card-glow`, `--card-glow-open`. Ayush made it the default for everything (14 oct).

**The hollow pill (`.calm`)** is a 40px cream ring with a cream label that fills cream on tap. While it waits it shrinks to a circle with a ring spinner, draws a tick, then opens back out with the result. It never goes red. A second action is a quiet word, never a second pill.

**Slide to send / pay (phone)**
- A 48px hollow track with a cream knob and a vermilion trail. It releases past 85%, then shows a ring, a tick and "undo" for 10 s.
- On desktop it's a hollow "send", then a vermilion "yes, send to Name →".
- In the demo, "the paying ring melting into you're in" is the best interaction in the app.

**Navigation is plain text**: "← back", "next →". There are no filled "continue" buttons, no glass buttons, no hold-to-send (all tried and rejected).

**The dust drawings that carry meaning** (REVIEW "what's working"):
- the arch is grey, then turns orange at "you're in";
- the chowk becomes the pass QR at the door;
- your dot moves closer to the club ring with each question and joins it as "number 148";
- two figures meet your dot in pulse ("this is you");
- the opening: dust draws into one vermilion dot (you), and a warm ring opens out of it.

**Motion grammar (eleven moves):** open / close, arrive, send (words fold into one vermilion dot that arcs to where it lands), reply, think / wait (dust gathers into one breathing dot), decide, switch, hop, tick, zoom, breathe. See `docs/DESIGN.md` §6.

**Voice.** These lines worked:
- "a seat is yours, Aanya. say you're coming and it's held."
- "you've been in the room. so the door is already open. no questions."
- "show this at the door."
- "not a friend request."
- "no money left your account."

**Taste ledger** (`docs/DESIGN.md` §9):
- **Loved:** the glow card, the hollow pill that morphs to a tick, the card growing upward from the bottom right, hairline maps fading into black, the orange reading-head line.
- **Rejected:** translucent pills, solid cream or ember pills, hold-to-send, a dotted city silhouette, co-attendance webs, dots that grow for small groups, scores and ranks.

## what the critique says to fix (`docs/REVIEW.md`)

- **F1 (P0).** The pass is a grey, moving dust QR: hard to scan at the door. It needs to be still and high contrast, with the name readable. The unique dust pass idea is parked for 3.1b in `../../DESIGN_SYSTEM.md`.
- **F2.** Big headlines are dim (~60% grey). They should be full ink on arrival.
- **F3.** The peak moments use the same template as ordinary screens. The end of the night is the weakest part.
- **F4.** "before we close" is a half-empty form.
- **F5.** The closed card does four jobs (action, menu, list of names, status). Only two grammars are wanted: action (a visibly draggable slide) and drawer (caption plus preview).
- **F6–F14.** Tab icons, two backs in sheets, see-through sheets, scroll collisions, flat person page, pulse results with no reason, dead space in sheets, insider labels.
- **W1–W10** (walk-through): make your mark blank (P0), typing lost, dropped taps, dead ends after "not this time" or when nothing is open, and more.

## what the new architecture changes (so you know why things move)

- **Tabs:** three, home · pulse · you. Home becomes the world of orange chowk, not one gathering's stages.
- **Names:** "keep" becomes **your people**. Membership: "join orange chowk · ₹1,200 for one year".
- **New:** registration (unscreened, email code) and states that didn't exist: not this time with something next, payment pending, room full, missed, guests, referrals.
- **Motion follows intent:** ceremony ~2.8 s, explore ~1.2 s, function ≤0.4 s. The old "slow morph everywhere" (2.4 s) is now only for moments.
- **Ground:** the redesign studies use warm near-black `#0a0907` and Outfit 300 (old: pure black, Outfit 400/500). These are studies, not final; see `../../DESIGN_SYSTEM.md` §5.
- **The bottom card** has three states (action, explore, resting). The redesign's study card is a plain lifted sheet; **the glow card is the incumbent** and is a strong candidate to come back as the action state. That's open, so show both when it matters.
