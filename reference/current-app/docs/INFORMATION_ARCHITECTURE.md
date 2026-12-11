# Information architecture: the people app, as it is today (phase 1, read-only)

Written 10 dec 2026 with the information-architecture skill. This is a map of what exists, not a proposal. Sources: `claude/design/language-samples/app-one.html` (the demo), `app-story/APP_STORY.md`, `APP_MAP.md`, `docs/BACKEND_RULES.md`, the live workers. The skill's structural interview is deferred to Gate 1, where Ayush decides; my recommended answers are at the end.

## Site map

The demo is one file with routes (`?go=<route>` lands on any of them). The real addresses are where the same thing lives on a live worker today.

- **opening** (splash, once per launch, ~3.4 s)
- **sign in** (demo: email → 6-digit code → name → craft → city; one question at a time under the home ring)
- **home** `?go=home` (tab) — the next gathering and where you stand. Real today: `orangechowk.com/people/<slug>` (landing worker, `landing/public/people.html`)
  - the gathering `?go=gathering` — arch, the afternoon in parts, ask / i'm coming. Real: the NBNW landing `orangechowk.com/nbnw` (hard-coded to one gathering)
  - the door `?go=door` (the day: your qr) and your pass `?go=pass` (kept after)
  - in the room `in` / before we close / the morning after (home states, `today=here|close`)
  - post the room `?go=there`, share your page `?go=share`
  - one thing today `?go=one`
  - the shelf `?go=shelf`
    - notes `?go=notes` → a note `?go=note`
- **pulse** `?go=pulse` (tab) — members ask; free sees the club's door
  - first run: hi → begin → what are you making → your page → slide "this is me" → this is you
  - ask → looking → found (3 at a time, filters) → a person `?go=person`
  - card: your asks · memory
- **you** `?go=you` (tab) — your page (mark, name, craft, city, links)
  - edit `?go=yedit`, share `?go=share`
  - card sections: your rooms `?go=rooms` → a room `?go=room` → who was there → a person; kept; people you've met; settings
- **the club** `?go=join` (from pulse or you; `?jstep=door|q|sent|yes|in|mark|kept`) — door → 3 questions → sent → our yes → pay → number → mark → yours. Insiders: door → pay → number

Real addresses that exist outside the demo: the installable people app at `os.orangechowk.com/v2` (built from the older `claude/pages/app.html`, not app-one), the guest's page `/people/<slug>` (guest version), insiders `orangechowk.com/insiders`, join the team `/join`. The team side is `os.orangechowk.com` (new app) with the old screens under `/old/*`.

## Navigation model

- **Primary:** three places in the card, the same for everyone: home · pulse · you. Each icon drawn in dust; the current one joins into a cream line.
- **Secondary:** the card's sections (titles → a list in place, "← title" back). Links on the page ("real talk at Khoj →", "your n rooms →").
- **Utility:** the top line is the place's name or "← where you came from"; edit and share top right of your own page; settings inside you's card.
- **Mobile:** the card is the bottom navigation. There is no other chrome. In a Safari tab or an in-app browser the browser's own bottom bar covers part of the card (seen on the iPhone 17 simulator, 10 dec); installed to the home screen it does not.
- **Depth:** home → gathering → door is 2 levels; you → rooms → room → who was there → person is 4 levels (the deepest path, the memory loop).

## Content hierarchy (per main view, as built)

### home
1. the picture (the chowk, your dot in it; on the day, your qr) — where you are, without words
2. the title that changes with the stage ("a seat is yours, Aanya.") — the one thing to know
3. one or two lines (craft and city, or the date) and one link
4. the card's hint (the one thing to do now)

### a gathering
1. the arch and the name ("real talk at Khoj.")
2. one line on the talk, date and time, "invite only, limited seats"
3. the afternoon, part by part, as you scroll
4. the card: ask for a seat / i'm coming · price

### pulse (member)
1. the sphere and the ask ("who are you looking for?")
2. what pulse found: three names, each with why
3. others →, filters as words
4. the card: your asks · memory

### you
1. your mark round your dot, your name
2. craft, city, member since, links
3. "your n rooms →"
4. the card: rooms · people · settings

## User flows (as built and as written in APP_STORY §10)

### a. the first gathering (new person)
1. opens a gathering link (instagram, whatsapp, a friend)
2. ask for a seat → two questions → sent (a free profile exists from here in APP_STORY; BACKEND_RULES makes it at acceptance: conflict)
3. home waits: "we'll tell you by thursday"
   - accepted → "a seat is yours" → pay → "you're in, your pass is ready"
   - not this time → the demo says "not this time, Aanya. the room was small." (BACKEND_RULES: never told, never shown: conflict)
   - payment fails → the demo has a sample switch; APP_STORY lists it as not designed
4. the day → home is the qr → the door → now an insider
5. in the room → notes → before we close (one question) → the morning after (how was it)
6. the room joins "your rooms"

### b. an insider joins the club
you → the club → "the door is already open. no questions." → pay and join → number → mark → meet pulse

### c. someone new joins the club
pulse or you → door → three questions → sent → our yes (within a week) → pay → number → mark → meet pulse

### d. finding someone (member)
pulse → ask in own words → three names with reasons → a person → instagram, or a room you share

### e. remembering someone
you → rooms → a room → who was there → a person → keep, with a note. Or: shelf → notes → a note → tap a tag → the person

### f. between gatherings
home shows the next gathering, or very little (gap)

### team touchpoints (where the people app meets the OS)
asking for a seat → a request in review (`/g/<id>/requests`) → accept → a letter → pay (Razorpay, receive-only) → the door scans the pass (`/g/<id>/day`) → the night's line and notes → wrap-up. Guests are added by the team and get the same page and pass.

## Naming conventions (from APP_STORY §4, with drift found)

| concept | label in the ui | drift |
|---|---|---|
| an event | gathering (real talk, insiders) | team side and older docs also say "room" for a gathering before it happens |
| a gathering you were in | room | |
| your place at one gathering | seat | landing and mails: "block your seat"; never "ticket" |
| the qr | pass | |
| membership | the club | name still a placeholder (WHY_THE_UI §7) |
| remembering a person | keep | UI_PRINCIPLES "tried and turned down": "keep" replaced by "connected"; the demo went back to keep on 9 dec |
| delete | let go | |
| the bottom panel | the card | |
| finding people | pulse | team side also has a "pulse" (to-dos and threads): one word, two things |
| insider | insider | the demo's data comment calls it a role; BACKEND_RULES says it is worked out from history, and "roles" means team / collaborator / friend of oc |

## Component reuse map

| component | used on | differences |
|---|---|---|
| the card | every screen | closed with or without a hint; open as an action, a list, or sections |
| the dust picture (oc-people.js) | every screen | one shape per route; faint on quiet screens (notes, shelf, edit) |
| your dot | every screen | its position says status (gathering: 428 asked, 406 accepted, 388 paid, 334 inside, 452 not this time) |
| top line | every screen | the tab's name, or "← where you came from" |
| one question per screen + slide | ask for a seat, sign in, the club, pulse first run | |
| a person's page | pulse found, who was there, people you've met, a note's tag | one page, opened from four places |

## Content growth plan

What grows: your rooms (one per gathering), notes, kept people, people you've met, the shelf, pulse's members (thousands). As built: rooms are an arcade (newest nearest) with the latest three in the card; notes group by gathering with "your own" first; pulse shows three at a time with "others →"; the shelf has a search and a filter sentence. Not built: what happens at 40 rooms, 300 notes, or a member list of 5,000 (no paging or "earlier" pattern defined).

## URL strategy (as found)

- Demo: one file, `?go=<route>`, `?stage=`, `?jstep=`, `?role=free`, `?person=<id>`, `?note=<id>` (design flags, not product urls).
- Real, person side: `orangechowk.com/people/<slug>` is the one forever address (BACKEND_RULES §2, §1.4 "every link we send is their profile"). The installable app sits at `os.orangechowk.com/v2`, on the team's host (ARCHITECTURE §1 says the two sides are never mixed).
- Real, team side: `/g/<id>/...` per gathering (no "current gathering" setting), `/people`, `/today`, `/old/*` for the previous screens.

## Structural questions for Gate 1 (the skill's interview, with my recommended answers)

1. **The primary things, by frequency.** My read: (1) where do i stand with the next gathering / show my pass, (2) find a person (members), (3) look back at a room or a note. Home carries (1), pulse (2), you (3). Matches the three places.
2. **How deep is acceptable.** Recommend at most three taps from a place to any person. Today the memory loop is four (you → rooms → room → who was there → person).
3. **What grows.** Rooms, notes, kept people, the member directory. Needs an "earlier" pattern before real data.
4. **Distinct entry points.** Yes: a visitor arrives on a gathering (a link), a guest on their invite page, a member on home. Today all three land on the same home after sign-in; the visitor's gathering page and sign-in sit outside the demo's map.
5. **The 80% view.** Home, by far, and on the night only the pass. Everything else is occasional.
