# screen inventory · the people app, redesign · 11 dec 2026

Every screen and state the 10 dec architecture needs, against what the current demo (`language-samples/app-one.html`) has. Composition from the design language: **M** moment · **E** exploration · **U** utility · **C** collection · **R** reading. Status: **keep** (works, restyle only) · **change** (exists, job changes) · **new** (doesn't exist) · **drop**.

Who sees it: **all** = anyone registered (and public where noted) · **ins** = insider (attended) · **mem** = active member. Never shown as labels to the person.

## 0 · arriving

| # | screen / state | C | who | status | note |
|---|---|---|---|---|---|
| 0.1 | first encounter ("every dot, a creative. the orange one is you.") short, skippable | M | public | change | today's opening runs ~3.4 s and isn't skippable |
| 0.2 | landing / story: a real detail from a room, "join orange chowk" · "welcome home" | R | public | new | the landing tells our story; the app becomes theirs |
| 0.3 | register: name, email + otp, phone, city, disciplines, designation, stage, instagram, 3 optional questions | U | public | new | demo has email-code sign-in only; no screening |
| 0.4 | sign in (email code), returning visitor acts at once | U | all | keep | |
| 0.5 | deep link opens on its destination (a gathering, an article) | — | public | new | rule, not a screen |

## 1 · home: the world of orange chowk

| # | screen / state | C | who | status | note |
|---|---|---|---|---|---|
| 1.1 | home, nothing personal: shelf leads, gatherings across cities, a real talk, a spotlight | E | all | **change** | the biggest change: today home = one gathering's stages |
| 1.2 | home, something personal waiting (accepted, pay, pass today, a message): it takes the card, the world stays | E+U | all | change | precedence rule to design |
| 1.3 | home, several gatherings at once | E | all | new | demo assumes one |
| 1.4 | home, never attended / new account | E | all | change | today a dead end |
| 1.5 | upcoming gatherings, browse all cities | C | public | new | |
| 1.6 | gathering page: story, host, where, with, access rule, price | R | public | keep/change | strongest screen today; needs host face / photo for a stranger |
| 1.7 | gathering closed ("this room is closed.") | R | public | new | |

## 2 · a seat (gathering flow, §18)

| # | screen / state | C | who | status | note |
|---|---|---|---|---|---|
| 2.1 | ask for a seat: "what draws you to this conversation?" | U | all | change | today two taps (line, then pill) |
| 2.2 | sent: "it's with us now. we'll write if there's a place for you." | M | all | keep | |
| 2.3 | not this time (quiet, in app only) + something next | U | all | change | today a dead end |
| 2.4 | accepted: "Aanya, we'd love to have you in the room." | M | all | keep | "a seat is yours" today |
| 2.5 | complimentary invite (guest): "we've set a seat aside for you." rsvp | M | guest | new | |
| 2.6 | hold my seat · ₹{fee}, "seats can't be cancelled or transferred." | U | all | change | slide must read as a slide |
| 2.7 | payment pending | U | all | new | |
| 2.8 | payment failed, try again (pay another way only if real) | U | all | keep | today promises a way it doesn't offer |
| 2.9 | expired offer / room full / referral used / rescheduled or cancelled by us | U | all | new | four states |
| 2.10 | you're in + show my pass | M | all | keep | headline must rise with the arch |
| 2.11 | referral: "who would you bring into this conversation?" one invite | U | accepted | new | |
| 2.12 | referred creative: pay → questions → pass | U | invited | new | |

## 3 · the door and the room

| # | screen / state | C | who | status | note |
|---|---|---|---|---|---|
| 3.1 | the pass: shows immediately, still, scannable, works offline; name readable | U | all | **change** | today a moving dust QR; check under poor conditions |
| 3.1b | idea for later (Ayush, 11 dec): our own dust code instead of a generic QR, unique to each person (their mark), changing every few seconds so a screenshot can't be reused; read by our own door scanner; a plain still QR / manual check as fallback. Still at rest, a short animation only while being scanned. Unique to each real talk too, so the pass becomes an artefact people keep. Open: if someone changes their mark, past passes must stay unique | U | all | idea | decide when we reach the pass |
| 3.2 | pass unavailable / lost phone → manual check at the door | U | all | new | |
| 3.3 | in the room: quiet, a note and @tag if wanted, no takeover | U | all | change | "before we close" must not open itself |
| 3.4 | after: "what stayed with you?" + feedback, the morning after | M | attended | change | today a half-empty form |
| 3.5 | missed: "we missed you at {studio}." explore what's next | U | no-show | new | |
| 3.6 | membership invitation after attending | M | ins | new | personal, once |

## 4 · the shelf (inside home)

| # | screen / state | C | who | status | note |
|---|---|---|---|---|---|
| 4.1 | the shelf: spatial browse, different dust per kind of content | E/C | all | change | today a list under you |
| 4.2 | a story / real talk article, artwork in full colour, back to the same paragraph | R | public | new | the "one journey to test" starts here |
| 4.3 | members-only resource, considered preview for non-members | R | mem / preview | new | |
| 4.4 | save privately · your saves | C | all | change | |
| 4.5 | suggest a find: "what made you want to pass this on?" | U | mem | change | |

## 5 · pulse

| # | screen / state | C | who | status | note |
|---|---|---|---|---|---|
| 5.1 | pulse landing: messages from us first, then "who are you looking for?" | U | all | change | today search only |
| 5.2 | first-time rite ("this is you") | M | mem | keep | |
| 5.3 | search results with a reason each, refine | C | mem | change | today no reasons, wrong matches |
| 5.4 | no match: "we couldn't find a match yet…" | U | mem | new | |
| 5.5 | a person (from pulse) → add to your people · say hello | R | mem | change | today a dead end |
| 5.6 | say hello: reason → sent → they accept / decline → whatsapp numbers swapped | U | mem | new | |
| 5.7 | studio / organisation page | R | all (public part) | new | |
| 5.8 | messages: functional, personal, editorial | C | all | new | the inbox |
| 5.9 | what we collectively know: ask → range, sample, period, or "we need more…" | U | mem | new | coming soon at launch |
| 5.10 | contribute: "think of your last three projects…" follow-ups | U | all | new | voluntary |
| 5.11 | pulse for non-members: what it can do, no member data | E | all | change | today identical for free |

## 6 · you

| # | screen / state | C | who | status | note |
|---|---|---|---|---|---|
| 6.1 | you: mark, name, craft, city, currently, open to, membership line | E | all (mark: mem) | change | roles must look different |
| 6.2 | edit profile / currently / open to | U | all | keep | |
| 6.3 | seats, passes, receipts | C | all | new | |
| 6.4 | your rooms → a room (roster, your notes, past pass) | C | ins | change | notes don't reach the room today |
| 6.5 | your people + "what would you like to remember about Dev?" | C | ins/mem | change | was "keep" |
| 6.6 | notes: write, @tag, let go + undo | C | ins/mem | keep | fix lost typing |
| 6.7 | shareable member page (public view), revocable link | R | mem | new | |
| 6.8 | membership: status, renew, expired state | U | mem | new | |
| 6.9 | whatsapp circles: choose 2 cities + pan-india, guidelines first | U | mem | new | |
| 6.10 | privacy: discoverable, fields, roster, block, export, delete | U | all | new | |
| 6.11 | settings: sound, motion, haptics, theme | U | all | change | today holds the demo's role switch |

## 7 · becoming a member

| # | screen / state | C | who | status | note |
|---|---|---|---|---|---|
| 7.1 | the door: "join orange chowk · ₹1,200 for one year" (configurable) | M | all | change | |
| 7.2 | apply: a few questions, one at a time | U | new | keep | the ring that comes closer stays |
| 7.3 | sent → our yes (quote only what they wrote) | M | new | keep | today quotes a blank answer |
| 7.4 | open door, no questions (insider / paid gathering) | M | ins | keep | |
| 7.5 | complimentary invitation | M | invited | new | |
| 7.6 | pay | U | all | keep | |
| 7.7 | the handshake: "draw a line around your dot…", number, seal, share | M | mem | **change** | today blank and breaks the app |
| 7.8 | after: choose circles, enrich identity | U | mem | new | |
| 7.9 | renew (no ritual again) | U | expired | new | |

## drop or rename

- "keep / kept" → **your people**.
- the club → **join orange chowk**; "making room" status in the card → card's three states only.
- "before we close" opening by itself mid-room → after, and only when asked for.
- the card showing lists of names ("Khoj · NorBlack NorWhite · Khoj ↑").
- the demo's role switch in settings → a demo toolbar outside the app.

## count

66 screens and states: 13 keep (restyle only), 23 change, 30 new. Home (1.1–1.4) touches the most others, so it goes first.

## home: the questions the design has to answer

1. What leads when nothing is personal: one shelf story, a gathering, or a rotation of both?
2. When something personal is waiting, does it take the card, a band on the page, or both?
3. How do several gatherings in several cities sit without becoming a list?
4. Where is the pass on the day, at one tap, for every option?
5. What does someone who has never attended see first, and what does it invite them to do?
6. Where does the dust live on home: a header drawing, behind everything, or as the content itself (images forming from it)?
