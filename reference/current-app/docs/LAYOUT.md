# Layout rules: one ecosystem (18 Oct)

Every screen is one of four **registers**. Pick the register, and the positions below are fixed: never invent a gutter, a head position or a card size per page. Values are stage pixels (phone 390×844, iPad 1180×820, desktop 1440×900). Motion follows DESIGN.md §6; parts and their code live in `components.html` (the element sheet), values in `styles.css`.

## 1. The stage (every team screen)
| | phone | iPad | desktop |
|---|---|---|---|
| side gutter | 24 | 80 | 120 |
| nav | inside the card (`OCNav.phone`) | words top-left at 40/30 + cream capture top-right (`OCNav.wide`) | same as iPad |
| dot field grid | 9 | 10 | 10 |
| corner radius | 48 | 28 | 16 |
| the card, closed (l / w / top / h) | 8 / 374 / 640 / 250 | 780 / 320 / 668 / 200 | 980 / 340 / 742 / 200 |
| the card, open (top / h) | 92 / 744 (floats 8 above the bottom) | 210 / 660 | 250 / 700 |
| sheet padding | 44 26 28 | 44 28 28 | 48 36 32 |

The card grows straight up in place to the open values (from `reference/gatherings.html`, the golden page); closed, it always bleeds off the bottom edge (no gap under it) on team screens. One card per screen. Its closed face is always the three-part summary row (number · the one action with the six-dot glyph · number).

## 2. Registers
**A. A tab's own screen** (gatherings, people, brands, pulse): headline at top 66 / 100 / 100, size 24 / 30 / 32. One line under it in mono (what you're looking at · sample data). The picture is the screen; lists sit in the left column (phone: full width; iPad 560; desktop 640) and stay clear of the card. **Today is the one exception**: its own composition (`reference/today-phone.html`: centred intro at 76, card 8 / 374 / 628 / 260, nav at 128 in the card; on iPad/desktop the moment is centred on the page axis, 590 / 720, with "the day" in the left column at the gutter), never copied to another screen (DESIGN.md §8).

**B. A page inside something** (a gathering's section: requests, content, guests, talk, wrap-up, check-in; a person; a brand; you): the way back first, "‹ NBNW" / "‹ pulse", plain text 15px in `--sec`, 44 tall (`.oc-way`), at top 66 / 100 / 100 (on iPad/desktop the nav's own word can be the way back, as on the gathering home). Headline under it at top 114 / 154 / 154, size 28 / 34 / 38, the mono line under the headline. Exceptions, on purpose: the gathering home keeps "‹ gatherings" at 46 on phone (its hero); review's applicant card sits at 56 / 94 on iPad/desktop (the hero of that screen); check-in has no text headline (the live count is the headline). The way back always lands you where you came from (`?back=<door>`).

**C. A moment** (opening, quiet today, a pass, welcome home): one centred thing, nothing else. No nav until the moment ends. Opening (frozen 18 Oct): phone card floats 8 above the bottom (8 / 374, 236 tall); on iPad/desktop everything sits on the vertical centre axis and the card (400 wide) is centred at the bottom, touching it. **People** is register A where the globe stands in for the headline.

**D. The guest's side** (landing, seat link, member's page, recap, pitch, a studio's page, a mail as received; the mails page itself is team-facing, register B): no nav; "● orange chowk" top-left at the page gutter, 26 / 40 (phone / desktop), top 30, whatever the reading column's offset, a small mono note top-right. Reading column measure 640 on desktop. The card, when there is one: phone 8 / 374 / 678 / 158, iPad 780 / 320 / 668 / 200, desktop 980 / 340 / 742 / 200, with a grabber; it floats 8px above the bottom on phone (no nav inside) and bleeds off the bottom on iPad/desktop. Never a small oval or a pill-sized card. A card outside a scrolling page is clipped by the stage so it bleeds off the bottom. **Phone fit (rule, 19 Oct):** a guest page on a phone always fills the width; its stage height follows the real screen (680–920), shorter screens (instagram's in-app browser) tighten the gaps and the picture, never the type; the card stays 8 above the real bottom; with the keyboard up the sheet ends just above it and only its fields scroll. Recap has no card on purpose (its one action is the film).


**The guest card, locked (Raghu, 20 Oct: "the card looks perfect, lock the sizes").** Every link we send (your seat, a member's home, the seat link) uses these; code takes them from here, never re-invents them.
- **phone fit (20 Oct, Raghu: "on a 14 Pro / Pro Max everything looked oversized, keep it slim and lean"):** a real phone never scales the page up. k = min(1, width/390, height/680); the stage is width/k wide and height/k tall (height clamped 680–920). So a 430-wide phone gets a 430 stage at true size: same type, same marks, same card height, more air at the sides (the card spans width − 16, the picture and words stay centred, gutters stay 26). Only phones narrower than 390 (or shorter than 680) scale the whole stage down. iPhone mode in the map is still the 390 reference.
- **phone** (390 wide, height = the real screen 680–920): closed 8 / 374, top H − 166, 158 tall, radius 46, floating 8 above the bottom; grabber 38×5 at top 10; summary row padding 30 26 0 (number 24 · the one action 15 under the six-dot mark · number 24, labels 11); one mono line at top 112, centred. open: grows straight up to top 92 (52 on the shortest screens), height H − 8 − top; sheet padding 44 26 0.
- **iPad 1180×820:** a moment (register C): 400 wide centred (left 390), top 610, 250 tall, bleeding off the bottom; open top 170. A page with reading beside it (a member's home): 780 / 320, top 668, 200 tall; open 210.
- **desktop 1440×900:** a moment: 400 wide centred (left 520), top 690, 250 tall, bleeding; open top 200. With reading beside it: 980 / 340, top 742, 200 tall; open 250.
- grows over 620 ms (`--t-grow`), backdrop .55, sheet fades in after 200 ms; phone sends with the slide, iPad/desktop with send → vermilion confirm. Closed line under the row: what's true about the link ("a link only for you · open till …" or the real end of a hold), never scarcity it can't prove.

## 3. Type
- Outfit 300/400 (500 only on the calm pill), Geist Mono 10px for metadata. Two weights per screen at most.
- Headline: per register above. Reading text 16–17 / 1.5. Secondary 13. Mono 10 with 0.04em tracking.
- What a person types is vermilion on a white underline (the landing's register): fields, the sentence forms (add a guest, profile).
- Lowercase: everything lowercase, our own names too (orange chowk, real talk, cities, days, months, instagram, whatsapp); only other brands' names (NorBlack NorWhite, NBNW, Lavonne) and people's names keep capitals.

## 4. Spacing
- Gaps come from a 2-step scale: 4 · 8 · 12 · 16 · 22 · 26 · 34 (inside a list row 8–12, between rows 0 with a hairline or 18–26 without, between sections 26–34).
- Rows are at least 44px tall to tap (phone), 40 on iPad/desktop.
- Hairlines are `--line`; never boxes around list items.

## 5. Controls (see the element sheet)
- One action per screen lives in the card. Everything else is plain text ("← back", "not yet", "undo") or a pressed word with a vermilion dot (`.tpick`).
- Sending: phone slides (`.oc-slide`), iPad/desktop send then confirm in vermilion (`.oc-send`). Undo for 10 s after anything that leaves.
- The card grows over `--t-grow` (620ms), open and close exact reverse; switching is a 28px slide.
- The + (capture) is a quick add over the current screen, context from `<meta name="oc-context">`; it never navigates (`specs/quick.md`).
- Moving between items: plain ← → (44px), looping, keyboard too.
- Errors are plain lowercase sentences in cream, never red.

## 6. The element sheet
`components.html` shows every shared part live with its one rule; open it before building a screen. Shared classes in `styles.css` (18 Oct, additive; pages keep their own copies until they are next touched, then switch):
- `.oc-way` the way back · `.oc-fld` (+ `.lb`) a field · `.oc-say` a sentence form · `.oc-add` add another · `.oc-note` a small hint · `.oc-err` a plain error · `.oc-hop` ← → between items
- already shared: `.calm`, `.calm-quiet`, `.oc-slide`, `.oc-send` + `.confirm`, `.oc-undo`, `.tpick`, `.towner`, `.oc-card`, `.sumrow`, `.sheet`, `.grab`, `.wdot`, `.fly`, talk (`OCTalk`), nav (`OCNav.phone` / `.wide`, geometry in `OCNav.CARD`), `OCMotion`
- page CSS still (one or two pages, shown in the sheet): pulse home's hairline rows (`.hrow`), the gathering's door list (`.door`). Promote when a third page needs them.
Don't redefine `.back`, `.note`, `.fld`, `.hop` globally: pages use those names for different things.
