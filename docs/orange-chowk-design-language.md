# orange chowk · the people app

## design language & working dictionary

10 december 2026  /  edition 01  /  founder · Ayush Gulati

> every dot is a creative. the orange one is you.

think of the moment you recognise someone across a courtyard. you can see the whole gathering, yet one person comes into focus. that shift in attention is the organising idea for this design.

this guide accompanies [orange-chowk-people-app-architecture.md](orange-chowk-people-app-architecture.md). it updates the design discussion in appendix b. the architecture still governs access, pricing, consent and operating rules. the ten decisions below guide the experience. the copy, timings, layouts and motion studies are candidates for testing.

## 01  /  five compositions

choose the composition by what the person is trying to do. a single journey can move through several.

| composition | what gets the space | where to try it |
|---|---|---|
| moments | one gesture, a formation, a few words. give the response time to land. | first welcome, acceptance, the handshake |
| exploration | one invitation into the wider world, with an obvious way to see what else is here. | home, the shelf, upcoming gatherings |
| utility | the task comes first. keep the input, result, price or pass in view. | pulse search, applications, checkout, the door |
| collections | let people scan familiar names, dates and small visual cues. preserve their place when they return. | your rooms, your people, saved resources |
| reading | a comfortable column of type. let the dust settle at the edges and show artwork in full colour. | real talk stories, letters, pricing insights |

**one journey to test** · start with a studio story on the shelf, read it, find its founder through pulse, add them to your people, then return to the exact paragraph. the layout can change at every step. the reader should always know where they are.

## 02  /  movement follows intent

- **ceremonial** · try 2.8 seconds for a mark taking shape. the person directs the moment.
- **exploratory** · try 1.2 seconds for a formation on the shelf to open into an image.
- **functional** · try 0.4 seconds or less for a tab or a return to results. show a ready pass immediately.

these are first trials. give visible feedback on contact. accept the next action while dust is moving. when someone changes direction, carry the particles forward from their current positions. a fast second tap, back or a change of tab must work. when motion is reduced, preserve the final meaning in a still composition.

## 03  /  the bottom card

| state | behaviour | working line |
|---|---|---|
| action | name one commitment. keep its cost or consequence next to it. | ask for a seat · ₹{fee} if invited |
| explore | name the destination or the contents. let people open it by tap, pull or keyboard. | rooms · your people · notes |
| resting | let the card recede when a person is reading or has nothing to do. | no filler line needed |

save, share, edit and search can sit beside the thing they affect. never hide a necessary action behind an unlabelled gesture. when the keyboard opens, keep the active field, its action and any error visible. on close, return focus to the opener.

## 04  /  type, light and colour

start in dark. retain light mode as part of the system. define colours by purpose so both modes can express the same hierarchy. the first study tests near-black space, warm ivory dust, softer secondary type and a clear orange accent. these are studies in contrast, with no final palette or font chosen.

**orange marks a moment of attention.** the personal dot is its most recognisable use. a ceremonial threshold, a consequential action or something waiting for you can earn it too. if two orange elements compete, decide which matters first. use words or shape to carry the meaning as well.

titles can take a breath. names and results should scan quickly. reading can use a quieter, more generous measure. preserve people's spelling, accents and chosen casing. test long names, narrow widths, larger text and bright daylight. allow the original colours of a creative's work to come through.

## 05  /  the story of dust

at close range, you should be able to follow one point. from farther away, the relationships between those points draw the space. a particle stands for a person in the story. the drawings reveal no directory, headcount or live location.

| expression | what it means here | what to test |
|---|---|---|
| symbolic | four entrances form the chowk. the arch is a threshold. the circle is a room. | can you recognise each silhouette when still? |
| spatial | your point has a place among others. | can you follow it through a change of perspective? |
| responsive | a gesture moves the nearby group. | does a small movement have a local response that settles gently? |
| transformative | a shared field becomes an individual mark or reveals a work. | can you see where the new shape came from? does the original artwork return intact? |

the particle engine has its own research phase before the redesign goes to Claude Code. the long-term aim is a recognisable material for the entire orange chowk ecosystem. keep the forms legible enough to travel from a phone to a projection or a still. leave the rendering stack open until comparisons on real devices.

## 06  /  sound and touch

try one quiet sound when a mark settles, or a short tactile response when the card meets the finger. save the richer sound for the handshake. leave reading and ordinary navigation quiet. sound is optional. respect silence and device settings wherever supported. support independent preferences for sound, motion and haptics. the experience must make sense with all three off.

## 07  /  across devices

design for web, ios and android from the outset. the way a person finds a gathering or recognises their mark should survive a change of device.

- protect the shape, the orange point and readable text first. reduce blur, trails, background motion, render resolution and decorative density as needed.
- choose quality from observed behaviour. keep a lightweight and a static version. pause hidden scenes and avoid spending power behind a keyboard or a long article.
- render critical controls and information independently of the particle surface. test a failed renderer while opening a pass, paying, searching and reading.
- test a budget android phone, an older iphone and a desktop browser. record the device, first usable action, input delay, sustained frame times and battery or heat changes. final support limits are open.

## 08  /  the first visit

**the landing tells our story. the app becomes their story.**

start with a real detail from a room. show what a creative brought to it, what someone took away and where the conversation went next. try “join orange chowk” for the application and “welcome home” for the route into home. pair the second with “explore gatherings and stories” if the destination feels unclear.

the introduction to the dust is short and skippable. let the first touch teach the first gesture. a gathering or article link opens directly on its destination. returning visitors can act immediately. joining for the first time has its own ceremony, the handshake. renewal restores access without repeating it.

## 09  /  moving through one place

the web experience should feel like an app. moving in brings a detail closer. going back returns someone to the same item, query and scroll position. switching between home, pulse and you keeps each place intact. the card unfolds within the current space.

respect browser history, device back gestures, ordinary scrolling and direct links. each gesture has a visible alternative. keep long-form public stories readable from a shared link. never make someone navigate a 3d scene to get to their pass.

## 10  /  our voice

write like the person who opened the studio door. use the details they would remember. if a line sounds like it could have come from any ticket desk, fundraising appeal or subscription service, write it again.

- write orange chowk and our interface in lowercase. respect people's names, company names and words they enter.
- speak to creatives. internal access labels stay inside the product team.
- lead with a verb that tells someone what will happen. “ask”, “join”, “enter” and “rsvp” mean different things.
- let a welcome be personal. let a receipt be exact. state the amount, term, next step and any relevant restriction before someone commits. use plain financial language when it prevents confusion.
- only mention shared history when it really happened. give people room to decline. never invent a note from the founder or a reason for a decision.

---

# the orange chowk dictionary

## words with a particular meaning

| word | use it for |
|---|---|
| gathering | what someone can attend. real talk is one kind of gathering. |
| seat / pass | the place they request / what they show at the door once confirmed. |
| room | a gathering someone was physically part of. it stays under you. |
| insider | a creative we have met at an offline gathering. a receipt alone cannot say that. |
| your people | a private collection. adding someone sends them nothing. |
| say hello | asking for an introduction. contact details change hands only by mutual agreement. |
| pulse | our voice, the directory and our shared knowledge. replies use specific actions. |
| the shelf | a shared, hand-curated space. save a find privately or suggest something for review. |
| the handshake / your mark | the welcome someone helps shape / the identity they take away. |
| apply / join / enter | request consideration / take up an available place / step into something already open. |
| rsvp | respond to an actual invitation. approval, a fee or a final confirmation needs its own clear words. |

## first copy sheet · working lines

each row is a different state. the amounts, names and dates in examples must come from the actual record. the introductory annual price is ₹1,200. gathering fees vary.

| where | words to try |
|---|---|
| first encounter | every dot, a creative. the orange one is you. |
| home, between gatherings | from a studio in jaipur, a playlist for a long afternoon. |
| applying to join | tell us a little about what you make.  /  apply to join |
| gathering application | what draws you to this conversation?  /  ask for a seat |
| sent | it’s with us now. we’ll write if there’s a place for you. |
| acceptance, before confirmation | Aanya, we’d love to have you in the room. |
| complimentary invitation | we’ve set a seat aside for you. can you make it?  /  rsvp |
| referral | we trust your judgement. who would you bring into this conversation? |
| individual decision, in the app only | not this time. |
| gathering closed | this room is closed. |
| before confirming a seat | hold my seat · ₹{fee}  /  seats can’t be cancelled or transferred. |
| payment pending | we’re checking whether your payment went through. please wait before trying again. |
| confirmed failure | your payment didn’t go through. try again |
| confirmed seat | you’re in, Aanya.  /  show my pass |
| after attendance | what stayed with you? |
| after a missed gathering | we missed you at {studio}.  /  explore what’s next |
| invitation to join | join orange chowk · ₹1,200 for one year  /  renew by choice. gatherings are separate. |
| the handshake | draw a line around your dot. see what takes shape. |
| first search | who are you looking for? |
| no match | we couldn’t find a match yet. try another city or a broader craft. |
| your people | what would you like to remember about Dev? |
| introduction | if you both agree, you and Dev will each get the other’s whatsapp number. |
| discoverability | other members can find you in pulse. you can turn this off at any time. |
| shelf suggestion | what made you want to pass this on? |
| contribution | think of your last three projects. what did you make? |
| too little evidence | we need more comparable projects before we can share a range. |

**read it back before shipping.** can the person tell what happens next, what it costs, who will see it and whether they can change their mind? if a line needs two readings, simplify it.

---

# dust studies · research notes 01

**first question** · can the same orange point remain recognisable as a square becomes a circle and a circle becomes a mark?

the companion motion study tests a courtyard with four entrances, a gathering that makes space for the dot and a personal form. it uses generated points in three dimensions, perspective and an original sound sketch. all shapes are illustrative. no personal information is involved. this is a visual experiment, separate from production code.

- **orange-chowk-dust.mp4** · watch the 16-second sequence once with sound, then once in silence. does the orange point hold your attention through both transitions?
- **orange-chowk-dust.html** · open the downloaded study in a browser. drag to turn the chowk, touch the circle or draw a line in your mark. the type, four arches and sixfold repeat are exploratory. this silent sketch runs locally and draws to a 2d canvas from 3d positions. a drawing lasts for this session. use “save mark” to keep a still. the lower-density setting and stills are starting points for device tests.

## references worth opening

| reference | what the source describes | experiment for orange chowk |
|---|---|---|
| [ART+COM Studios · kinetic sculpture](https://artcom.de/en/?project=kinetic-sculpture) | suspended spheres shift from independent movement into readable forms. | choreograph the moment people gather. hold long enough to read the shape. |
| [Google Data Arts Team · 100,000 stars](https://stars.chromeexperiments.com/) · [camera notes](https://web.dev/case-studies/100000stars) | a rotating scene and changes of field of view carry the viewer between scales. | track a single point into a room. minimise camera travel and keep text steady. |
| [Niccolò Fanton · flow field](https://flowfield.niccolofanton.dev/) | a moving field, changing target forms and pointer forces. | compare a gently settling movement with constant turbulence. start with trails turned off. |
| [Bruno Imbrizi · interactive particles](https://tympanus.net/Tutorials/InteractiveParticles/) · [process](https://tympanus.net/codrops/2019/01/17/interactive-particles-with-three-js/) | a texture stores a short history of touch for local displacement. | let a gesture leave a brief trace. protect tapping and scrolling outside the artwork. |
| [Dominik Fojcik · dreamy particles](https://tympanus.net/Tutorials/DreamyParticles/) · [process](https://tympanus.net/codrops/2024/12/19/crafting-a-dreamy-particle-effect-with-three-js-and-gpgpu/) | pointer speed affects repulsion, with a force toward the original shape. | try the smallest ripple that makes touch feel human. compare with a still room. |
| [Phantom Studios · volumetric portraits](https://tympanus.net/codrops/2025/06/30/invisible-forces-the-making-of-phantom-lands-interactive-grid-and-3d-face-particle-system/) | a colour image and depth map drive a layered image in space. | try one authorised artwork on the shelf. restore the exact image as soon as the reader opens it. |
| [Igloo Inc. · footer](https://www.igloo.inc/) · [technical write-up](https://webgpu.com/showcase/igloo-inc-procedural-crystals/) | the write-up describes a particle field taking a different shape for each destination. | keep the feeling of one material across tabs. every destination must work without hover. |

the references above come from project descriptions and technical write-ups. the hardware comparisons are still ahead. the study uses original geometry and motion. no third-party scene or artwork is reproduced.

## before choosing an engine

1. **compare the same movement.** test a still formation, a lightweight projected point field and a gpu version with persistent particle motion. keep composition, duration and gesture identical. test density and lens effects independently.
2. **compare the cost.** start with fewer passes and a smaller drawing buffer. add depth blur or bloom one at a time. test the same gesture after several minutes, with the phone warm. record missed taps, time to first usable screen and the slowest frames.
3. **compare the meaning.** show the study without its captions. ask what the person followed, when it felt like a gathering, and whether the final mark felt like theirs. use that evidence to choose which movement to develop further.
4. **test failure deliberately.** turn motion and sound off, hide and reopen the page, interrupt the transition, remove graphics support and open the pass directly. an attractive effect that blocks an action needs another pass.

engineering references · [webgl best practices](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices) · [reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) · [page visibility](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API)

**how far we got** · the interactive sketch was exercised in a simulated page with a canvas renderer. checks included switching scenes mid-motion, drawing, saving, resetting, reduced motion and the fallback when the drawing surface fails. visual checks used rendered frames. live browser behaviour, touch on physical phones, sound on devices and sustained performance still need verification.

**still open** · the final typefaces, exact spoken vocabulary, ritual, sound signature, particle renderer, quality thresholds and physical device tests. research and a small set of representative flows come before a redesign handoff. start with the welcome, the shelf, pulse results, your people and a real talk article. check the pass separately under poor conditions.
