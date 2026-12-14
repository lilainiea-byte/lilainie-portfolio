# Portfolio: status

Last updated: 2026-12-13

## Where it stands
Live at https://www.lilainie.com (Vercel, auto-deploys on push to `main`). The Red Room redesign went live 2026-12-13 (commit f0edc4c). GitHub push uses a classic token "portfolio push Dec 2026" stored in the Mac keychain; it expires 2027-01-12. Repo `lilainiea-byte/lilainie-portfolio`.
Last commit on `main` work: 2026-07-29 (availability line, About pillar order).
Technical detail lives in `CLAUDE.md`. Use the `ship` skill to publish.

## In progress
- Feedback round 1 on The Red Room (2026-12-13): removed the repeated hero line; hid old tags in the detail view; headings read with spaces for screen readers; phone header now uses solid dark LA and menu discs. Round 4 mockups for the empty space beside The Lab, Field Work and Reach out in `design/mockups-2026-12/round4/` (A split, B circles, C full width), waiting on her pick. About rewritten from her interview (headline "I'm the girl with the big, beautiful, creative brain."); the work microsite stays unnamed until TKTC clears it. "Creative technologist" added to the home hero line. "Work, remembered" renamed "Paper trail", one line only. She ruled out A; C+ headers (full-width headings, photo circle as the o in Work, orange email circle as the o in out, small sphere after Lab) built into the site. Header now slides away on scroll down, returns on scroll up or after 0.6s without scrolling (fixed a bug where clicking a header link kept it pinned). Subtle scroll reveals on the home page (headings rise in, rows and steps fade up, rules draw in, Lab panels ease in, sphere and photo circle drift). Added ltlforever.com to the LTL project.
- Redesign brainstorm (started 2026-12-13). Brief: `design/portfolio-brief-2026-12-13.md`, plus LinkedIn source in `~/Projects/linkedin/profile-script.md`.
- Decided 2026-12-13: aim at design, innovation, AI research and health tech teams (grad school is a bonus). Feel: playful, interactive, warm and personal; bold colour in moderation. Mobile-first. Evolve the current palette, also try other palettes in mockups. Hero B ("Curious about the people who don't come back"). AYARESA in a Lab with a server-checked password case study.
- Also decided: no grad school mention yet; Lab tile titled "Care that travels"; curate older projects (feature 3 or 4 that fit, file the rest well in a "more work" area); keep it light personally (warmth through voice and design, no health story or extra personal details).
- Direction G (The Red Room) is built on branch `redesign/red-room` (whole site; lint, types and build pass). Not committed or deployed. Waiting on her review of the local site and the draft About copy. Known small fixes: hide old tags (Partnerships, Implementation) in the project detail view; screen readers read split headings without spaces ("HowI work"); header can look faded over content mid-scroll on phones; portrait scroll not yet tested on a real phone. Toolkit stays as its own page with collapsible logo groups. No password page: Care that travels walkthroughs are by email (the access gate lives in AYARESA itself). About keeps her story (wellness-space opening) with the new direction woven in, not a LinkedIn repeat; draft copy needs her approval. Restored `ltl-logo.png` (still used by the Larger Than Life card).
- Round 3 mockups in `design/mockups-2026-12/round3/` (G The Red Room, H Retention Curve, I Loop): Klick Health-inspired, real photography, one accent each. Waiting on her pick.
- Round 2 mockups in `design/mockups-2026-12/round2/` (D soft chrome, E colour rooms, F chrome lab): groovy display type, chrome objects, no dot stream, less repetition, Receipts shown as "Work, remembered". Waiting on her pick.
- Round 1 mockups in `design/mockups-2026-12/` (A safe, B studio, C bold), screenshots in `shots/`. She picked A. Revised as `a2-safe-motion.html` (orange "DON'T COME BACK.", step 3 renamed "Prototype and test", hero dot stream, marquee, rotating badge, scroll motion). Then A3 (`a3-refined.html`): she found A2 static yet too playful and repetitive, so A3 drops the dot stream, badge, sticker, marquee and repeated lines, adds a scroll-lit statement, stacked project cards, cursor image previews. Receipts shown as "Work, remembered" on the site. Waiting on her feedback.
- Old mockups dropped (moved to the Trash). Branch still `mockups/redesign-explorations`; kept the Power of Inclusion award fix in `projects.ts`. `ltl-logo.png` still deleted, undecided.

## Next up
- "Why people leave free things" drop-off study as a design-thinking case study (own research only, no SFC data).
- More supplemental media for Black Youth In STEAM and Ubuntu.

## Open questions
- Has Web Analytics been turned on in the Vercel dashboard?

## Log (newest first)
- 2026-12-13: Phone fixes live (0a39cff): header now stays hidden while scrolling on iPhone, circle photos stay round and red while scrolling (colour on deliberate tap only), Lab intro reads "Some of the things I'm working on now:". Tested in Chrome's phone mode; still to check on her real iPhone.
- 2026-12-13: Toolkit AI group renamed Applied AI & Experimentation, 7 cards. Committed the redesign (f0edc4c) and pushed it to main with a new GitHub token (old keychain login was stale). Live on www.lilainie.com.
- 2026-12-13: Fixed the header after a click, added reappear-on-stop and home scroll reveals. She wants it to replace the live site after this; next is commit, Vercel preview, then merge to main.
- 2026-12-13: Built C+ headers and the scroll-away header.
- 2026-12-13: About rewritten in her voice, Paper trail rename, C+ header mockup made.
- 2026-12-13: Her first review: hero line cut, small fixes done, round 4 header mockups made, About and Lab naming in progress.
- 2026-12-13: Built The Red Room across the whole site on `redesign/red-room`; checked it locally at desktop and phone size.
- 2026-12-13: She picked G, The Red Room. Started the real build on `redesign/red-room`.
- 2026-12-13: Round 2 read as cartoony; she pointed to klick.com and asked for something real. Made round 3 (G, H, I) from a vision-agent brief.
- 2026-12-13: She found A2 too playful and static and the dot stream too busy; sent groovy type and chrome references. Made round 2 (D, E, F).
- 2026-12-13: Made A3 (refined, less repetition, Receipts renamed "Work, remembered").
- 2026-12-13: She picked mockup A; made A2 with motion and the step 3 rename.
- 2026-12-13: Reviewed the live site against the LinkedIn revamp. Dropped old mockups, set direction for the redesign (see In progress). Made 3 mockups (A safe, B studio with live dot-stream hero, C bold teal/marigold/coral).
- 2026-11-04: Made mockups A, B and C. Open: program length (7 or 8 weeks), what "retention doubled" covers, whether the 85% and survey figures are public, `ltl-logo.png` restore, AYARESA case study.
- 2026-10-19: Moved to ~/Projects/portfolio.
- 2026-09-24: Chose the drop-off study as the next project.
- 2026-07-28/29: Brainstorm Africa project, About rewrite, focus-area filtering.
- 2026-07-08 to 07-10: Animations, SEO and OG, About rework, employer-polish pass, custom domain.
