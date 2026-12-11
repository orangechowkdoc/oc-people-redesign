# why the ui is made this way (people side)

Read this before you change anything on the people side. The other files (UI_PRINCIPLES.md, home-rules/*.md) say **what** the rules are. This one explains **why**, so you can make new calls the same way. Written 8 dec 2026 by the design thread, from the decisions taken with Raghu between october and december. Read claude/OC.md first: it says what orange chowk is.

---

## 1. the one idea behind everything

orange chowk is a **chowk**: an open place in a Rajasthani town where people cross paths. Some days you talk there, and some days you just sit. It isn't a feed, a ticketing site or a social network. The app should feel like walking into that place: **quiet, warm and unhurried, and a little bit secret.**

Three consequences follow from that, and most of the ui comes from them.

1. **Calm, not busy.** A creative opens the app a few times a month, around a gathering. They aren't meant to scroll it for hours. So every screen does one thing and leaves most of the space empty. Empty space is the design, not something unfinished.
2. **People, not numbers.** We never show counts of people (seats, members, attendance). Counts turn a gathering into a crowd or a product. Your own counts are fine ("your 12 rooms"). Always write "invite only, limited seats".
3. **Not social media.** No likes, followers, comments or feeds of people. Social apps make you perform, and oc is where you show up as yourself. Connection happens in the room. The app only helps you remember it ("we connected", private notes).

## 2. the visual language: why dust and dots

- **Everyone is a grain of dust and you are the orange dot.** A gathering is dust gathering into a shape (a ring, an arch, a room). That is the whole brand idea in one picture: many creatives, one place, and you inside it. So every illustration, loader and orb is made of dots and lines, and never photos or icons. (The landing page is the only exception: real photos made of dust.)
- **Orange appears only once per screen**, and it always means **you** or **a moment of light** (you're in, the door opens). When orange is used for decoration, it stops meaning anything.
- **The October opening animation is the benchmark** (a dust ring pulses, gathers into your orange dot, and a warm wave forms the page). Raghu loves it. Every piece of motion should feel like it belongs to that family: movement carries something from one place to the next, and nothing just vanishes.
- **Dark is the design.** Light mode keeps the same ui: the dust becomes shaded graphite dots on paper, and orange stays for you.

## 3. the structure: why a page plus a card (and no tab bar)

This is the part new readers find hardest to understand, so here is the reasoning.

- **The page is for looking.** It holds words, a picture and info, centred on one axis.
- **The card is for doing.** It is the dark card at the bottom, with orange glowing in from its edges. It holds the three places (home · pulse · you) and every action and list.
- **Why not a normal tab bar with buttons on the page?** Buttons on the page make every screen look like a form and fill up the calm. When all actions live in one place, the page stays pure, and you always know where to go to *do* something: swipe up the card.
- **Two states only.** These were tried and simplified after confusion on 5 dec, and this rule is final.
  - **Closed** (almost always): the three places only. When something is inside, it also shows a grip and one hint ending in ↑ ("i'm coming ↑", "your pass ↑").
  - **Open:** one action (a slide or a button) or a list.
  - Middle sizes and "smaller when idle" versions were tried and turned down as confusing.
- **Links live on the page, never in the card.** A link means you go somewhere, and the card means you do something here. Mixing them made the card read as a menu of extras.
- **A list with sections opens in place** (titles, then a list with "← title" to go back) instead of opening a new page. Raghu wants everything central and connected, without a new page for every thing.
- **It opens by itself only where acting is the point:** the first invite on home, the end of a gathering page, and share/closing question/how was it. Once you close it on a screen, it stays closed. Forcing it open every time feels pushy.
- **Slide to confirm, never hold.** A slide is a deliberate gesture that can't be triggered by accident and gives a small moment of commitment. Hold-to-commit was tried and called "gimmicky".
- **The known risk:** actions hidden behind a swipe can be missed. Testers didn't swipe up on the gathering page. The mitigations are the hint line (tapping it must open the card), a nudge (the card lifts a few px on arrival and again after 6 s), and the three falling dots as a scroll cue. Keep these. Don't solve it by putting buttons back on the page.

## 4. layout and type: why so strict

- **One design size.** On every phone the main picture is 230px and the type is 30/17/13. Nothing scales up on big phones, because scaling makes the app feel like a zoomed website and clutters it. Extra height is shared by the gaps in the ratio 5:2:3 (top→picture : picture→title : words→card). Raghu rejected "air only on top" because it looked empty on Pixel and Pro Max. (LAYOUT.md)
- **Small phones fit by cutting words, never by shrinking type.** That is why there is a word budget: a title plus at most two short lines, with info moved into the card's hint. If a screen doesn't fit an SE, the copy is too long.
- **At least 56px of air between the words and the card**, so the card never crowds the reading.
- **Type:** Outfit, three sizes only. Titles mix light 300 with one medium 500 word ("real **talk**"): the quiet voice with one stress, like speaking. (TYPE.md)
- **Everything is centred on one axis.** It is calm and symmetrical, like walking into the middle of the chowk.
- **No zoom; it behaves like an app.**

## 5. screen by screen: what each one is for

| screen | its one job | why it looks like that |
|---|---|---|
| splash / opening | say "welcome home" | the dust-into-your-dot animation is the brand in 3 seconds; sign-in is a six-box code (decided by Ayush) because it is fast and needs no password |
| home | "what's happening for you right now" | it changes with your state (invite, you asked, you're in, tonight = the pass QR, after). One state, one card action. Below a scroll sit "spaces" (one thing today, the shelf) as quiet rows, not a feed |
| a gathering | make you want to be in that room | template: head, topic, who, why, when, where, partners. It reads like an invitation, not an event listing. "invite only, limited seats" and no seat count. The card opens itself at the end because that's where you decide |
| ask for a seat | apply | one question per screen, under the arch. A form one question at a time feels like a conversation, not paperwork |
| you're in / the pass / the door | the emotional peaks | these are the ~6 "moments" that get motion and light. Everything else stays still so these feel special |
| on the night | get in | home simply becomes your QR. There's no extra tap, because at the door nobody wants to search |
| the room (after) | remember who was there | the people as dust, your private notes, "who was there". The closing question is the only place you share with the room |
| how was it | feedback | 2 questions max (one tap + one line). Short, so people actually answer |
| you | your page, nice enough to share online | name, craft, city, links. "edit" (a word) and share (a dotted icon) top right, the standard pattern. Rooms and people you've met live in the card's sections |
| a person | remember someone you met | rooms together, your notes, "we connected", and "you'll both be at…". No follow, message or counts |
| the shelf | resources oc shares | a feed of cards, easy to browse (Raghu: "think reddit, instagram"), with a search and filter sentence. Only oc posts (members suggest, oc approves), so it never becomes promotion |
| membership join | joining a club, not buying a ticket | a door, 3 questions, "it's with us", oc says yes by hand, pay, a rite, your number, your mark. Few perks, unforgettable entry |
| pulse | parked | both designs were rejected as not premium enough. It gets its own pass later. Don't build on the current pulse screens |

## 6. how to decide something new (use this test)

When you are unsure, ask these questions in order.

1. **Does it pass the real-problem test?** Does the problem exist today, is there a simpler way, and what does it displace? (OC.md)
2. **Is it one thing?** If the screen does two jobs, split it or move one into the card.
3. **Is it doing or looking?** Doing goes in the card and looking goes on the page.
4. **Does it need a new page?** Usually not. Prefer a section in the card or a row on home.
5. **Would a social app do it?** (counts, likes, feeds of people, badges) If yes, don't.
6. **Can you say why it's there?** If not, it goes.
7. **Does it fit an SE at 30/17/13?** If not, cut words.
8. **Is it a moment?** Only real emotional beats get motion and light. Everything else stays still.

## 7. what is still open (not decided, don't treat as rules)

- pulse: design, its name, and free vs member
- the club's name, and who gets what (free / insider / member, web vs app)
- copy everywhere (the words are placeholders in our voice, not final)
- the motion pass, daily utility beyond the shelf, notifications design, and payment (Razorpay)

## where the detail is
- rules: `UI_PRINCIPLES.md`, `home-rules/CARD.md`, `LAYOUT.md`, `TYPE.md`, `GATHERING_PAGE.md`; taste notes: `taste/`
- utility and home spaces thinking: `UTILITY_THOUGHTS.md`
- every screen in one picture: `people-board/people-side-all-screens.png`
- the working prototype: `claude/pages/app.html` (toolbar buttons switch states)
- if something here clashes with what you see in the code, ask Raghu. Don't guess.
