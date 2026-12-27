# Paolo's City — master project document (version 2)

Updated 12 December 2026 (prepositions complete, Paolo's Week, Adverb Detective, activity search, analyser improvements, monetisation options, shared route file and Next stop) | Project creator: Dominic Neely
Live site: https://dominicneely.github.io/paolos-city/
Repository: https://github.com/DominicNeely/paolos-city (GitHub Pages, branch main)

**How to use this document.** Version 1 was a reconstructed handover (kept in full in the appendix at the end). Version 2 adds everything decided and built in the latest working session, and separates what is *verified* from what is only *planned*. Any assistant picking up the project should read sections 1–3 first, then the rules in section 9.

---

## 1. Decisions made in this session

| # | Decision | Notes |
|---|----------|-------|
| 1 | **Audience: ages 7 to 14.** Two experiences in one city: 7–10 (more pictures, audio, short activities) and 11–14 (longer texts, mission style). | Replaces "7–10, widening to 7–13". |
| 2 | **Target level: up to B1** (no longer "B1 optional"). | B1 content does not exist yet. |
| 3 | **Funding: free for learners, with some ads.** Fallback if ads prove unworkable for children: a one-off price of **€1.99**. | Replaces the earlier "no ads". Still open; see question A. The v1 line "core course completely free" conflicts with a paid app. |
| 4 | **No open chat, minimal data collection.** | Unchanged from earlier design notes. |
| 5 | **British English audio only.** Pages must pick an en-GB voice explicitly and never fall back to the device's default (which can sound Spanish on a Spanish-language phone). | Shared voice setting key `paoloUKVoice` (and `paoloUKVoiceSlow`). |
| 6 | **Relative links** on the homepage and passport instead of absolute github.io links (needed for offline/app use). | Done for index.html and learning_passport.html. |
| 7 | **One linear path.** The Passport stages are the single recommended route; the Grammar Route page is an "all activities in order" reference. | Question Master now sits in Time Traveller, after the past. |
| 8 | **Present continuous for future arrangements is taught explicitly** ("I'm playing football on Sunday"), alongside *going to* and *will*. Time words decide the meaning (now vs on Sunday). | Built into Weekend Plans and Future Detectives. Always "on Sunday", not "in Sunday". |
| 9 | **How Are You Feeling? scope:** feelings plus "I'm hungry" and "I'm cold" (and hot, fine). No other health language yet. | Health vocabulary deferred. |
| 11 | **One shared route file, `paolo_route.js`.** The recommended order of activities lives in this single file; both the Passport and the homepage read it. | New activities are added there only (see section 9). |
| 12 | **"Next stop" on the city map.** A yellow box above the map shows the next unfinished activity with a Go button, and pulses the matching building when there is one. | Live and tested on iPhone. |
| 13 | **Prepositions are a strand that grows with the levels:** place (A1), time (A2), movement and directions (A2), prepositional patterns (B1). | Built: Where Is It? (place), Paolo's Week (time: at, on, in), Where To? (movement). B1 patterns still to build. |
| 16 | **Paolo's Week introduces time prepositions and frequency adverbs together.** British English: "at the weekend". | Live and tested. |
| 17 | **Stick Man Adverb Detective:** the frequency adverb sits on the forearm. Learners choose its place among three numbered spots, then build, listen and type. | Uses the Grammar Machine's exact figure geometry (checked: 0 differences). |
| 18 | **Label-overlap rule for the adverb.** If the adverb on the forearm would touch the main verb or complement, it slides left along the forearm; very long adverbs get a minimum size of 10. Applied in the Adverb Detective and in the analyser (both drawing paths). | Only the adverb label moves; every other label and the geometry are unchanged. Owner approved and tested. |
| 19 | **Activity search box** in the homepage Activity list. Matches the start of words in names and a keyword list. | Keywords live in the homepage script (`KW`). |
| 14 | **The sentence analyser accepts noun subjects** (names, bare plurals, adjective + noun, X and Y), not only pronouns and a short noun list. Moved subjects in questions lose their capital unless they are names ("Do birds sing?", "Does Paolo play football?"). | Protected Stick Man geometry untouched. |
| 15 | **WH menu additions in the analyser:** How (manner, means or state), How + adjective (age, size, distance), How much (price). | How works with any verb sentence; the other two need BE plus a describing word or a price. |
| 20 | **B1 activities stay inside the Time Traveller stage** (no separate B1 stage on the Passport yet). Have You Ever? (`b1-perfect`) and Relative Clause Detective (`b1-relatives`) sit at the end of it. | Owner decision, 14 Dec. |
| 21 | **Relative Clause Detective** (B1, subject clauses with who/which/that): the main figure is the standard Stick Man with a purple dashed ring on the head; Zoom shows an oval containing a purple scaled copy of the standard Stick Man (head = who/that/which). Idea taken from a ChatGPT prototype the owner shared. 14 checks. | Not yet tested by the owner. Open question: should the Grammar Machine itself draw relative clauses? |
| 10 | **Progress Checks give Passport stamps automatically.** Check stamps are earned by finishing the check, cannot be ticked by hand, and show green with a tick (earned) or a dashed star (not yet earned). | Practice stamps stay manual. |

## 2. Open questions for the owner

A. **Ads and children (monetisation).** Under-13 rules (COPPA in the US, GDPR-K / UK Children's Code in Europe) restrict personalised or behavioural ads, so contextual ads only. Apple's Kids category guideline 1.3 says apps there should not include third-party advertising or analytics; contextual ads are allowed only in limited cases where the ad service has publicly documented kids' policies with human review of ad creatives, and developers report rejections even for large ad networks. Google Play's Families policy has not been checked in this document. Not legal advice: check current rules and store commission rates before launch.
   Options on the table:
   1. **Free with contextual ads, general (non-Kids) listing.** Needs careful ad-network and privacy compliance.
   2. **Kids-category listing with no ads.** Easiest to approve; needs another income source.
   3. **One-off price of €1.99** for the app (owner's fallback idea, 9 December 2026). Stores keep a commission, so net income is lower. Conflicts with the v1 "core course completely free" principle unless the website stays free and only the app is paid.
   4. **Other models:** parent upgrade, school licences.
   Nothing has to be decided while the website is in testing.
B. **Map "Next stop" marker.** Agreed in principle; not built.
C. **Where Weekend Plans and Future Detectives live in the city.** Proposed homes: Paolo's House (Weekend Plans) and Time Laboratory (Future Detectives). They are currently standalone pages linked from the homepage, route and passport.
D. **Accounts and progress.** Progress is stored only in each browser on each device. No profiles, no teacher/parent view, no cross-device sync.

## 3. Status tracker

Status key: **LIVE-TESTED** = deployed and the owner confirmed it works on iPhone (Chrome) · **LIVE** = deployed, not individually tested · **PROTOTYPE** = page exists, unaudited · **PLANNED** · **MISSING**

### Navigation and progress
| Item | Status | Notes |
|---|---|---|
| Homepage (Start Learning full width, Continue, Passport, Progress Checks, City map, Activity list) | LIVE-TESTED | Relative links; Progress Checks button added. |
| Grammar Route page (14 steps, ✓ on opened activities, progress bar) | LIVE-TESTED | Step 9 Paolo's Week and Adverb Detective; step 10 Where To?; no placeholders left except what is listed under gaps. |
| Activity search box (homepage Activity list) | LIVE-TESTED | Filters names and keywords; hides empty groups. |
| Learning Passport (5 linear stages, automatic check stamps) | LIVE-TESTED | Stamps stored by stable id; old position keys migrate automatically. |
| Progress Checks hub | LIVE-TESTED | Voice line and Test voice button. |
| City map "Next stop" box and glowing building | LIVE-TESTED | Reads `paolo_route.js`, Passport stamps and check results. |
| Shared route file `paolo_route.js` | LIVE-TESTED | Single source of truth for order, legacy stamp keys, building names and automatic detection. |
| Automatic stamp for Article Detective | LIVE-TESTED | Read from Beginner Adventure's saved lessons (lesson 1). Other older activities (Classroom words, My Bag, Songs, etc.) are still ticked by hand. |
| Placement check, review mode from missed topics | PLANNED | Missed-topic counts are already recorded. |
| Search of activities / persistent menu | UNVERIFIED | From v1 handover. |

### Grammar Machine (sentence_analyser.html)
| Item | Status | Notes |
|---|---|---|
| Stick Man analyser: push/pull, NOT, contraction, WH menu | LIVE-TESTED | Geometry is protected. Handles simple sentences only and says "Not recognised" otherwise. |
| Noun subjects (names, bare plurals, adjective + noun, X and Y) | LIVE-TESTED | Verbs must be in the built-in verb list (for example "spend" and "bark" are not yet known). |
| WH: How, How + adjective, How much | LIVE-TESTED | |
| Names ending in -s | LIVE | A short list (James, Athens and others) is kept capitalised; unusual names may need retyping. |
| Adverb label overlap fix | LIVE-TESTED | Adverb slides left only when it would touch the verb or complement. |

### Progress Checks (shared engine: choose, listen, build the sentence, type, match; 3 hearts, XP, 1–3 stars, mistakes retried)
| Check | Level | Status |
|---|---|---|
| A or An? | A1 | LIVE-TESTED |
| One or Many? | A1 | LIVE-TESTED |
| A or The? | A1 | LIVE-TESTED |
| He, She, It or They? | A1 | LIVE-TESTED |
| Welcome to the Park | A1 | LIVE-TESTED |
| How Are You Feeling? (explore faces + check) | A1 | LIVE-TESTED |
| Where Is It? (place prepositions: on, in, under, next to, behind, in front of, between) | A1 | LIVE-TESTED |
| Where To? (movement: to, into, out of, across, through, along, up, down) | A2 | LIVE (uploaded; owner has not yet reported a full test) |
| Paolo's Week (at/on/in and always to never) | A2 | LIVE-TESTED |
| Adverb Detective (Stick Man, adverb on the forearm) | A2 | LIVE-TESTED |
| Weekend Plans (fridge calendar + check) | A2 | LIVE-TESTED |
| Future Detectives (clue cards + check) | A2 | LIVE-TESTED |

### Other activities linked from the homepage (not individually audited by the current assistant)
Beginner Adventure, Grammar Comic, Grammar Machine (sentence analyser), Wake Up the Elbow, Sentence Factory (Grammar Workshop), Short Answers, Whose Is It?, Make Me Say YES, Guess My Profile, Modal Machine, Time Machine, Broken Time Machine, Time Detective, Question Master, Question Master Grand Challenge, What If? Workshop, Robot Laboratory, Bolt Obstacle Course, Translation Challenge, Music Room, Story Library, Weather Station, My Family, Classroom / Everyday Conversations, House, Supermarket, Restaurant, City Centre / Directions, Birthday Mission. Status: **LIVE / UNVERIFIED** until each is opened and tested.

### Known gaps (from the audit)
- **Content:** vocabulary (about 60 words in Vocabulary Garden; roughly 1,000 needed for A2 and 2,000+ for B1), reading (longest story about 6 sentences), writing, speaking input, **no B1 content** (present perfect, second conditional, passive, reported speech, long texts), spaced repetition.
- **Missing activities named in the handover:** the longer "giant Stick Man" Adverb Position Challenge (the Adverb Detective is a first version). Several museum, library and cross-curricular items are PLANNED only.
- **Technical:** about 98% of index.html is embedded base64 images (about 890 KB in total; the page itself is about 17 KB); no manifest or service worker (no PWA/offline); audio relies on browser text-to-speech, which varies by device; progress is per browser only.

## 4. Curriculum map by CEFR level and prerequisite

| Level | Skill area | Activities (status as above) | Prerequisites |
|---|---|---|---|
| Pre-A1 / A1 | Objects, articles, plurals | Beginner Adventure (articles, classroom words, bag); checks A or An?, One or Many?, A or The? | none |
| A1 | Pronouns, simple sentences | He, She, It or They? check; Sentence Factory; Wake Up the Elbow; Grammar Comic; Grammar Machine | articles and plurals |
| A1 | Places and vocabulary | Welcome to the Park check; Vocabulary Garden; location pages (classroom, park, house, restaurant, clothes shop, supermarket); My Family | basic nouns |
| A1 | Short answers, possession, questions | Short Answers; Whose Is It?; Make Me Say YES; Guess My Profile; Modal Machine | be / can, pronouns |
| A1 | Feelings and states | How Are You Feeling? | be + adjectives |
| A1 | Place prepositions | Where Is It? (on, in, under, next to, behind, in front of, between) | is/are, the |
| A2 | Time prepositions | Paolo's Week (at 7 o'clock, on Monday, in July, at the weekend) | present simple, days and months |
| A2 | Movement and directions | Where To? (to, into, out of, across, through, along, up, down); City directions page | place prepositions |
| B1 | Prepositional patterns | MISSING (interested in, good at, depend on) | A2 complete |
| A1–A2 | Question forms | Question Master; Grand Challenge; WH subject/object questions | auxiliaries, short answers |
| A2 | Past | Time Machine; Broken Time Machine; Time Detective | present simple/continuous |
| A2 | Future | Weekend Plans (present continuous and *going to* for plans); Future Detectives (*will* vs *going to* vs present continuous); What If? Workshop | present continuous, past |
| A2 | Frequency adverbs | Paolo's Week (meaning and position); Adverb Detective (position on the Stick Man) | present simple, be |
| B1 | Present perfect, second conditional, passive, reported speech, long texts | MISSING | A2 complete |

Teaching order inside the Passport: English Explorer → Sentence Builder → Grammar Detective → Time Traveller → City Adventurer (with the full list in the app).

## 5. File manifest (what the repository is known to contain)

Core: index.html, learning_passport.html, sentence_analyser.html (Grammar Machine), where_is_it.html, where_to.html, paolos_week.html, adverb_detective.html, **paolo_route.js** (shared route order; must be uploaded together with index.html and learning_passport.html), progress_checks.html, grammar_route.html, how_are_you_feeling.html, weekend_plans.html, future_detectives.html, beginner_adventure.html.
Other pages linked from the homepage are listed in section 3. The README and older prototypes also exist and have not been inventoried. A full file manifest should be created once the repository listing is exported.

## 6. Storage keys (localStorage, per browser)

| Key | Used by | Holds |
|---|---|---|
| `paoloChecksV1` | progress_checks, how_are_you_feeling, weekend_plans, future_detectives, learning_passport | per-check stars, best score, missed topics |
| `paoloPassportV1` | learning_passport | practice stamps, keyed by stable id (for example `question-master`) |
| `paoloUKVoice`, `paoloUKVoiceSlow` | beginner_adventure, progress_checks and the new activity pages | chosen British voice, slow-speech flag |
| `paoloLanguage` | index.html | support language |
| `english-adventure-connected-v12` (older versions v1 to v11 also exist) | beginner_adventure; read by `paolo_route.js` | `{done:[lesson numbers], stars}`. Lessons: 0 A or An?, 1 Article Detective, 2 One or Many?, 3 Welcome to the Park, 4 He, She, It and They |

Check ids: `a1-articles`, `a1-plurals`, `a1-the`, `a1-pronouns`, `a1-park`, `a1-feelings`, `a2-weekend`, `a2-future`. Open a check directly with `progress_checks.html?check=<id>`.

## 7. How to deploy (owner on iPhone, Chrome)

1. Save the file from the assistant with "Guardar como HTML" to En mi iPhone (replace the old one if asked).
2. In the GitHub repository: Add file → Upload files → choose the file(s) → Commit changes. The filename must match exactly so GitHub replaces it.
3. Wait a minute or two, then hard-refresh. Test in Chrome, not Safari.

## 8. Changelog

**This session**
- Paolo's Week (time prepositions and frequency adverbs), Where To? (movement prepositions) and Adverb Detective (Stick Man) added; Grammar Route renumbered; Passport route extended.
- Search box added to the homepage Activity list.
- Analyser: adverb label no longer overlaps the verb or complement (both drawing paths).
- Where Is It? (place prepositions) added to Sentence Builder, the Grammar Route and the House links.
- Analyser: plain How, How + adjective, How much; noun subjects; capital-letter fix in questions; clearer "not supported" messages.
- Next stop box and glowing building on the city map; shared `paolo_route.js`; automatic detection of Article Detective from Beginner Adventure progress.
- Added Progress Checks link to the homepage; made Start Learning full width; converted all 61 absolute links to relative.
- Built Grammar Route page and linked it from Grammar Workshop.
- Passport: automatic check stamps; moved to stable ids with automatic migration of old stamps; reordered into one linear path; green earned stamps and dashed star for unearned.
- Progress Checks: added A or The?, He/She/It/They, Welcome to the Park; British-voice selection with a Test voice button and a clear message if no UK voice is installed.
- New activities: How Are You Feeling?, Weekend Plans, Future Detectives.
- 14 Dec: Have You Ever? (B1) and Relative Clause Detective (B1) added; route, Grammar Route (step 15 and 16) and homepage updated. Learner test kit written (`Paolos_City_Learner_Test_Kit.md`): no learners available yet.
- 14 Dec: Character Traits (A1, `a1-traits`, with family nouns) and Stick Man Now (present continuous, `a2-continuous`, tagged A1) added. Stick Man Now sits after Adverb Detective in Time Traveller and in Grammar Route step 9. Owner's Stick Man gif ("DO I MOVE?") not yet used on the site; idea: intro for questions. Duolingo gap list: Today button and streak, review of mistakes, home-screen install, learner pilot.
- 14 Dec: Today panel and daily streak on the homepage (`paolo_streak.js`, localStorage key `paoloStreakV1`). A day counts when a learner finishes any Progress-Check-style activity (the shared `persist()` calls `PAOLO_STREAK.mark()`). Older activities (Beginner Adventure, etc.) do not count yet. A missed day resets the streak; best streak is kept. Needs all 12 check pages re-uploaded once.
- 14 Dec: **Practise what you missed** (`review.html`). Every check page now remembers each missed question inside `paoloChecksV1` under `mistakes` (up to 60, keyed by a hash of the question; stores the whole item). A first-time correct answer, in the original check or in review, clears it. Review plays up to 8 at a time. Link in the homepage Today panel (shows the count) and the activity list. The shared engine in all 12 check pages was patched (`mem()` in `grade()`, silent save in `fail()`).
- 14 Dec: silent-switch hint added to the audio in all check pages (toast if speech does not start within 2.5 s). Beginner Adventure (`beginner_adventure.html`, key `english-adventure-connected-v12`): tapping an answer now speaks it, correct answers speak the explanation, Home/Course show 'Start here' / 'Next' / lessons complete and a progress bar, the finish screen has a Next lesson button, and it now counts toward the streak. Cause of 'no audio' reported by the owner: iPhone silent switch.
- 14 Dec: **Do I Move?** (`do_questions.html`, `a1-doquestions`, A1): present simple do/does questions on the Stick Man, built from the owner's 'DO I MOVE?' picture. Statement to question animation (elbow crosses the body, DO/DOES appears, verb loses -s); question-building items demonstrate the move after Check. Route: after Paolo's Week (Time Traveller); Grammar Route step 9. Note: an older Question Master activity exists on the site and has not been compared.
- 14 Dec: **Today's lesson** = quick review (max 5 missed questions) then the next stop. The Today panel button goes to `review.html?daily=1&next=<page>&nn=<name>` when there are missed questions, and straight to the next stop when there are none. Review ends with a 'Now: <next stop>' button; `next` accepts only same-site .html names. Finishing the review counts for the streak. Also compared Question Master 'Who Does What? V3' (`question_master_v3.html`, subject/object WHO questions, own style, no stars/stamps/voice): different skill from Do I Move?, A2; not yet integrated into the check engine.
- 14 Dec: **Question Master is now `who_does_what.html`** (check `a2-who`, A2): the old `question_master_v3.html` ('Who Does What? V3', subject/object WHO questions with can) was converted to the check engine with the Stick Man demonstration (WHO in the head for the doer; WHO to the front with the elbow crossing for the receiver). Route entry `question-master` keeps its id (old hand-ticked stamps still count) and now also earns a check stamp. The old file is no longer linked but can stay on the site. `review.html` now redraws am/is/are (`qScene`), do/does (`dScene`, anim.k='d') and who (`wScene`, anim.k='w') pictures.
- 15 Dec: **Grand Challenge converted** (`question_master_grand_challenge.html`, check `a2-grand`, A2): the old 15-round tile page now uses the check engine (25 questions: the 15 original rounds as build-the-question tiles, plus choose, type, listen and match items). Mixed question types: do/does, wh- questions, whose, who (subject/object), should, short answers. Stick Man demonstration (`dScene`/`wScene`/`hScene`, `anim` k:'d'/'w'/'h') plays after Check on the do, who, where, when, what and why rounds (`hScene` = wh-question scene: the question word joins at the front and the elbow crosses the body; whose rounds use a picture). `review.html` replays all four scene kinds. Home shows six question tools with examples; tapping one speaks it. Same filename and route id `question-master-gc`, so old links and hand-ticked stamps still work; route entry now has check id `a2-grand`. Missed questions feed 'Practise what you missed'.
- 15 Dec: **For and Since** (`for_since.html`, `b1-forsince`, B1, 21 questions): present perfect with for (a length of time) and since (a starting point). Stays inside the Time Traveller stage, after Have You Ever?; Grammar Route step with Have You Ever?; homepage list. New Stick Man scene `sScene` (anim k:'s'): HAVE/HAS appears at the elbow, the hand verb changes to the past participle, and a timeline shows FOR as a span (bracket) and SINCE as a starting point, up to NOW. Explore: pick one of five sentences and FOR or SINCE; 'Watch again' and 'Listen'. Check: for/since gap choices, build-the-sentence tiles with the demonstration after Check, which-is-correct, past participle typing, How long...? and listen items. `review.html` replays k:'s' pictures.
- 15 Dec: **Past or Perfect?** (`past_or_perfect.html`, `b1-psvspp`, B1, 22 questions): past simple (a finished time) vs present perfect (up to now, no finished time). Time Traveller, after For and Since; Grammar Route beside it; homepage list. New Stick Man scene `pScene` (anim k:'p'): past simple shows the verb change and a green FINISHED marker with the time pill (last night, in 2019); present perfect shows HAVE/HAS at the elbow, the participle and an UP TO NOW bracket to NOW. Explore: five sentences x two tenses, Watch again, Listen. Check: time-word choices, build-the-sentence tiles with the demonstration, irregular verb typing, questions (Have you ever eaten sushi? / Did you see the film last night?), listen items. `review.html` replays k:'p'.
- 15 Dec: **5-minute daily lesson**: every check page accepts `?quick=1` and runs 8 questions picked evenly across the full check (mixed types). The homepage Today button now opens the next stop as a quick lesson when it is a check (`paolo_streak.js` adds `?quick=1`, or `&quick=1` if the URL already has `?`); with missed questions it still goes review (5 questions) then the quick lesson. A banner says it is today's 5-minute lesson. Stamp rule: a quick lesson with 70% or more gives the stop 1 star (so the route moves on) and never lowers existing stars; under 70% gives no stamp. The end screen says 'today's lesson done!' and offers 'Play the full check ★★★' (3 stars only come from the full check). Applied to all 17 check pages. Non-check stops (Beginner Adventure lessons) are unchanged.
- 16 Dec: **Beginner Adventure games now save completion**: Classroom words (finishing Look and Find, Describe It, or tapping every object in Explore) and My Bag of Things / My School Bag record 'finished' in localStorage `paoloActivitiesV1` via `actDone()`. That marks the streak, earns the Passport stamp (`PAOLO_ROUTE.ACT` maps `classroom-words`→school and `my-bag`→bag, read by `autoDone`) and the finish screens show '▶ Next stop' (`PAOLO_ROUTE.nextStop()`, the same rule as the homepage Next stop). Before this, only numbered lessons saved progress. Park and house games are not yet in the route, so they have no hook.
- 16 Dec: **Second Conditional** (`second_conditional.html`, `b1-cond2`, B1, 21 questions): if + past simple, would + simple verb, for imaginary or unlikely situations (If I were you…). Time Traveller after Past or Perfect?; Grammar Route; homepage list. New Stick Man scene `cScene` (anim k:'c'): the real-life statement turns imaginary: a thought cloud carries the IF part, WOULD appears at the elbow and the verb loses its -s. `review.html` replays k:'c'.
- 16 Dec: **Sentence analyser fixes** (`sentence_analyser.html`): (1) quantifier/number subjects now recognised (all, most, few, two…ten: 'All the dogs eat meat', 'Do all the dogs eat meat?'); (2) HAVE/HAS/HAD as a main verb is now recognised ('She has a cat', 'I had breakfast', 'They never have lunch'); it is still an auxiliary when followed by been, a past participle or not ('I have eaten'). Pull/Not/Push checked: 'Does she have a cat?', 'Did I have breakfast?'. (3) THERE accepted as a dummy (existential) subject: 'There is a book on the table', 'Is there…?', 'There isn't…', 'There's…' (short form only for is). (4) **Sentence inside the subject**: detects a short relative clause without 'that' after a determiner-led noun phrase (e.g. 'The book he read was good', 'All the faith he had had had had no effect on his life') and draws the big Stick Man with a dashed purple ring on the head plus a zoom oval with a small purple Stick Man inside; it shows the sentence split into parts and explains had had = aux + verb. Button 'Try a famous puzzle sentence'. This view replaces the normal Push/Pull figure for those sentences. Detection is pattern-based (determiner + noun phrase + pronoun + verb/aux chain), so unusual sentences may not trigger it.
- Homepage links added for Future Detectives (Time Laboratory), Weekend Plans (House) and How Are You Feeling? (Grammar Workshop).

**Earlier (from the v1 handover)**
Recent integrated features reported: analyser after click bug fix, Sports Centre, family album, restaurant Demonstrate and waiter challenge, conditional workshop, directions, birthday mission, Picture the Phrase, lost dog, Bolt breakfast, updated index with Start Learning. Earlier fixes: Dress Paolo progress, change input, directions mode, checkout audio, City menu button, story select. These were reported by the owner and were not re-verified by the current assistant.

## 9. Rules for any assistant working on this project

- Keep existing working features, free access for learners, British English and the **protected Stick Man geometry** (see appendix).
- **Ask before** changing the foundational sequence or the navigation architecture.
- Propose improvements in small testable steps; edit a copy and never overwrite the live index blindly.
- Do not conflate the separate DO → DIO → I DO project, the personal graphic novel or any darker or autobiographical material with the children's course.
- Distinguish uploaded file vs integrated navigation vs tested on a device.
- Record new decisions in this document (new version, with the changelog) so work can move between assistants.
- **Adding an activity:** add it to `paolo_route.js` only (task = id, label, url, optional check id, optional map building name). Do not copy the route into other pages. If the activity records its own completion, add it to `PAOLO_ROUTE.AUTO` so it is stamped automatically.
- **Never reorder or rename a stamp id** in `paolo_route.js`: saved learner stamps use those ids. The `legacy` map converts the old position-based keys and must stay.
- **Upload `index.html`, `learning_passport.html` and `paolo_route.js` together** when the route changes; the Passport is blank without the route file.
- The owner's phone is Spanish-language: instructions given to the owner should use the Spanish menu names (for example Guardar como HTML, En mi iPhone, Archivos, Descargas).

## 10. Suggested next steps

0. Test sessions with real learners (for example 10 children, before and after the Stick Man questions lesson) so the pitch has evidence, not only a claim of originality.

1. Make more older activities stamp automatically by adding a completion record to each page (Classroom words, My Bag of Things, Songs, Sentence Factory and others).
2. Move Weekend Plans and Future Detectives into the House and Time Laboratory pages (needs those page files).
3. Convert more Beginner Adventure units into checks, each with a Passport stamp.
4. Test Where To? on a phone and report any unclear picture; then the longer Adverb Position Challenge.
5. Move base64 images out of index.html into image files (faster load; prerequisite for the app).
6. PWA basics (manifest, icons, offline cache), then app packaging.
7. Resolve open question A (ads, Kids-category rules or a €1.99 one-off price) before any public launch; add accounts, a parent area and privacy compliance.

---

# Appendix: original handover (version 1, 8 December 2026, unchanged)

Paolo’s City — master project handover

8 December 2026 | Project creator: Dominic Neely

Purpose and scope

A free, connected English-learning world, not a collection of unrelated
quizzes. Initial audience ages 7–10, broader children’s audience 7–13.
Pre-A1/A0 to A2, optional B1; longer-term separate teenage and adult
pathways and potentially higher levels. Prioritise testing the
children’s course. Flagship teaching identity: Stick Man Grammar Machine
— See how sentences work. Paolo’s City is the explorable world. Keep DO
→ DIO → I DO and the personal graphic novel separate from the children’s
curriculum. This handover consolidates recovered decisions and ideas; it
is not a verified inventory of deployed code. Do not assume every
proposed activity exists.

Product architecture and navigation

One master curriculum and development tracker across English Course,
Grammar Explorer, Discover the World/Curious Robots, Our City and
Creative Worlds. Homepage: prominent Start Learning, Continue Learning,
Games & Practice, Explore City, Sing Along; searchable activity menu and
persistent main-menu access. Earlier plan: city unlock after
foundational lesson 10 checkpoint, then free exploration and return to
lessons; reconcile with current homepage before changing. Museum/library
unlock later. Suggested progression: English Explorer → Sentence Builder
→ Grammar Detective → Time Traveller → City Adventurer.
Parent-selectable support language, translation of words and
instructions throughout, level quizzes, revision, progress tracking,
single-player and pass-and-play. British English speech; test
pronunciation and mobile layout. Reuse locations with increasingly
sophisticated language. Avoid unnecessary duplicate buttons: progress
checks may already be embedded rather than requiring a homepage button.

Foundations and sequence

Teach vocabulary, numbers, counting, shapes, singular/plural, a/an/the,
demonstratives, it/they, he/she, is/are/can and simple sentences before
formal question machinery. Present continuous is not the first grammar
topic. Teach articles in context: ‘An apple!’ introduces; ‘The apple is
red’ identifies. Use two differently coloured apples and a banana; ask
learners to identify an apple, the red apple, the green apple. Clickable
objects, multiple rounds, matching, sorting, flashcards, counting, Look
Find and Circle, Shape Detectives, drag-and-drop prepositions, Sort It
Out, Picture/Sentence Match, Listening Detective. Classroom Objects,
Article Detective, Describe It, Secret Object Detective, My Bag of
Things/Bag Battle (single and pass-and-play). Include colours, five
senses, maths, quantities, how-to comics, songs, signs, actions, rules
and simple imperatives. Build sentences with subject, verb and
object/complement. Use humour to show word order: The boy eats the apple
/ The apple eats the boy; Give the man a dog / Give the dog a man.
Introduce Stick Man visually only after foundations; avoid an advanced
origin story at the beginning.

Stick Man Grammar Machine — protected design rules

Consistent side-view number-4 figure. Head = subject; elbow = auxiliary;
hand = main verb. Words beside body parts, not in boxes. Forearm
parallel to ground. Subject on head, auxiliary slightly up/left of
elbow, main verb near and below hand. Small elbow dot remains even when
no overt auxiliary. Affirmative pose: push to affirm. Question pose:
pull to question; elbow moves left of torso while hand remains right;
arm moves first or with words, then auxiliary reaches sentence front and
question mark appears. Preserve geometry and avoid overlapping labels.
Examples: I am playing → Am I playing? I can swim → Can I swim? He likes
football → Does he like football? For do-support put DOES at elbow, base
LIKE at hand. NOT belongs at elbow alongside auxiliary; some analyser
prototypes put it on forearm, so reconcile to intended teaching rule.
Negative questions e.g. Isn’t he tired? Contractions including
apostrophe ’s at elbow in She’s waiting. Frequency adverbs on forearm
slightly right of shoulder. WH words including whose; distinguish
subject and object questions. Later multiple auxiliaries (would have
played), compound subjects and relative-clause subjects remain in head.
Explain progressive constructions consistently: an earlier analyser
experiment used BE at hand for ‘is dancing’ while another put DANCING at
hand; review rather than silently adopt inconsistent mapping. Analyser
should say simple sentences only, handle common negatives/questions, and
not pretend to parse arbitrary English reliably.

Kinesthetic classroom activity: point at head, bend elbow, extend hand,
move elbow into question position. Comic explanations: Meet the Stick
Man, Push and Pull, Wake Up the Elbow (11-panel V1 reported); integrate
in Grammar Workshop. Experiments: DO→MOVING, draggable elbow, two pose
buttons, nervous-system analogy, Wake Up the Elbow v3.1, Version 36
Smarter Question Challenge (shuffled tiles, Guided/Practice/Challenge
modes and explanations; file existence uncertain). Permanent analyser
button. Keep original refined animations and archive prototypes
separately.

Grammar roadmap

After basic auxiliaries: Stick Man → Short-Answer Challenge → Make Me
Say YES! → Guess My Profile! → Modal Machine → How Are You Feeling? →
Question Master. Include negative sentences early, then WH
subject/object and whose. Paolo’s Week introduces frequency adverbs
before dedicated giant Stick Man Adverb Detective/Adverb Position
Challenge. Weekend Plans → Future Detectives (will vs going to) → What
If? Workshop (conditionals). Later: past forms, passive and get,
relative pronouns, phrasal verbs and pronoun placement, help/let/make,
see/hear/watch, infinitive/gerund patterns, I want that book vs I want
to play, stative vs continuous, used to/would, reported speech,
adjective order, direct/indirect objects. Proper/common nouns with
country and city names in Earth Explorers. Library grammar book is a
long-term reference, not a replacement for the course roadmap.

City activities and environments

School/classroom: objects, articles, descriptions, bags, sentence
building, instructions. Park: Describe the Picture (multiple choice then
free sentences), Colouring the Park, Look and Find, Which One Is It?,
memory game, Simon Says body parts. Paolo’s House: single-player and
pass-and-play, household vocabulary, rooms, prepositions, Dress Paolo
(progress label ‘1 of 10’), clothing patterns ‘a T-shirt with a monkey
on it’ and ‘a Spider-Man hat’. Family Album: this/that with photos,
family descriptions. My Favourite Photo: present continuous and ‘That’s
me eating an ice cream’, ‘That’s where/when/why…’. Gifts and objects.
Supermarket: clickable aisles/shelves, food, cash/card, calculate and
check change; meat category rather than fish where previously requested.
Fruit sorting comic: some/any/no/none, there is/are no more, that’s all,
countable/uncountable, how much/many, not much and comparatives. Meals
of the Day and balanced-diet Food Detective. Restaurant: Demonstrate
mode, ordering, waiter challenge, responses, table manners; extend
Demonstrate mode to other roleplays. Kitchen: utensils, cutlery, Bolt
makes breakfast. Directions and map navigation; birthday mission; lost
dog; pet shop; Detective Agency; Time Laboratory; Robot Lab. Airport
roleplay: pronounce BA245 as BA two four five. Beach burger van;
mechanics’ garage; theatre; mountain area. Sports Centre: large
clickable scene with different sports, sports vocabulary, rules and
instructions, guess the sport from spoken clues, then computer asks
learner questions. Stadium World Cup; Extreme Games BMX/skate. Picture
the Phrase: idioms and visual metaphors, e.g. train of thought.
Beginning Adventure/English Adventure should be discoverable via Start
Learning. More jumbled words and gap fills throughout; use analyser
where appropriate.

Museum, Library and cross-curricular learning

Museum exhibits: Solar System, Ancient Egypt, Inventions, Dinosaurs &
Fossils, Earth Explorers, Human Anatomy, weather and seasons, AI exhibit
(machine learning, neural networks, ethics, telegraph → phone → computer
→ internet). Curious Robots and recurring stories. Library story: boy
and dog find treasure; AI-assisted stories with age-appropriate content.
Creative Worlds and songs. Advanced library for older learners, not
compulsory beginner material: philosophy of mind, psychology A-level
introduction, anthropology (hegemony, dichotomies, medicalisation,
medical gaze, panopticon, nationalism/globalisation,
individualism/collectivism), law (legal vs natural persons, rights and
responsibilities, Leviathan, Hobbes/Rousseau/Enlightenment), politics
(democracy and institutions, as above so below), design and technology
(ergonomics, Comfort Paradox, human-centred design),
business/economics/history (planned obsolescence, growth,
sustainability, industrialisation, schools of economics),
semiotics/media (symbols, signifier/signified, McLuhan), neuroscience
(distributed neural systems, free-will experiments, invisible hand
analogy). Treat contested topics with balanced educational framing.
Teenage lesson ages 13–15: work/life balance using Stick Man. Adult
A1–B1 adaptation later. Potential language courses for English speakers
learning Spanish or Italian are separate future ideas.

Cross-course learning strands

Pronunciation/listening: phonemic awareness, minimal pairs, word and
sentence stress, rhythm, intonation, connected speech, gradually more
natural speech. Reading: signs, menus, messages, timetables,
instructions, informational texts, stories. Writing: words, independent
sentences, messages, descriptions, paragraphs and stories, spelling.
Speaking: roleplay, guided and free responses, questions and answers,
pass-and-play. Cumulative revision and assessment: checkpoints, level
quizzes, progress tracking, revisit weak areas. Map coverage against
Cambridge Pre A1–A2 and British Council age-appropriate material;
alignment not yet independently verified. Keep learner instructions
short, accessible and translatable. Avoid excessive grammar terminology
for beginners; increase difficulty gradually.

Separate creative universe

Optional graphic novel/comic ideas: Agent 004 spy dream, Red Button
nightmare, four/for/fore homophones, Mannequin Man nemesis, The Hand
Device, Leviathan dream, darker adult narrative. DO I → DIO → I DO
animation is a separate project/repository, including a remembered
bean-dropping/growth animation whose original file has not been
recovered here. Keep darker material and private autobiographical
details out of the children’s course and this handover.

Technical and deployment history

GitHub Pages; account https://github.com/DominicNeely (repository names
and live URLs must be confirmed). HTML prototypes and evolving index;
versions reported V0.1, v3.1, v4, v5.1, v6.5, v9. Separate DO I DIO IDO
repository with do-dio-ido.html, not part of Paolo’s City. Safari upload
difficulties; Chrome used. Earlier 404 until Pages enabled; account rate
limits; index caching/stale links. Recent reported working or integrated
features: analyser after click bug fix, Sports Centre, family album,
restaurant Demonstrate and waiter challenge, conditional workshop,
directions, birthday mission, Picture the Phrase, lost dog, Bolt
breakfast, updated index with Start Learning. Earlier fixes: Dress Paolo
progress, change input, directions mode, checkout audio, City menu
button, story select. progress_checks.html recently uploaded; user saw
no visible change and questioned whether a separate button is needed.
Verify actual links and whether features are reachable; distinguish
uploaded file from integrated navigation. Do not assume the deployed
version matches prototype names. Preserve existing functionality and
avoid overwriting index blindly. Test iPhone touch interactions,
responsive layout, audio, answer checking, navigation and progress
persistence. Maintain a file manifest, activity inventory and changelog;
mark implemented/tested vs prototype vs planned vs missing/unverified.

Business and priorities

Core course completely free. Kickstarter and investor pitch explored;
funding model not settled. Compare with Duolingo and Fluyo for
positioning without copying. Distinctive value: systematic English
foundations, visual/kinesthetic grammar, immersive reusable city and
content-rich CLIL. Prioritise learner testing and curriculum
completeness before expanding adult courses or advanced exhibits.
Creator has extensive English-teaching experience in Italy and online,
and speaks Italian and Spanish.

Instructions for Claude

Use this document as historical design context, not proof of deployment.
First request the current live website URL and repository/source files,
audit every activity against this inventory, and identify missing links,
duplicate prototypes, gaps and regressions. Produce a curriculum map by
CEFR level and prerequisite, and a status tracker. Keep existing working
features, free access, British English and protected Stick Man geometry.
Ask before changing foundational sequence or navigation architecture.
Propose improvements in small testable steps. Do not conflate the
separate DO I DIO IDO project with the children’s course. Record new
decisions in an updated master document so work can be shared between
assistants. This export is a reconstructed project summary, not a
verbatim transcript or source-code backup; some older ideas may remain
unrecovered.
- 2026-12-16: Sentence analyser now handles subject relative clauses (who/that/which): 'Everyone who played enjoyed themselves', 'The man who lives next door is a teacher'. Shows the big Stick Man with a small one inside the head (WHO = head of the small man). Analyser link cache-bust bumped to ?v=20261217 in index.html and grammar_route.html.
- 2026-12-16: Sentence analyser: 'Famous puzzle sentences' menu (had had, Buffalo buffalo, The horse raced past the barn fell, The old man the boat, The complex houses married and single soldiers, Colourless green ideas sleep furiously) with hand-checked Stick Man breakdowns and 'Puzzle explained' boxes. Typing a puzzle sentence also triggers it. Analyser link now ?v=20261218.
- 2026-12-16: Sentence analyser: emphatic DO (I do like pizza), DO as main verb (I do what I want), and two-clause sentences with a conjunction (Wherever I go, I bring my knife / I bring my knife wherever I go; when, if, because, although, while, until, etc.) shown with a purple 'extra' Stick Man plus a main Stick Man. Analyser link ?v=20261222.
- 2026-12-16: Analyser: noun clauses after say/think/know/hope… ('He said that he was happy') shown as a small purple Stick Man held in the main Stick Man's hand. Link ?v=20261223.
- 2026-12-16: Analyser: two-clause sentences also work without a comma (tries each split). Link ?v=20261224.
- 2026-12-16: Analyser: 'He told me that he was happy' (tell/show/promise/teach/warn/remind + object + clause); object written under the hand. Link ?v=20261225.
- 2026-12-16: Sentence analyser big update (link ?v=20261227): ~90 new verbs (bark, hit, bite, hug, spend…); orders and Let's (hidden subject YOU/WE, dashed head); opening -ing/to phrases (Walking down the street, I saw…); time/place openers (After school, I…; Yesterday I…); greetings/names before a sentence; fixed phrases (Hello, Thank you); Never have I… and Not only…but; long subjects (Neither of them, Hardly anyone, To learn English); It is important that…; relative clause after the verb (This is the house that Jack built); this/that/these/those + BE fixed in the main parser. Regression: 87 earlier results identical, only previously-failing sentences changed.
- 2026-12-16: Analyser: Push/Pull/Add NOT/contraction buttons now also work on the main clause of the composite views (that-clauses, describing clauses, adjective+that, two clauses joined, opening phrases/time words). Pulled elbow word shown as an orange tag. Link ?v=20261228.
- 2026-12-16: Analyser: Pull makes the elbow slide behind the head and the forearm stretch (animated, ~1s) in composite views; elbow word and NOT labelled on the arm. Link ?v=20261229.
- 2026-12-16: Analyser: complements after BE (the house, a teacher, happy) now sit on the HAND (figure and table), not in 'Then'. Link ?v=20261230.
- 2026-12-16: second_conditional.html now supports the 5-minute lesson mode (?quick=1) like the other 17 check pages (8 questions, 'Play the full check' button, never lowers existing stars).
- 2026-12-16: Added passive.html (B1 check b1-passive, route stop chk-passive after Second Conditional, Time Laboratory). Stick Man vScene: object moves into the head, BE at the elbow, past participle on the hand, BY + doer. 25 items, quick mode included. Wired into paolo_route.js, grammar_route.html, index.html, review.html. This completes the B1 grammar topics.
- 2026-12-16: Park and Paolo's House are now route stops (park-games, paolos-house) in English Explorer after My Bag of Things. beginner_adventure.html records actDone('park') when Treasure Hunt, Build or Describe finishes, and actDone('house') when Find 5 objects finishes. Existing lesson-3 completions also count for the park. paolo_route.js ?v=20261232.
- 2026-12-16: **Time Machine converted to the check engine** (time_machine_v2.html, check a2-timemachine, A2). Same filename. The explore part keeps the original grammar() and Stick Man diagram (times x simple/continuous x affirmative/question/negative, with Listen). The 12 original rounds are now tile items (the Stick Man shows the finished sentence after Check) plus 16 choose/type/listen items, 28 in all; quick mode included. Route stop 'time-machine' now has check id a2-timemachine (stamp id unchanged, so the Passport stamp is automatic). review.html replays kind 't'. Original saved as time_machine_v2_ORIGINAL (not deployed). paolo_route.js ?v=20261233.
- 2026-12-16: **Short Answers and Wake Up the Elbow converted to the check engine** (same filenames). short_answers.html: check a1-shortanswers (A1, 24 questions; original 10 rounds kept as choose items, plus tiles, type, full-form and listen; the elbow moves from the question to the answer pose). wake_up_the_elbow_v2.html: check a1-elbow (A1, 28 questions; the original machine is the explore playground with Push/Pull/NOT/contraction animated, and the 14 rounds are tile items, with a few extras). Both have quick mode; review.html replays kinds 'a' and 'e'. The type-answer normaliser now treats the iPhone curly apostrophe as a straight one. Route stops short-answers and wake-up-elbow now carry the check ids (stamp ids unchanged). paolo_route.js ?v=20261234.
- 2026-12-16: **Six more older activities handled.** Converted to the check engine (same filenames, quick mode, review replay kind 'g'): broken_time_machine.html (a2-brokentm, 19 q), modal_machine_v3.html (a2-modals, 27 q: choose the modal then build), whose_is_it.html (a2-whose, 20 q), time_detective.html (a2-detective, 18 q). Each has an explore screen where the Stick Man turns a statement into the question (or push/pull/NOT for the modals). guess_my_profile_v5.html and make_me_say_yes.html stay as the original games but now record completion (actDone 'profile' when the mystery is solved, 'yes' after 8 questions), so their route stops stamp automatically. paolo_route.js ?v=20261235.
- 2026-12-16: Curly-apostrophe sweep. All check pages were audited. The typed-answer checker treats the iPhone ’ as ' in every page that has a type question with a contraction. Fixed the last two stragglers: review.html (replays type questions from any page) and question_master_grand_challenge.html. Rule for new pages: copy the norm() with .replace(/[’‘]/g,"'") from short_answers.html.
- 2026-12-16: **City Adventurer places get check pages.** New files city_centre_check.html (a2-citycentre, 26 q), supermarket_check.html (a1-supermarket, 29 q), restaurant_check.html (a1-restaurant, 25 q), birthday_check.html (a2-birthday, 23 q): choose, tiles, type (with accept lists) and listen, an explore screen where the Stick Man shows the key sentences, and quick mode. The original games (paolos_city_centre.html, paolos_supermarket_v4.html, paolos_restaurant.html, paolos_birthday.html) are untouched and each check page's home links to its game. Route stops city-directions, supermarket, restaurant and birthday-mission now open the check pages (stamp ids unchanged, check ids added). review.html gScene now shrinks long hand text. paolo_route.js ?v=20261236.
- 2026-12-17: Fixed the 'Songs and movement' route stop never completing. paolos_music_room.html now records each finished song (Sing Along to the end or Play to the end) in paoloMusicV1, shows a tick on each song and a progress line, and calls actDone('songs') when all three songs are finished. Route ACT maps 'songs' to 'songs'. Note: the Move with Paolo page (paolos_body_song.html) is not hooked; the stop completes on the three songs. paolo_route.js ?v=20261237.
- 2026-12-17: New activity monster_builder.html (Monster Builder). Learners choose body (pig, giraffe, crocodile, turtle), colour and pattern, then for eyes, ears, mouths, horns, arms, legs, wings and tails: how many (0 to max), which animal it is like and size (small, medium, big). The page draws the monster live as SVG, then reveals it with a pop-in animation and reads a generated British English description aloud (It has got four big eyes like a cat's.). Modes: Build a monster (name it, save to My Zoo of up to 12 in localStorage paoloMonsterV1, save picture as PNG), Read and build and Listen and build challenges (random monster described in words, learner builds it, checked out of 10, 1-3 stars; 2+ stars records actDone('monster')). Target language: have got / hasn't got any, numbers 0-8, body-part vocabulary, size adjectives, like + possessive 's. Standalone page: NOT yet linked from index or added to the route (no route stop, ACT mapping 'monster' not added); placement in the English Explorer stage awaiting owner decision.
- 2026-12-17: Monster Builder added to the route as a stamp: stop 'monster-builder' (place Park) in English Explorer straight after 'Welcome to the Park' (no dedicated animals lesson exists; animals appear in the Park and in Picture and Word Memory). ACT maps 'monster-builder' to 'monster' (set by 2+ stars in a challenge, or by saving a monster to the zoo). paolo_route.js ?v=20261238 in index, passport, beginner_adventure, grammar_route.
- 2026-12-17: New place Paolo's Zoo: zoo_check.html (check a1-zoo, A1, 24 items). Explore: 12 animals (lion, elephant, giraffe, monkey, panda, penguin, crocodile, parrot, rabbit, bear, kangaroo, dolphin) x Eats / Lives / Does; the Stick Man shows A lion eats meat -> What does a lion eat? (DOES at the elbow, base verb at the hand), Where does a giraffe live?, Does an elephant drink with its trunk? Check: animal names, present simple he/she/it (-s, copies), does/doesn't, short answers (Yes, it does / No, it doesn't), listening, tiles and typing; quick-lesson mode included. Route stop 'zoo' (place Zoo) in Time Traveller straight after 'chk-doq' (Do I Move?) because it uses does questions. paolo_route.js ?v=20261239. Not added to the flat link list or search keywords in index.html (like the other city check pages). Ideas not built: Nature Reserve map scene, animal habitats/diets lesson (herbivore/carnivore), Zoo roleplay with a zookeeper.
- 2026-12-17: New game guess_my_animal.html (Guess My Animal, two-way duel). Each side has a secret animal from 16 (lion, tiger, elephant, zebra, giraffe, panda, bear, kangaroo, penguin, dolphin, snake, cow, parrot, owl, duck, rabbit). The learner asks the computer (choose or type) What colour is it? How many legs has it got? What does it eat? Where does it live? Can it swim/fly/climb trees? Has it got fur/feathers/scales/stripes/wings/a long neck/a trunk? Does it eat meat/fish/grass? Does it live in Africa/the sea/on a farm? and crosses out animals on a board (optional Cross out for me hint). Then the computer asks the learner questions, and the learner must answer correctly in English (It's grey. / It has got four legs. / Yes, it can. / No, it doesn't.; wrong auxiliary is flagged). Either side guesses with Is it a lion? (Yes, it is. / No, it isn't.). Winning records actDone('guess-animal') and paoloGuessAnimalV1 win count. Route stop 'guess-animal' (place Zoo) after 'zoo' in Time Traveller; paolo_route.js ?v=20261240. Facts use 'can' only where true (e.g. most mammals can swim; giraffe marked as not swimming). Ideas not built: build-the-question tiles mode, speech input, more animals.

- 2026-12-17: Added Plant-Eaters and Meat-Eaters (`diet_check.html`, a1-diet), Paolo's Nature Reserve (`nature_reserve_check.html`, a1-reserve, tile map of 8 zones) and Zookeeper Roleplay (`zookeeper_check.html`, a2-zookeeper). Route order after Do I Move?: Zoo Animals, Plant-Eaters, Nature Reserve, Zookeeper, Guess My Animal. My zoo lesson renamed "Zoo Animals" because `paolos_zoo.html` (Paolo's Zoo) already exists on the site (not yet seen by Claude; link or merge later). New pages and Monster Builder added to the searchable list in index.html. No map hotspot yet for zoo or reserve. Stick Man label fix for long subjects/auxiliaries. Route script `?v=20261241`.

- 2026-12-19: New map image (zoo and nature reserve added); hotspots for Zoo (paolos_zoo.html) and Nature Reserve; Museum hotspot now live (museum_check.html). Sentence Analyser: subject relative clause + main verb ("The boy who had pizza felt sick"), long subjects wrap in the head. New: Paolo's Museum (`museum_check.html`, a2-museum, was/were, did, there was/were; route stop after Time Detective). Main page: "Practise again" shows up to 3 checks with 1 star. New `parents_teachers.html` (method, progress report from this device, privacy, reset). Guess My Animal: "Build the question" tile mode (remembered in `paoloGAModeV1`). Route script `?v=20261242`. Not done: speech input, zoo merge (needs paolos_zoo.html), iPhone voice test, ads vs 1.99 decision; check versions of older games need the source files (Sentence Factory, Family, Weather Station, What If).

- 2026-12-26: Beginner Adventure now uses the illustrated picture set (45 files `pic_*.webp` in the site root: 8 fruit, 10 animals/park, 12 school, 11 home, 4 room scenes). A picture layer in `beginner_adventure.html` swaps object emoji and the built-in bench/duck/desk drawings for the pictures; the house activity shows room scenes. Picture sheets were generated by the owner in ChatGPT with the prompts in `Beginner_Adventure_Picture_Prompts.md`. Rebuild plan doc: "Paolo's City: rebuild plan". Next: new home screen, streak and XP (phase 1).

- 2026-12-26: Phase 1 preview `home.html` (new home screen): live Stick Man Grammar Machine (later version with the visible brain and travelling elbow, same scene as Stick Man Now) looping statement to question; header with avatar (`paolo_avatar.webp`, cropped from the map), streak and XP/level; daily goal ring (goal 2 activities, from paolo_streak days); Continue button (next route stop, 5-minute lesson for checks); Earn more stars (1-star checks); collapsible learning path from paolo_route.js with stars; Play shelf; bottom nav. XP is derived, not stored: 10 per star plus 10 per completed check, 15 per completed activity; level = 100 XP. Not yet linked from index.html.

- 2026-12-27: The new home screen is now the main page. `index.html` = new home (Stick Man with brain, streak/XP, daily goal, path, shelf, bottom nav). The previous main page (illustrated map, activity list, search, old Stick Man intro) is now `city_map.html`, with a Home button at the top. `home.html` redirects to `index.html`. The old index is backed up as city_map.html (same content plus the Home button). Pages that link back to "index.html" now land on the new home.
