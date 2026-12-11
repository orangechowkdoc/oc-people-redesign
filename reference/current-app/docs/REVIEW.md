# Design critique: the people app demo (app-one.html), iPhone 17 · 10 dec 2026

Method: dual-agent (A: design review from screenshots · B: Impeccable detector + browser overlay), plus a separate tap-only walk-through of every journey in a Safari tab. Judged as a user, not against any rule book. Screenshots are in `shots/` next to this file, named by id (`<id>.jpg`, reduced to 600 px wide).

## Overall impression

The drawings are the best thing in the app and the type never rises to meet them. The arch turning orange, the dust QR, your dot joining the club ring, "this is you" in pulse: those are authored for orange chowk and nobody else. But cover the drawing and most screens are black, one centred grey line after another: the standard dark "premium" kit, which could belong to a meditation app or a wallet. The big moments are carried by the picture alone; the words stay dim and the same size as everything else. Biggest opportunity: make the moments feel like moments (you're in, the pass, before we close), and make the card do one clear job.

## Design health score (Assessment A)

| # | Heuristic | Score | Key issue · what earns the next point |
|---|---|---|---|
| 1 | Visibility of system status | 2 | headlines sit dim; nothing confirms a note saved or a person kept · F2, F9, F11 |
| 2 | Match with the real world | 3 | warm plain language; "let go", "memory", "the shelf", "pulse" need a beat · F14 |
| 3 | User control and freedom | 2 | sheets with two backs going to different places · F7 |
| 4 | Consistency and standards | 2 | the card is an action, a menu, a list of names or a status · F5 |
| 5 | Error prevention | 3 | slide-to-pay is a good guard; "keep it" vs "share it with the room" look equal · F8, F4 |
| 6 | Recognition over recall | 2 | actions live only as a line with ↑ · F5, F6 |
| 7 | Flexibility and efficiency | 1 | pass is one tap; nothing else has a shortcut (kept people, recent asks) |
| 8 | Aesthetic and minimalist | 3 | restrained, beautiful in places; dead space inside sheets, faint text · F13, F16 |
| 9 | Error recovery | 2 | "pay another way" promised but only "try again" offered; dead ends after not this time / nothing open · W8, W10 |
| 10 | Help and documentation | 2 | helper lines good; the card and the slide never explain themselves · F15 |
| **Total** | | **22/40** | **Acceptable: a strong idea, significant work before people are happy** |

## Design specificity verdict

**Reviewer:** mostly authored for this community. The dust drawings and the copy ("show this at the door.", "not a friend request.", "no money left your account") are specific. Everything around them is generic dark UI. Nothing visual feels Indian or made by hand; vermilion carries the whole identity.

**Detector:** nothing flagged. `detect` on app-one.html, URL scans at 402x874 (with and without `?ready`), and the in-browser overlay on home, you and pulse all returned no anti-patterns. That means none of the stock template patterns it looks for, not that the layout is good: it doesn't judge hierarchy, contrast in motion, or the card.

## What's working (keep)

1. **Drawings that change with the stage and mean something:** grey arch → orange arch at "you're in" (n18dpn), chowk → QR at the door, your dot moving closer to the club ring with each question and joining it as "number 148" (69eg6h, 00lxqn, 3c6xuc), two figures meeting your dot in pulse (crohq3).
2. **The paying ring melting into "you're in"** (n18dpn): the best interaction in the app.
3. **The voice:** "a seat is yours, Aanya. say you're coming and it's held." (b52ak7), "you've been in the room. so the door is already open. no questions." (ve39zj), "not this time… the room was small" (cu2ru2).
4. Also good: the pass one tap from home; @-tag chip that opens the person with "← your note"; let go with undo in place; the gathering page reading like an invitation.

## Priority issues

**[F1 · P0] The pass at the door is a grey, moving, inverted QR made of dust.** (k608gu, 3toh39) A volunteer checking fifty phones at 7 pm in a crowd needs a still, high-contrast code. Round dust modules, cream on black, low contrast and motion are four separate scan risks. *Fix:* once the pass opens, the dust settles into a still, square-module code on a light card, brightness up, dust as the frame around it; name large under it so the door can read it without scanning. This may be the one screen that breaks the dark look on purpose. *Command:* /impeccable harden.

**[F2 · P1] The big headlines are dim.** (n18dpn, ama0ge, crohq3, 8xhv7u) "you're in, Aanya.", "thank you for coming.", "this is you" and "a seat is yours" sit at about 60% grey; only "welcome home" and "show this at the door." are full cream. The eye lands on the drawing first and the headline last. *Fix:* headlines full cream on arrival; if the dim is part of a reveal, it finishes within ~600 ms. *Command:* /impeccable typeset.

**[F3 · P1] Big moments use the same template as ordinary screens.** "you're in", "you're here", "your rooms" and "the shelf" are all drawing → centred headline → grey line. The end of the gathering ("before we close", morning after) is the weakest part of the arc, and the end is what people remember. *Fix:* give the two or three peaks something no other screen has (scale, hold, dust drifting into the card); make "before we close" a room moment, e.g. the chowk filling with everyone's dots and yours joining. *Command:* /impeccable delight.

**[F4 · P1] "before we close" is a plain form in a half-empty sheet.** (28f1v2, 2iy0tk) The question is body size at the top; the bottom 55% is black; "keep it" and "share it with the room" are two text links with no sign of which is the main one. Same for "send as Aanya / send anonymously". *Fix:* the question as a headline, one clear main action with the other quieter beneath, sheet sized to its content. *Command:* /impeccable layout.

**[F5 · P1] The card does four jobs in one look.** Closed, it can be an action ("i'm coming · ₹1,200 ↑"), a menu, a list of names ("Khoj · NorBlack NorWhite · Khoj ↑", mn3abd, reads like a bug), or a status ("making room"). Sometimes you tap the line then a pill, sometimes it opens itself; pulling it up from its text does nothing; the slide looks like a button and tapping it jumps the page. *Fix:* two grammars only. Action: the slide, visibly draggable (a faint ››› trail, the knob nudging once). Drawer: a small caption plus a preview. Never a list of names in the closed card. One rule for opening it: tap or drag anywhere. *Command:* /impeccable clarify, then /impeccable polish.

## More findings (design)

- **F6 · P2 · tabs.** Dotted outline icons at ~50% grey; home and pulse are hard to tell apart. *Fix:* use the app's own drawings (chowk square, two dots meeting, one dot in a ring), solid when active.
- **F7 · P2 · two backs in sheets** (lfqa91, 0e0ezi, cgz9hx, uev1q3). "← who was there" at the top and "← keep Riya" inside the sheet go different places. *Fix:* when a sheet is open the page's back dims; swipe down closes.
- **F8 · P2 · keep sheet** (cgz9hx). Title and button both say "keep Riya" at the same weight; the button floats. *Fix:* title "why keep Riya?", a field with a visible edge, one clear "keep".
- **F9 · P1 · new-note sheet is see-through** (343sld). Old notes show through and collide with the vermilion typing. *Fix:* opaque sheet; type in cream; vermilion only on the resolved @tag.
- **F10 · P2 · scroll collisions** (4qful7, xpe6ov). "thank you for coming." slides under "orange chowk"; "the question" under "← home". *Fix:* a fade under the top line.
- **F11 · P2 · person page** (lai6hy). Name, craft, kept note, "4 rooms together", instagram all the same grey; the kept note (your own words) is the dimmest and matters most. *Fix:* name, then the kept note brighter, then the rest.
- **F12 · P2 · pulse results** (lyktwx, vembpn). Two names in a big empty card with no reason; a photographer "found" for a ceramicist looks wrong. *Fix:* one line of why per person, in their words; each figure with one trait from their craft; every result opens.
- **F13 · P2 · dead zones** (e175ts and the settings / who-was-there / keep sheets). Text in the top third, the rest black. *Fix:* size sheets to content; join "where" and "with" on the gathering page.
- **F14 · P3 · labels.** "let go", "memory", "making room", "suggest a pick" are clear only once you know the app.
- **F15 · P3 · slide not labelled as a slide** (e175ts, 8xhv7u). See F5.
- **F16 · P3 · functional grey text too faint** ("doors open 3:33 pm · khirkee extension", receipts) at a bright door. *Fix:* nothing functional below ~60% cream.

## From the walk-through (things that break the experience)

- **W1 · P0 · make your mark is blank** (tbloru, dnfpz5, o8q0nr, elijfa). After "number 148", no title, instruction or keep slide; then the dust vanishes across the whole app until reload, and the reload loses the membership. Happened in both the new-member and insider runs.
- **W2 · P0 · typing lost on first focus** in the keep note, the room note and a new note (cgz9hx, bjgjl3, ymdjan). To confirm by hand on a phone (could be the simulator typing too fast).
- **W3 · P1 · taps dropped during morphs and right after load** (fpbra5, foffhf, p02kla).
- **W4 · P1 · "our yes" quotes an answer she never wrote** (eiq4vn, 1vn5pm): question 3 sent blank, then the yes says "your answer about honest feedback stayed with us".
- **W5 · P1 · pulse only knows its two sample asks** (architects in jaipur, a photographer in delhi); anything else returns nothing, with no "nobody yet" screen. Sample-data limit, but it looks broken in a demo.
- **W6 · P1 · free, insider and member look the same.** Free and insider "you" are identical (qe2qrv, 5a266v); the insider only learns it at the club door; number 148 isn't shown after joining.
- **W7 · P2 · notes written in the room don't show in "your notes"** (ao1xg8); the room page shows only who was there.
- **W8 · P2 · dead ends:** the free home card has no action (7nhrc9); not this time, nothing open and a new account stop with nowhere to go (cu2ru2, k9dk56, syssr7).
- **W9 · P3 · small:** "pay another way" promised but missing (4tklxo); club price shown twice (qbuhvj); both asks open with "what do you make?"; "loved it" preselected; note times disagree; "oct 26" reads as a day.
- **W10 · Safari bar:** tabs sit ~30 pt above Safari's bar and are not cut. What goes under it is the card's lower edge and the end of long lists (last row of your rooms, lfqa91). Moving buttons lower would make it worse; pad lists by the bar's height instead. Added to the home screen there's no bar and the card can stay where it is (agreed).

## How free, insider and member could look different (Ayush: "yeah, more visually")

1. **Your dot.** Free: an outline ring. Insider: a solid cream dot. Member: solid vermilion. Everywhere you appear.
2. **The chowk fills in over time.** Free: only the outer square. Insider: inner walls, one faint dot per room you've been in. Member: the full square, lit, with paths leading out.
3. **The card's edge.** Free: a plain grey hairline. Insider: the dotted orange, dim. Member: lit and slowly breathing.
4. **A line on your page.** Insider: "in the room since mar 2025 · 11 rooms". Member: the number as a small dust seal under the name.
5. **Pulse for free and insider is a door, not a wall:** a blurred constellation with your dot outside the square, showing what joining looks like.

## Persona red flags

- **First-timer from an instagram link** lands on the gathering page: the arch is lovely, but no photo of Khoj, no host face, no sense of who goes; "real talk" unexplained. A drawing alone doesn't earn ₹1,200 from a stranger. Won't know the pill is a slide or that the card holds actions.
- **Member at the door, 7 pm, crowd, bad signal:** waits for dust to settle into a grey, moving code. The riskiest screen (F1).
- **Low vision:** dim headlines and meta (F2, F16); "you're in" is signalled only by the arch turning orange.
- **One-handed on the move:** actions sit well in the thumb zone; backs at top centre are far, and doubled (F7).

## Questions to sit with

1. If every drawing were removed, would anyone know this is orange chowk? What carries the brand while the dust is still loading?
2. Should the pass be the one screen that breaks the dark look (bright, flat, still) because a door is a real-world moment?
3. Why is "you're in" quieter than "welcome home"? Which should be the loudest screen in the app?
4. The card does four jobs. What if it did only one, the next action, and menus lived elsewhere?
5. "before we close" is the room's last word: private (a sheet) or communal (the whole room drawn, your line joining others)?

## Not tested

The door scanning the pass as its own moment (no control for it); the end of make your mark (blocked by W1); keyboard overlap; an insider's pulse; light mode; a real payment sheet; a physical phone.
