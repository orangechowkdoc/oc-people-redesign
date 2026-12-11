# orange chowk — the people app
## product architecture & decision record

**version:** 1.0 · 10 december 2026  
**founder:** Ayush Gulati  
**status:** high-level product architecture agreed; design exploration next  
**audience:** orange chowk, Claude Code and anyone working on the product

> the app shouldn't become the chowk itself. it should make the chowk accessible to you, wherever you are.

### how to use this document

this is the consolidated record of the founder's discussion following the original app story, screenshot review, GPT's product critique and Gemini's independent review. where the earlier brief and the subsequent discussion differ, the later founder decisions take precedence. this is a product constitution and architecture, not a final screen specification or a command to implement immediately.

- **agreed:** the direction and business rules established during the founder discussion.
- **design exploration:** the implementation, interaction, visual expression or precise entitlement still needs to be experienced in a prototype.
- **open:** a policy or technical question not yet explicitly settled. do not silently invent a rule.

all orange chowk-authored interface language is lowercase, except people's names and other companies' names. preserve intentional user-entered casing. access-level terms such as “free user” are internal labels; externally, these are creatives, not lesser members of a hierarchy.

---

# 01 — purpose of the app

orange chowk is a creative ecosystem and curated community, not an events company. the people app holds the individual's relationship with that ecosystem.

three primary experiences must be served:

1. **gathering-first:** someone joins gatherings and uses the app to discover, book, attend and remember them.
2. **community-first:** someone joins the curated community, perhaps from a city where we have never hosted a gathering. the whatsapp circles, pulse, personal identity and exclusive resources are meaningful even without attendance.
3. **open-access creative:** someone creates a basic profile, reads public content, receives announcements and may attend gatherings or eventually apply for membership.

these experiences overlap. a gathering attendee can become a member; a member need not attend a gathering. a new creative must have a meaningful first experience before either happens.

people pay to access the curated community, not to buy an app. the app makes that community accessible and useful. membership conversion is a primary business objective, and membership privileges should be visibly desirable rather than hidden or repeatedly advertised.

**ecosystem boundaries:** gatherings are the physical experience; whatsapp is the conversation layer; the people app is the personal relationship and discovery layer; the OS supports operations. the bridge is outside this product's scope for now. the underlying people database should eventually be reusable by it, without building bridge features or policies into this launch.

# 02 — navigation

retain three primary tabs for everyone. vary relevance and permissions, not the fundamental structure.

| tab | mental model | responsibilities |
|---|---|---|
| home | what is orange chowk doing? | gatherings, experiences, real talks, the shelf, editorial highlights and what we're working on |
| pulse | how can orange chowk help me? | people discovery, introductions, personal discovery, communications and collective intelligence |
| you | what is my journey with orange chowk? | identity, seats, rooms, your people, notes, saves, membership, whatsapp circles and settings |

home gives contextual priority to what matters now. pulse gives contextual priority to a communication or query that needs attention. you holds identity and what the person has accumulated. the shelf is a destination within home, not a fourth primary tab. cross-links are welcome where context requires them; each feature must have one clear primary home.

# 03 — home

home is **the world of orange chowk, not a gathering dashboard**. it should feel alive even if the person has never attended a gathering or nothing is planned in their city.

- show the wider ecosystem, across cities, with personalised relevance. a creative in jaipur should still feel connected to what is happening in mumbai.
- give the shelf, real talks, experiences, creative spotlights and other initiatives genuine moments in the limelight.
- make a person's upcoming gathering, acceptance, payment action or pass prominent when personally relevant. urgent functional actions must be easy to reach.
- support multiple simultaneous gatherings rather than assuming only one event is relevant.
- do not stack everything into a conventional dashboard. the composition, rotation of highlights, browse entry points and precedence rules will be explored in design.

# 04 — pulse

pulse is **the voice of orange chowk**, not an independent ai character, a marketplace or a generic chatbot.

it has three connected areas of intelligence:

- **who we know:** an intelligent directory of the curated community. find creatives and studios, explore their practice, remember people and request a warm introduction.
- **what we collectively know:** member access to community-derived knowledge and pricing insights. present this as a distinctive, well-designed capability of pulse, with data collection from day zero and insights released when meaningful.
- **what we know about you:** relevant assistance grounded in profile information, shared rooms, your people and other explicitly permitted data. e.g. “who was that architect i met in delhi last year?”

pulse is also the inbox for communications from orange chowk. creatives without membership can receive relevant messages and see the value of paid capabilities, but cannot search the actual curated member directory or obtain exclusive insights. the precise preview or discovery experience is deferred to the prototype.

**search:** fast keyword and natural-language search. typing “photographer jaipur” must work without a long conversation. interpret intent, city, discipline, materials, interests and relevant profile attributes. show real matching people with understandable reasons, allow refinement, and say when nothing fits. use “open to” profile attributes as filters where useful, not job listings. no invented people, skills or connections.

**llm approach (agreed direction, implementation open):** use GPT or a suitable llm to interpret natural language, map it to structured search, and present grounded results. the application database owns identity, facts, permissions and numerical calculations. the server enforces access and visibility before returning results. start with uncomplicated retrieval and structured profile fields. add semantic search, more sophisticated memory, model training or agents only if a demonstrated need warrants them. no generic web-derived creative advice masquerading as community intelligence.

**out of scope:** work opportunities aggregation, bids, job boards, commission or transaction marketplaces, unsolicited alerts when someone searches for you, in-app social chat and bridge-style matching. profile openness can support discovery without converting pulse into Upwork or Freelancer.com.

# 05 — the shelf

**pulse is intelligence. the shelf is editorial.** the shelf is a shared space for things worth discovering; not a blog index, a conventional social feed or a generic wall of resource cards.

| public content | membership-exclusive content |
|---|---|
| real talk articles | curated playlists |
| orange chowk editorials | tools and software discoveries |
| creative spotlights / our people | working resources and templates |
| other explicitly public stories | creative hacks, references and recommendations |

public editorial content should also have indexable website urls for discovery, seo and marketing. exclusive material must retain its access boundary through both the shelf and pulse search. pricing and collective intelligence have their primary presentation in pulse; related published resources and editorial references may be discoverable on the shelf and searchable through pulse.

members can suggest resources. submissions are reviewed, curated and published manually by orange chowk; nothing goes live automatically. credit contributors where appropriate and agreed. no likes, comments, followers or popularity metrics. private saves if useful. no daily publishing obligation.

**design exploration:** retain the shared dust visual language. consider spatial browsing, different particle expressions for different content, images forming from dust and revealing original artwork at full quality. photographs and artworks are content, not a reason to abandon the ecosystem's visual identity. no exact layout has been chosen.

# 06 — you

“your place within orange chowk” — a personal identity and a private record of the journey, not an ordinary social profile.

- basic profile for anyone who registers.
- a distinctive, living, shareable creative identity for active members: personal mark, name, craft, city, creative practice, current interests, professional links and membership identity.
- seats, passes, receipts, rooms, your people, private notes and saved resources, as applicable to actual history and access.
- membership status, renewal, whatsapp circles, account settings and privacy controls.

make the member page worth sharing: the mark, what someone makes, what they are exploring and the credibility of belonging to a curated community. explore both a visual membership artefact and a living shareable page; do not build another portfolio builder. membership should become aspirational, but credibility is earned, not bought. the physical ring, hallmark and any future industry credential are not launch commitments.

keep the shareable page separate from private notes, messages, searches, saves and other personal history. determine precise sharing permissions in design; revocable links are a recommended safeguard, not a settled interaction. the page pauses when active membership ends.

# 07 — membership and the handshake

membership grants access to a curated creative community across india, two chosen city whatsapp circles and one pan-india circle, pulse discovery and warm introductions, a personal creative identity and exclusive shelf resources. collective creative intelligence is an additional feature coming soon as the data matures. gatherings are booked and paid separately where applicable.

**introductory price:** ₹1,200 per year, intended for the initial months of the launch. future pricing is open and should follow response and delivered value. earlier ₹1,000 references are not the latest explicitly confirmed price. final commercial configuration must not hardcode prices throughout the interface.

new applicants go through a short manual approval process; existing insiders and people who paid for an accepted gathering can join directly. invited founders and selected collaborators may receive complimentary annual access. precise joining copy should reflect the actual route.

**the handshake:** a personal, tactile and cinematic initiation after joining, not just a payment success screen. explore an invitation, making one's unique mark, signing or sealing a numbered artefact and taking one's place in the chowk. the person should participate in making something they are proud to share. the member number remains a stable detail; the ritual is the experience. exact sequence, words, signing interaction, optional deferral and share formats belong to the design phase. avoid implying that an incomplete ritual reverses a successful payment.

# 08 — gatherings

three experiences:

- **discover:** upcoming gatherings and experiences across cities from home, including relevant access rules.
- **participate:** gathering information, application, approval, payment, status, pass and arrival. context on home; full seat and booking history under you.
- **remember:** a physically attended gathering becomes a room in the person's private journey, with relevant attendees, memories, notes and a past pass.

real talk is a conversation, not a stage-led conference. technology should support it without interrupting it. lightweight notes and tags are available for someone who wants to remember a person or thought. do not demand attention mid-conversation or automatically hijack the screen with reflection questions. feedback and occasional practice-update questions belong naturally after the gathering.

# 09 — people and connections

replace the old “keep / kept” terminology with **your people**: a private collection of people you want to remember, with an optional personal note. adding someone is not a friend request, follow or public endorsement; the person is not notified.

people may be encountered through a shared room or discovered through pulse. record the actual relationship: sharing a room is not proof of a personal conversation. people who attended a room can revisit its permitted roster; wider directory discovery is a membership privilege.

**say hello:** a member requests a warm introduction through pulse, with a short contextual reason. the recipient chooses whether to accept. exchange whatsapp contact details only with the consent of both parties. conversation then moves to whatsapp; no internal dm system. professional links may provide another way to explore a creative's work, subject to their visibility preferences.

bring relevant connections back when appropriate, such as when someone from your people is also attending a gathering, only when the necessary visibility permissions are in place. no connection counts, browsing notifications or automated work matching. introduction limits, expiry and exact decline copy are open implementation details; do not invent rigid quotas.

# 10 — communications

pulse holds correspondence from orange chowk. distinguish functional messages (acceptance, payment, reminders, renewal), personal messages (introductions and relevant connection updates), and editorial messages (letters, initiatives, shelf updates). a relevant message can also surface contextually on home.

communication back to the team is restricted to structured actions: shelf suggestions, intelligence contributions, feedback and suggestions, and reporting concerns. general questions and conversations continue through instagram and whatsapp. no open-ended support chatbot or new general-purpose ticket inbox.

avoid noisy notifications and duplicate blasts. the exact delivery rules, read states and push preferences are open for detailed design; accepted gathering applicants are notified, unsuccessful ones are not. receipts and critical changes need reliable delivery. the OS is the team-side source of communications.

# 11 — keeping profiles alive

make profile updates worthwhile, not homework. a shareable living page gives members a reason to keep it accurate; pulse benefits naturally.

- “currently” — what someone is working on, exploring or curious about.
- “open to” — collaborating, commissions, hiring, meeting other creatives or being quiet for now.
- occasional questions from orange chowk and optional practice updates after gatherings.

reuse answers already given and allow the creative to approve suggested changes to their page. do not use private notes to rewrite a person's discoverable identity without explicit permission. no mandatory repeated profile completion ritual, percentage scores or artificial engagement prompts. keep fields editable and design for stale or incomplete profiles rather than assuming everyone will maintain them.

# 12 — the open-access experience and registration

people can create an account independently of attending a gathering. public gathering and editorial information should be readable without requiring an account. the opening must clearly establish that orange chowk is a creative community, including people interested in creativity and learning, while keeping basic registration unscreened.

**registration fields agreed in principle:**

| field | approach |
|---|---|
| name | text |
| email | verify with email otp, not phone otp |
| phone | collect separately; not the login verification channel |
| city | searchable selection |
| creative discipline | allow multiple disciplines |
| designation | self-described |
| experience level | general stage, not exact years |
| instagram or other relevant profile url | accept alternatives |
| optional questions | what are you making, what are you curious about, what brings you here |

experience-stage labels such as exploring, studying, starting a practice, established, leading a studio and somewhere in between are proposed copy, not a final taxonomy. whether to ask employment/practice type and organization affiliation during this flow is open; the earlier membership meeting supports storing these separately from membership.

basic registration does not require manual approval. creatives can access announcements, public content and gathering applications through their profile. do not call them “free users” in the experience. reuse profile information instead of asking the same questions again. exact mandatory vs optional fields beyond the agreed email verification and optional introductory questions should be reviewed in the onboarding prototype.

# 13 — becoming a member

**new creative:** discover membership → create or reuse basic profile → additional relevant application questions → manual decision → payment → the handshake → choose whatsapp circles and enrich the creative identity.

**insider or otherwise eligible gathering payer:** discover membership → personal direct invitation or open door → payment → the handshake → circles and identity. no duplicate screening.

**complimentary invited individual:** team grants annual membership to the specific person's account → personal invitation → the handshake and relevant onboarding; no payment required. grant, dates and renewal remain under team control.

members choose two city groups and one pan-india group. acknowledge the community guidelines before group access. membership must be tied to the individual's approved account and designated whatsapp number; no mass sharing of unrestricted links. joining mechanics and automation limits will be defined with the OS. the rules of the groups need their own drafting.

# 14 — membership lifecycle

manual annual renewal, not automatic deductions. an expired member retains their original member number, personal mark, basic profile, gathering history, notes and your people. active benefits pause: pulse directory discovery, new warm introductions, curated whatsapp group access, exclusive shelf resources, collective intelligence and the shareable creative page. restore these on renewal without repeating screening or the handshake in the ordinary renewal path.

record actual entitlement dates for paid and complimentary membership separately from insider status and history. expiry should not erase the person or their contributions. membership removal for moderation is distinct from ordinary expiry; reinstatement, refund and revocation rules for such cases are open policy questions.

# 15 — privacy and trust

- private by default: searches, notes, your people, personal saves and sensitive contributions are not exposed to others. visibility for any data used in personalised discovery must be clear.
- member directory visibility defaults to discoverable with clear notice and an opt-out. allow control over which profile fields are shared. room roster visibility requires a separate choice.
- phone numbers exchanged through say hello require mutual consent; no public phone directory.
- blocking and reporting are private, with human moderation managed through the OS. restrict relevant discovery and contact actions when someone is blocked.
- group guidelines are acknowledged before whatsapp access.

**recommended safeguards to carry into detailed design:** revocable share links, data export and account deletion, anti-scraping controls, permission-aware search, and private reporting. exact retention, removal, appeal and report-handling policies need confirmation. no claim of professional verification or certification beyond what orange chowk has actually established.

# 16 — the everyday experience

usefulness over engagement. the app does not need to manufacture a daily habit; whatsapp remains the place for everyday conversation. someone should remember pulse when they need to find a person, remember the shelf when they need inspiration, and return to you when they want to revisit their journey.

no streaks, follower metrics, infinite social feed, artificial urgency or compulsory daily publishing. measure meaningful outcomes rather than time spent in the app. suggested measures for later instrumentation: booking completion, membership conversion and renewal, useful searches, accepted introductions, useful profile updates, value for remote members and reduction in repetitive manual coordination.

# 17 — relationships, guests, collaborators and hosts

**do not implement these as six mutually exclusive membership tiers.** they are overlapping facts about a person or organization.

| relationship | meaning |
|---|---|
| registered creative | basic individual account, regardless of attendance |
| insider | has physically attended an offline orange chowk gathering |
| member | has active annual membership, paid or complimentary |
| guest | personally invited by orange chowk to a specific gathering |
| collaborator | actively working with orange chowk, as an individual or organization |
| host | studio, brand or individual who has hosted a real talk or other relevant gathering |

someone who paid for an accepted gathering but did not attend is eligible for direct membership, but is not an insider. accepted applicants who haven't attended may receive membership outreach; this alone does not establish automatic membership eligibility if they never paid. physical attendance and payment history must be recorded independently.

**guests:** personally invited creatives, journalists, influencers or other interesting people. a specific complimentary seat when invited, a basic profile and a pass. insider status follows actual attendance, not invitation. ordinary membership eligibility unless explicitly granted a complimentary invitation.

**collaborators:** artists, photographers, designers, agencies, partners and others who help orange chowk. record relationship dates and contributions; retain their history after the active relationship ends. grant complimentary annual membership selectively, not automatically. operational access to the OS is separate from collaborator status and personal membership.

## 17.1 — carry our studios with us

a real talk should begin a continuing relationship, not end when the gathering closes. a studio gets a curated presence linked to its creative practice, story, real talks, articles, knowledge and collaborations. it can be discovered through pulse as an organization, distinct from a person's page.

invited real talk founders receive annual complimentary individual membership; the team retains control over renewal. their personal account has the normal member experience and controlled whatsapp access. the studio retains its historical presence independent of the founder's renewal. studio membership, paid organization plans, employee seats and business dashboards are not being launched. no automatic access for employees or associates. link founders and other associated creatives only where appropriate and with the relevant permissions.

**data foundation:** maintain separate person and organization entities, linked through role/affiliation records. an individual being a member does not mean their employer or brand is a member. relationships, contributions and hosted events should reference these entities rather than create duplicate profiles. the 20 november membership discussion explicitly established this separation, with business signup deferred until there is a distinct value proposition.

# 18 — gathering lifecycle, referrals and no-shows

ordinary application → manual review → accepted or not this time → if accepted, notified and invited to pay → confirmed seat → pass → check-in → room history. applicants who are not accepted get no email, whatsapp or push rejection; the application may quietly show “not this time.” a full/closed gathering page says “this room is closed.” attendance—not payment—unlocks insider status.

**booking policy:** attendees cannot cancel for a refund or transfer a seat to another person. no automatic no-show credits. the team may grant credit toward a future gathering in exceptional circumstances. record no-show and attendance history privately to inform curation; no public penalties or profile indicators.

**referrals:** every accepted attendee receives one gathering-specific referral invitation. the message should communicate trust: “we trust your judgement. invite a creative whose presence would add something to the conversation.” the referred creative creates/reuses a basic profile, skips manual acceptance, pays, answers gathering-specific questions after payment, then receives their pass. treat the referral as single-use and subject to availability. it is an additional invitation, never a transfer of the original seat.

**flow details to confirm:** invitation release at acceptance versus after payment (the founder explicitly said every accepted attendee; the earlier sample assumed confirmed attendees), reservation of referral capacity, payment hold duration, whether referred attendees themselves receive a referral and anti-abuse safeguards. manage simultaneous applications and bookings without exceeding capacity. no explicit waitlist policy was agreed.

**required detailed states, not all policies agreed:** application pending, accepted but unpaid, payment pending, failed or duplicate payment, expired offer, full room, referral already used, event rescheduled/cancelled by orange chowk, pass unavailable, check-in with a lost/dead phone, no-show, post-event feedback and receipts. organizer-caused cancellations and rescheduling require their own policy; do not equate them with the no-refund rule for attendee cancellations. offline pass, clear qr and manual door verification are recommended implementation safeguards.

# 19 — membership conversion

show membership's actual value contextually. do not hide locked capabilities, create fake scarcity or repeatedly interrupt people with sales prompts.

- pulse introduces what discovery and intelligence can do without leaking paid data.
- the shelf shows exclusive resources in a considered preview where appropriate.
- creative pages and your identity show what a member's page can become.
- after physically attending, offer a personal membership invitation; email outreach is also suitable for accepted individuals who did not attend.
- the person's own page has an intelligible route to membership.
- selected public editorial insights build interest; detailed collective intelligence is reserved for members.

keep gathering checkout and membership purchase separate. the exact open-access experience, preview depth, language, visibility of the membership door and frequency of reminders are design decisions to resolve through prototypes. membership should feel desirable without making non-members feel like inferior creatives.

# 20 — collective creative intelligence

build the full contribution and retrieval framework now, with data seeded before launch and growing through use. launch communication may describe this as an additional feature coming soon; do not promise specific rates or coverage before reliable data exists. pricing is a distinctive initial use case, but architecture should support other community knowledge: materials, tools, processes and practical experiences. pulse is the primary intelligence surface; the shelf remains editorial and resources may be cross-searchable.

## contribution flow: context first, questions second

1. ask a broad, relevant question, e.g. “what kind of work have you done in your last three projects?”
2. the llm interprets the answer and identifies the relevant discipline, project types, deliverables and missing context.
3. ask a few tailored follow-up questions about actual completed work, scope, timelines, location where relevant, experience stage and what was actually charged or received. distinguish those amounts rather than assuming quoted, invoiced and paid figures are equivalent.
4. extract structured fields, preserve the person's intended meaning, allow corrections and store contributions under appropriate access controls. participation is voluntary.
5. calculate aggregates from comparable records, not from model-generated guesses. only present useful, anonymised results when quality and coverage support them.

ask about real past work rather than hypothetical price expectations to reduce inflation and ambiguity. use neutral questions without revealing a suggested benchmark before the response. these are design recommendations, not a claim that self-reporting can be made perfectly accurate.

## sources and growth

reach out personally to creatives before launch, seed data with existing community and studio founders, ask occasional contextual questions through the app, and use monthly insiders gatherings to gather fresh perspectives. people can contribute regardless of membership. do not describe contributors externally by their access level. distinguish source quality internally, including self-reported and genuinely verified information, and do not label unverified answers as verified.

## presentation

members may ask “what are emerging graphic designers charging for a complete brand identity?” pulse should show a clearly labelled reported range, context, sample size, period and source type when enough comparable data exists. show uncertainty and say when data is insufficient. insights should be descriptive, not dictate prices. the llm interprets questions and explains results grounded in the database. numerical ranges are calculated deterministically. never expose individual rates, private client details or identifying combinations of fields.

exact contribution cadence, data taxonomy, reliability scoring, minimum sample sizes, outlier handling, aggregation logic, consent text and visualization remain open. these must be designed before real insights are published. do not imply that a large number of profiles guarantees enough usable pricing records.

# 21 — the OS

architect the OS immediately after the people app's architecture and design direction are complete. the people app defines the experience; the OS enables it. do not design two independent systems or treat operational staff as ordinary members with elevated access to everyone else's private data.

operational capabilities implied by this architecture (not yet an OS specification): people and organization records; screening and manual invitations; memberships, complimentary grants and renewals; whatsapp eligibility and guidelines; gatherings, capacity, referrals, check-in, payments and exceptional credits; communications; editorial submissions and publishing; contribution questions and intelligence review; moderation and privacy controls; studio and collaborator relationships.

for each people-app flow, identify the corresponding team action, approval, automation and fallback. keep operational permissions separate from public relationships. determine exact roles, screens and workflows in the next OS architecture discussion. payment, whatsapp and other integration capabilities must be validated before assuming full automation.

# 22 — launch scope

build the agreed architecture together. do not arbitrarily postpone core features simply because the original sample was smaller. distinguish an implemented capability from the maturity of its content and data.

| available at launch, subject to readiness | develops with use |
|---|---|
| dynamic home and three-tab navigation | more relevant home content |
| registration, applications, membership and the handshake | richer creative identities |
| pulse directory, search and warm introductions | increasingly useful discovery |
| structured communication and feedback | deeper understanding of member needs |
| the shelf, suggestions and private saves | depth of curated resources |
| gatherings, referrals, passes, room history and your people | more complete participation history |
| studio and collaborator presence | ongoing relationships and content |
| collective intelligence contribution framework | credible pricing and other knowledge insights |

collect intelligence from day zero and release actual member insights when supported by data. the introductory membership offer should accurately explain what is usable today and what is coming soon. no bridge, paid business plans, employee workspaces, work aggregation, in-app chat, generic ai assistance or hallmark/ring credential system in this scope.

there is no production verification in this document. technical feasibility, data availability, payment correctness, access control, moderation capacity and real-device experience still need testing.

---

# appendix a — access model at a glance

these are internal concepts, not user-facing labels. use independent flags/records for registration, actual attendance, eligibility, active membership, invitations, roles and organization affiliations.

| capability | registered, never attended | insider, not a member | active member |
|---|---|---|---|
| basic profile, public content, announcements | yes | yes | yes |
| discover and apply for gatherings | yes | yes | yes |
| passes and receipts | for own bookings | for own bookings | for own bookings |
| actual room history and permitted roster | none until attendance | yes | if attended |
| private your people and room notes | no room history; exact preview open | from shared rooms | from rooms and discovery |
| apply for membership | yes; unless already eligible | direct joining | already active |
| full pulse directory and say hello | no | no | yes |
| member creative identity / shareable page | no | no | yes |
| curated whatsapp circles | no | no | yes, after guidelines |
| exclusive shelf resources | no | no | yes |
| contribute suggestions / feedback | as appropriate to the action | as appropriate | yes; member shelf suggestions |
| contribute intelligence | voluntary | voluntary | voluntary |
| detailed collective intelligence | no | no | when ready |

an accepted gathering payer who never attended can join membership directly; this is a separate eligibility flag. complimentary members receive active member entitlements without implying a paid transaction. expiry removes active entitlements but preserves appropriate history. exact open-access preview behaviour is deliberately deferred.

# appendix b — design direction: the next discussion

not a finished specification. retain the original product's strongest identity ideas while addressing the fact that the current sample gives almost every screen the same composition.

**protect:** dust as people; a personal orange dot; meaningful geometry; private-first experience; calm, warm language; the personal mark; gatherings as rooms; human curation. the original dust/card/morph system is a starting point, not an instruction to make every functional task ceremonial.

**explore four families of screens:**

| family | job | examples |
|---|---|---|
| moments | emotional, personal, ceremonial | acceptance, the handshake, welcome, personal mark |
| actions | fast, clear completion | applications, payment, search, pass, privacy controls |
| collections | spatial and readable discovery | the shelf, rooms, your people, results |
| reading | comfortable, content-first | articles, gathering details, letters, questions |

explore multiple compositions, adaptive motion, original images emerging from dust, the bottom card as a clear action surface, inline controls when justified, and an intuitive path back. test contrast, tap targets, keyboard and scroll behaviour, reduced motion, accessibility and performance. preserve the slow, expressive ritual where it matters; routine interactions should not be blocked by a morph. exact animation timing, typography, card behaviour and controlled layout/zoom decisions need founder review. no final visual decisions have been made here.

**next steps:** first agree on screen families and the visual/interaction language; then define detailed user journeys and the screen/state inventory using the agreed architecture; then give Claude Code a consolidated prototype brief. the OS architecture follows the people app. do not implement a full production system from this decision record alone.

# appendix c — open-decision register

these are not reasons to reopen the agreed product foundation; they are details requiring explicit closure in design or implementation.

- confirm exact membership application questions and any first-call seat privilege inherited from the original brief (not revisited in the final founder discussion).
- confirm whether prior acceptance alone bypasses future gathering applications; the older app story says it does, the latest gathering discussion specifies manual review and referral bypass. do not conflate this with confirmed direct membership eligibility for insiders and gathering payers.
- resolve referral capacity, timing, invite-chain policy, payment expiry, waitlists, organizer cancellation and reschedule terms.
- define precise public/member studio visibility, affiliation permissions and the scope of guest invitations.
- refine registration field requiredness, creative-stage vocabulary, optional employer/studio association and existing-profile migration.
- design the actual free-access previews, membership door, shareable page, ritual and membership status presentation.
- define introduction abuse safeguards, consent controls, data deletion/export, link revocation, blocked-person interactions and moderation policies.
- design intelligence taxonomy, sample/reliability criteria, privacy thresholds, publication process and contribution prompts.
- validate the latest commercial schedule, whatsapp group opening dates and launch timing before making public commitments. no new fixed dates were approved in the final architecture discussion.
- confirm production platform, technical integration feasibility, accessibility, real-device testing and detailed OS requirements.

# source trail

- `APP_STORY.docx` and `shots.zip` — original working-sample brief and 44 screenshots.
- `Pasted text(5).txt` — Gemini's independent product/design review.
- GPT's initial 20-section review and the subsequent founder-led section-by-section architecture discussion, ending 10 december 2026 — primary source for current decisions.
- Wispr Flow, orange chowk membership framework, 20 november 2026 — historical context on individual/organization separation, community insight collection and membership design. later founder decisions override earlier prices and tier concepts.

this version intentionally preserves unresolved decisions rather than converting earlier review suggestions into binding requirements. update this record when the founder confirms a change.
