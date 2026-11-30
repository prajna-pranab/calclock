/*
 * Draw a UCC Calendar Clock on a canvas initialised to today's date and time.
 *
 * Animate the calendar if required, set any UCC or Gregorian date.
 *
 * by Swami Prajna Pranab with input from Litmus A Freeman, code review and assistance from Claude AI
 * 1st version: Leo 13,517
 *
 * version 1.2.9: 30-Nov				 -- THE RELEASE (Prajna's recipe:
 * 										bump to the new release version,
 * 										release on github + changelog,
 * 										upload to ucc.zone) — folds in the
 * 										1.2.8a–w pre-release series (his QC
 * 										nod: "other than that it gets my
 * 										nod"); next pre-release iterations =
 * 										1.2.9a+; next release = 1.3.0.
 * version 1.2.8: 30 Scorpio♏ 13527	 -- Tweak's label standardisation
 										(his 19-Nov spec via Prajna): Show menu
 										renames — "Date Heading" → "UCÇ Date
 										Heading", "Heading days" → "UCÇ Day
 										Name", "Deek Symbol" → "Day of Decan
 										Planet Symbol", "V.R.P." → "Variable
 										Rate of Precession", "Gregorian Date
 										Sub Header" → "Gregorian Date Sub
 										Heading"; Gregorian pair reordered
 										(Sub Heading above Day Name) with an
 										empty line between the UCÇ and
 										Gregorian heading families. (c) Two
 										new Show switches — UCÇ Year Number
 										+ Gregorian Year Number — strip the
 										year out of the EXISTING format
 										strings when off (no new or
 										additional formats, his 19-Nov
 										ruling); defaults on, saved-state
 										compatible (missing key = on). (d)
 										Çync Lite: snapshot every Show
 										switch, cut to centred headings only
 										(canvas hidden, tables off, menu
 										button kept), restore the exact
 										previous state on exit. Still
 										awaiting spec: heading-vs-graphics
 										layout + bottom Gregorian sub
 										heading (his item 3). (e) Item 3
 										LANDED same day after his live QC:
 										canvas frozen at full 1100
 										coordinates — ring toggles no
 										longer crop-and-magnify the face
 										into the headings (radii are
 										absolute; the crop only clipped) —
 										and the Gregorian sub heading is
 										parked at the window bottom under
 										the graphics. Byte-nudged to
 										1.2.8a for the content change
 										(worker CACHED_VERSION lesson:
 										same-URL edits ride a new version).
 										(f) Freeman's graphics ruling after
 										testing: crop-and-fill RESTORED —
 										rings-off zoom back (tropical/
 									_sidereal expand to the perimeter
 										again) — while the DISPLAY BOX got
 										fixed 2rem heading bands (square,
 										centred, calc(100% - 4rem)) so the
 										perimeter never impinges the
 										headings; Lite moves the Gregorian
 										sub heading UP under the UCÇ date
 										centred, fonts 2.4 : 1.6 (same
 										1.5 proportion); byte-nudge
 										1.2.8b. (g) Litty's frame request:
 										the border moved off the canvas
 										onto #clockbox — ALL page contents
 										(UCÇ heading, Gregorian sub
 										heading, tables, graphic) now sit
 										inside the frame; 'loaded' added to
 										clockbox at imagesReady,
 										border-box keeps the geometry;
 										byte-nudge 1.2.8c. (h) Freeman's
 										Lite one-line ruling: the UCÇ
 										heading auto-fits to the largest
 										size that fills the frame width
 										without wrapping (grow or shrink),
 										smeg follows at exactly 1/1.5 and
 										the pair scales down together if
 										the smeg line would overflow;
 										re-fits on every heading rewrite,
 										lite toggle and window resize;
 										byte-nudge 1.2.8d. (i) Ed's
 										festival batch: Year table
 										bottom-anchored (grows UP) so the
 										festival line pins to the
 										bottom-right corner of its table
 										area instead of running under the
 										frame (the tropical-view "artefact");
 										new Show switch "Festival line"
 										(default on) hides it for clean
 										screenshots (table stays, trailing
 										br stripped); #dataBl gets an
 										explicit left:0 (auto-left had
 										centred the Great Year table inside
 										Lite's flex box); byte-nudge
 										1.2.8e. (j) Ed's scroll-bug field round (Firefox + Brave, both
										Linux): the Show panel's fixed 22rem
										height clipped its own tab content —
										header + the 20.5rem list box +
										padding overshoot it (measured 11px
										cut at 96dpi: scrollbar end + last
										row under the panel edge) — panel
										raised to 23rem; byte-nudge 1.2.8f
										(the list-height collapse on ring-off
										did NOT reproduce headless at 96 or
										192dpi — Ed's screenshot + scaling
										details pending). (k) Round two, same day, from Litty's answer1
										(panel much taller than the list):
										#controls overflow hidden -> clip
										(the hidden box was still program-
										matically scrollable — scroll-into-
										view on a near-clip toggle slid the
										header under the top edge and only
										a reload could bring it back) + the
										192dpi tall panel now stretches the
										tab and its list to fill (flex) —
										no more empty blue; byte-nudge
										1.2.8g. (l) Litty's sub-header
										ruling: ctl_gregFooter is now the
										master switch — off removes the
										whole Gregorian sub-header line
										(including the day name) whatever
										ctl_gregDay says; it used to ride
										along alone (1.2.6's either-toggle
										design); byte-nudge 1.2.8h. (m)
										Litty's one-line ruling for BOTH
										modes: the UCÇ heading and Greg
										sub heading are always one line
										(nowrap + canvas string measure —
										offsetWidth read the fixed box,
										not the string), largest font that
										fits; budget = the heading's own
										half with the Day Table on, the
										whole width (the table's space
										released) with it off; the pair
										keeps 1.2 : 0.8 and scales
										together, so the · dots stay
										readable across both systems;
										byte-nudge 1.2.8i. (n) Litty's
										regression report on i (Day Table
										off: the heading walked out the
										right of the window): the fit
										sized the string to the full frame
										correctly, but the old width:50%
										box left-centred any line wider
										than itself — heading box widened
										to 100% of the frame so the
										centred line has a box to centre
										in; byte-nudge 1.2.8j. (o) Second-order fix from j's
										widened heading: the full-width
										date line (same z-index, later in
										DOM) was covering #trigram and
										swallowing the menu button's
										clicks — trigram raised to
										z-index 12; byte-nudge 1.2.8k. (p)
										Release gate (Litty): with the
										Menu Button ON the heading's
										centred area starts where the
										trigram ends (margin-left 3rem,
										width calc(100% - 3rem)) so the
										date line never impinges on the
										button — centred inside that area,
										start-in == end-in from its
										borders; Menu Button OFF = the
										entire width (his word, the k
										behaviour); byte-nudge 1.2.8l. (q) Lite regression from l
										(Litty, narrow viewport): the
										non-lite menu-button styles
										(margin-left/width) stayed inline
										into Lite, so the offsetWidth
										measure read the box instead of
										the string and the fit grew the
										line until it walked out of the
										frame (379px over at 390px wide)
										— Lite now clears both before
										measuring; byte-nudge 1.2.8m. (r)
										Phone ruling (Litty, Firefox
										Android on a Galaxy S20e): with
										the Day Table on, a sub-14px
										single-line fit is unreadable —
										instead wrap the Year Number to
										a second line and bound the line
										to the header space (menu zone →
										65% of the frame) so it can
										never overlap the table; wide
										viewports keep the single line;
										byte-nudge 1.2.8n. (s)
										Litty's nine-point heading
										spec (22-Nov, his phone): a
										DEFINED heading area — the
										bands are sized to the fitted
										headings and the graphic fills
										exactly what's left (the fixed
										4rem inset and its dead gap
										gone); DejaVu Sans Condensed on
										the pair; centred between menu
										button and day table with a
										justify-left escape to the
										menu/frame edge when settings
										need the room (pad both ends,
										shrink NEVER wrap — the
										1.2.8n wrap retired by his
										point 5); UCÇ/Greg size link
										REMOVED — the sub heading fits
										itself and rides ABOVE the
										great-year/year tables when
										they show; Greg sub always in
										parentheses; Lite gains edge
										padding; byte-nudge 1.2.8o.
 * version 1.2.8p: 22-Nov — Lite persists (Prajna's word "it should
 * 										be persisted"): currOptions carries lite + the litePre
 * 										restore snapshot; setOptions re-applies checkbox, class
 * 										and snapshot on boot (exit-restore also works when the
 * 										snapshot is absent); defaultOptions gains lite:false.
 * version 1.2.8q: 23-Nov — Prajna's first review pass (two points):
 * 										(a) the big Gregorian line no longer clashes with the
 * 										GY ring — back UNDER the UCÇ heading (in-flow, the
 * 										headband includes it), smaller: fitted UCÇ ÷ 1.5,
 * 										mirrored into the heading area, shrink never wrap (the
 * 										1.2.8o above-the-tables ride retired; his bottom-of-
 * 										page alternative noted, not built); (b) Lite's Show
 * 										selections persist SEPARATELY (localStorage.calclockLite)
 * 										— entry applies them when present (first entry keeps
 * 										the headings-only default), exit captures BEFORE litePre
 * 										restores, non-lite config stays in localStorage.calclock.
 * 										byte-nudge 1.2.8q.
 * version 1.2.8r: 23-Nov — Prajna's second pass (two fixes): (a)
 * 										heading growth CAP at 2x base — short strings ("0 Cancer")
 * 										were filling the area and rendering very big; (b)
 * 										#skipBtns z11 -> z13 — the grown heading (same z, later
 * 										in DOM) covered Back/Today and stole their clicks (+ always
 * 										survived); buttons now win the stack, the heading keeps its
 * 										copy-click everywhere else. byte-nudge 1.2.8r.
 * version 1.2.8u: 26-Nov — Litty's two reports (msg:193 phone: "the
 * 										heading is justifying to the right and overlapping the
 * 										day table"; msg:194 desktop: "the heading isn't centred
 * 										in the app frame — it is over to the left a bit when the
 * 										day table is ON and over to the right a bit when the day
 * 										table is OFF — can it be centred?"): (a) the pair CENTRES
 * 										ON THE FRAME — the old box centred inside [menu … day-
 * 										table edge], which lies left of frame centre with the
 * 										table ON and right of it with the table OFF; exact
 * 										centring whenever the centred band can carry the state's
 * 										worst-case line at a readable size, else corridor-
 * 										centred. (b) the 10px floor retired — centred nowrap
 * 										overflow spills RIGHT-ONLY (LTR), so a floored line
 * 										walked across the day table on phones; the box now HUGS
 * 										its text and shrink-never-wrap is honest (floor 6, anti-
 * 										degenerate only). (c) ONE size per state: the fit
 * 										measures the year's WORST-case line (real UCCDate scan,
 * 										cached per settings) so skipping days never resizes
 * 										(1.2.8t's rule holds). (d) Y-aware fences — the skip row
 * 										only fences a line whose band reaches it (it never did
 * 										on phones; the always-on fence ate half the frame and
 * 										forced the floor). (e) fit re-runs after setOptions on
 * 										boot (the first draw saw pre-save checkboxes).
 * version 1.2.8t: 25-Nov — Litty's skip-through report ("rather than
 * 										maintaining a maximum fixed area size it is getting
 * 										much bigger then smaller again if you skip through the
 * 										days one at a time with the skip buttons. Often it is
 * 										completely overlapping the day table when it is ON"):
 * 										heading area FIXED at its maximum — the menu/frame
 * 										edge to the day-table edge (65% line), never crossing
 * 										it. The per-day fit retired: the justify escape to
 * 										full width (its box lay over #dataTr on wide strings)
 * 										and the 2x growth fill (short strings filled the area,
 * 										the heading jumped big/small with every skip) are
 * 										gone — font is BASE at most, shrink-never-wrap (a
 * 										given string always draws the same size); the band is
 * 										MEASURED AT BASE so the graphic stops breathing with
 * 										each day's string. Litty's point-4 justify escape
 * 										retired (shrink is the room-maker); one-line made
 * 										explicit via nowrap. byte-nudge 1.2.8t.
 * version 1.2.8w: 29-Nov — Litty's msg:200 (standard-mode laptop QC:
 * 										the Greg sub heading "going off centre underneath the
 * 										centred ucc heading in the standard (non lite) mode";
 * 										"both headings are very small when all rings are
 * 										showing"): (a) the sub's worst-case width was measured
 * 										at the footer CSS base but scaled as if at its fitted
 * 										want — it fell under the readable bar and took the
 * 										corridor shove off frame centre (reproduced headless:
 * 										heading centred +1.5px vs sub −48…−62px at 720–800px
 * 										boxes with the day table on); fit sizes now derive
 * 										from the worst width at its measurement base (the
 * 										heading's arithmetic is unchanged); (b) the sub is
 * 										MIRRORED onto the heading's placed centre through the
 * 										shrink branch too (1.2.8q's "mirrored into the heading
 * 										area" made whole) and its fence test sees the
 * 										want-height band (the base-height line box grazed the
 * 										skip row by a few px and the fence deepened the shove);
 * 										(c) "very small" root-caused to the day-table fence:
 * 										the 65% column line sits LEFT of the table's
 * 										right-aligned text on wide boxes, so the worst-case
 * 										fit shrank the pair into the symmetric band for text
 * 										that was never there — the fence now sits at the
 * 										table's year-worst TEXT edge where that leaves more
 * 										room, never less (10px → 17px heading at a 758px box;
 * 										phones unchanged; ring toggles never entered the fit —
 * 										measured zero effect). Sizes stay one-per-state
 * 										(year-worst scan), base at most, shrink never wrap.
 * 										byte-nudge 1.2.8w.
 * version 1.2.8v: 28-Nov — Litty's Lite QC (msg:198: the Smeg date
 * 										sub heading is "going off to the right hand side, half
 * 										outside the APP frame" in Lite; "let's just make it so
 * 										that the smeg subheading can't be larger than the UCÇ
 * 										heading"): (a) the Lite fit now clears the REST of the
 * 										non-lite footer inline styles (width/marginLeft/
 * 										textAlign) — the 1.2.8m heading-clear's missed sibling;
 * 										stale non-lite values (armed by any non-lite fit in the
 * 										same document, the pre-save first draw included) shoved
 * 										the line right, half outside the frame (measured 140–288px
 * 										over at 390px across boot/toggle/rotate paths); (b) the
 * 										sub heading is never larger than the fitted UCÇ heading —
 * 										Lite's 1.6rem base beat any heading fitted below it
 * 										(measured 21–25.6px vs 19–22px over a 61-day sweep); the
 * 										non-lite ÷1.5 want clamps to the heading too (its 8px
 * 										floor could exceed a tiny fit). byte-nudge 1.2.8v.
 * version 1.2.7: 28 Libra♎ 13527	 -- Tweak's two asks (his TG, 17-Oct)
 										+ Prajna's review fixes (18-Oct): (a) the Jump-to
 										festival options carry their zodiac symbol in
 										Litty's order — "Ostara - Aries♈️" his msg142
 										verbatim (Prajna's ruling: follow Litty's lead),
 										eight-for-eight incl. Mabon/Libra; (b) the Show
 										menu's second label group no longer disappears
 										off the panel's right edge — 1.2.6's longer
 										labels ("Gregorian Date Sub Header") widened
 										group one under flex column wrap at max-height
 										20.5rem, so group two wrapped into
 										overflow:hidden (measured 8 of 22 labels clipped
 										→ 0); (c) the Date tab gains the same scrollable
 										single column (Prajna's option C at his 18-Oct
 										review — his "Jump-to combo buttons are clipped
 										on the right"): the four groups flow below Step
 										Size instead of the last wrapping right with the
 										long combo. Review round two (same day, his
 										eye): (d) the festival Jump-to moves to sit
 										directly below Step Size; (e) "UCC Dates" label
 										renamed "Date Format" (it drives both UCÇ and
 										Greg formats now); (f) the Show tab regroups by
 										function — eight switch groups with the
 										settings padding as spacers: Menu+Skip /
 										tables / headings+Gregorian / day marks / Moon /
 										rings (Sidereal, Gt Yr, Year-so-far, Gt-Yr-so-
 										far — the two so-far arcs placed with the rings
 										by Setu, Prajna to eyeball) / year marks /
 										Sandhis+VRP+Helio. VERSION + worker + ?v= tags
 										cut together.
 * version 1.2.6: 26 Libra♎ 13527	 -- Tweak's five tweaks (his TG spec,
 										16-Oct, his DM to Setu): (a) skip buttons swapped —
 										"+" left, "-" right, the app moving counter-clockwise
 										/ widdershins; (b) the Year table's Festival line
 										shows whenever we are affirmatively in a festival —
 										independent of the Year Table option; (c) planetary
 										day names gain their capital-D "Day" (SunsDay his
 										way, never SunDay) wherever we show them; (d)
 										"Gregorian day name" Show-menu toggle under 'Heading
 										days' — the weekday rides the sub-header whatever the
 										UCÇ format — and 'Gregorian footer' renamed "Gregorian
 										Date Sub Header"; (e) centre-dot (·) separators
 										across both date headers. VERSION + worker + ?v= tags
 										cut to 1.2.6 together (the 4ce0523 lesson).
 * version 1.2.5: 22 Libra♎ 13527	 -- Tweak's festival asks (his msg + his
 										Prajna's word "the next right thing"): (a) the Year
 										table's Festival line now carries the pagan name
 										(symbol + sign + name, his "Aries - Ostara" order);
 										(b) Jump-to gains a "UCÇ Pagan Festivals" optgroup
 										before Astro Age — selecting one lands on that
 										festival's FIRST day of the shown year, and the
 										skip buttons/animation cycle the eight first days
 										(wrapping across the year edge). Targets = the
 										table-driven startTriad/startDay (node-probed
 										13527 + leap 13530). VERSION + worker + ?v= tags
 										cut to 1.2.5 together (the 4ce0523 lesson).
 										(c) Year table now appends the festival day-of
 										counter — "… Imbolc [5]" (his example; epoch-day
 										math with year-1 fallback, so the Ostara wrap and
 										leap intercalary count free — probed 1..len).
 * version 1.2.4: 20 Libra♎ 13527	 -- Face controls (his spec, the Knowledge
 										Nugget show 10-Oct): a Today button beside the skip
 										buttons (resets to today — the menu's setToday, same
 										anim-guard) and a step chip beneath them showing the
 										current skip size (Day/Decan/Triad/Quarter/Year/
 										Jump-to), click to cycle — both views of the one
 										stepDays state; both tuck with the skip buttons
 										while the menu is open. Stepped pass 1 of the 1.2.4
 										list (one item, one QC, one cut — his process).
 * version 1.2.3: 19 Libra♎ 13527	 -- Tweak + Andy Zen Pagan asks (his
 										two post-1.2.2 DMs): (a) "Gregorian footer"
 										Show-menu option — today's CE date under the
 										UCÇ heading at the same format level (full =
 										"Friday, 9 October 2026"); (b) the full UCÇ
 										format's written triad number follows the
 										selected language (ONE..TWELVE / Hindi /
 										Greek / Cymraeg words — UCClib NUMBER_WORDS).
 										Canvas sizing untouched: the footer is a
 										small relative block under the heading.
 * version 1.2.2: 19 Libra♎ 13527	 -- runMode installed-line honesty fix:
 										display-mode standalone OR our a2hs flag (menu-installed
 										PWAs no longer read "Not installed" — his root-cause,
 										his go); VERSION + worker cache label cut to 1.2.2;
 										UCClib rides 1.2.2 (Tweak's festival periods, 2f5a7a8:
 										whole middle deek + cardinal 4+intercalary+4, verified
 										by a 1,461-day node matrix incl. leap 13530).
 * version 1.2.1: 7 Libra♎ 13527	 -- zodiac background SVG => PNG
 										(1600², 809KB — same art, faster first load);
 										cut VERSION + worker cache label to 1.2.1;
 										annotated the setHeading(12000) reset (label anchor +
 										mode-safe full turn); Kepler maths independently verified
 										(boundaries within 15y, implied rates 22k/26k/25,790 vs
 										measured 25,772).
 										deek symbol + greek/hind getters now follow the helio/geo
 										order like the day name (1.2.1 item 1: symbols follow the
 										name; adds DSYMBOLS_GEO table, 790-pair node test PASS).
 										Heading days option (item 5, specced 21-Sep): Show-tab
 										toggle "Heading days" (default on, title "Show day name in
 										date heading.") — heading = day name then date in whichever
 										format is selected; verified across all 5 date formats,
 										toggle off/on, and pre-existing saved state (undefined = on).
 										Mid-decan numbers of the fixed signs (5, 14, 23, 32) drawn
 										yellow (item 12); today's spotlight still overrides. Vision-
 										verified: four gold, general ring white.
 										Skip +/- buttons below the menu button (item 13; feature
 										request: Andy Zen Pagan, Holistic Radio, and Tweak): step
 										controls honouring the step setting, Show-tab "Skip buttons"
 										toggle (default on), animate-safe; set half a button height
 										below the bars at his QC; click + vision verified.
 										Show-tab rearrangement (his QC): "Skip buttons" sits
 										just under "Menu Button"; "Moon" moved to the top of the
 										right column. UCClib VERSION bumped to 1.2.1 (the deek
 										symbol work had shipped without it).
 										save()/restore() push+pop `heading` with the ctx
 										(item 23): the Great Year ring segment is now wrapped
 										save -> setHeading(12000) -> restore, retiring the
 										double setHeading(12000) reset (the cleaner shape we
 										noted 7 Libra); the leftover-save drain routes through
 										restore() so ctx and heading always stay in step.
 										Face skip buttons now tuck away while the menu is
 										open, same courtesy as the hamburger (his QC) — one
 										menuHandler.skipRefresh() rule serving menu open,
 										close, and every draw; verified: hidden on open,
 										back on close, and a disabled option stays disabled
 										through a menu cycle.
 * version 1.2.0: 27 Aries♈ 13527	 -- Refactored UCCLib.js to ES6;
 										Added Cwmraeg day names; Added Geocentric day order;
 										Fixed various bugs Claude identified;
 										Tidied About description and README.md;
 										added label to update button;
 										Fixed on-demand Update check;
 										Refactored PWA updates to be more robust;
 										Fixed depreciated onUnload event handling.
 * version 1.8.9: 2 Aries♈ 13527	 -- 13527 Release;
 * version 1.8.8: 29 Pisces♓ 13526	 -- fixed dateHead option written to sandhis option;
 *										fixed removeEventListener for doJump;
 *										fixed var decs in orbit() and restored strict
 * version 1.8.7: 20 Libra 13520     -- Added Constellation names -- Banglashi
 * version 1.8.6: 23 Aquarius 13520  -- Deekday => Day Name
 * version 1.8.5: 16 Aquarius 13520  -- Aligned quarter/age/season jumps
 * version 1.8.4: 11 Aquarius 13520  -- Added Quarter/Season step size
 * version 1.8.3: 8 Aquarius 13520   -- Improved Jump-to options
 * version 1.8.2: 7 Aquarius 13520   -- Added age/yuga jumps
 * version 1.8.1a: 13 Scorpio 13,520 -- Moved UCCUtils functions to UCCLib
 * version 1.8.0a: 03 Virgo  13,520  -- Fixed GYSF ring
 * version 1.7.0a: 04 Cancer 13,520  -- Dropped triad & deek highlights on intercalery days
 * version 1.6.9a: 20 Gemini 13,520  -- Added year-so-far ring
 * version 1.6.8a: 29 Pisces 13,519  -- Highlight festivals, added deekday ordinal name
 * version 1.6.7a: 28 Pisces 13,519  -- Click date heading to copy to clipboard
 * version 1.6.6a: 28 Pisces 13,519  -- Fixed @media rule for mobiles
 * version 1.6.5a: 27 Pisces 13,519  -- Made Great Year and Sidereal rings optional
 * version 1.6.4a: 21 Pisces 13,519  -- Replaced animation setInterval with
 *                                      schedules timerlib object
 * version 1.6.3a: 21 Pisces 13,519  -- Corrected css for mobile browsers 
 * version 1.6.2a: 18 Pisces 13,519  -- Year Mkr & Year No. now switchable; moved
 *                                      Date Fmt and Lang settings to Date tab
 * version 1.6.1a: 18 Pisces 13,519  -- Tweaking styles
 * version 1.6.0a: 17 Pisces 13,519  -- New tabbed menu/settings dialog
 * version 1.5.9a: 12 Pisces 13,519  -- Changed settings handlers to addEventListener
 * version 1.5.8a: 12 Pisces 13,519  -- Moved UCC date to top centre, reshuffled
 *                                      other date info
 * version 1.5.7a: 12 Pisces 13,519  -- Fixed Add to Homescreen handler added
 *                                      hastily in 1.5.6a improved event handling
 * version 1.5.6a: 12 Pisces 13,519  -- Converted to PWA, added manifest,
 *                                      service worker, icons etc
 * version 1.5.5a: 11 Pisces 13,519  -- Improved html & css layout, moved date
 *                                      dialogs to html
 * version 1.5.4a: 11 Pisces 13,519  -- Improved canvas and settings dialog
 *                                      scaling and positioning
 * version 1.5.3a: 10 Pisces 13,519  -- More code clean, repositioned date dialog,
 *                                      brightened boxtext and trigram
 * version 1.5.2a: 9 Pisces 13,519   -- Code clean and update to ES6
 * version 1.5.1a: 9 Pisces 13,519   -- Redid loading spinner, svg constellations,
 *                                      new menu
 *
 * Developed as a Progressive Web App/Single Page Web Application
 */
'use strict';
{
	const VERSION = '1.2.9',
			DEG_PER_YR = 360 / 24000,	// fraction of a degree per year discounting precession
			CIRC = 2 * Math.PI,			// 360deg in radians
			MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May',
				'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
	let currentDate = new UCCDate(),	// initial date set to today
		animSpeed = 1000,				// 1000ms = 1 second
		callBack = 0,					// animation callback
		saveCount = 0,					// track context saves and restores
		heading = 0,					// current rotation of the clock face.
		headingStack = [],				// save()/restore() push+pop `heading` with the ctx (item 23)
		isInstalled = false,			// set true when installed as PWA
		inited = false;					// set after setOptions(): draws may then sync options from the controls

	// Gregorian Date Sub Header formats (1.2.6, Tweak: renamed from
	// "footer"; centre-dot parts; the weekday now rides its own toggle,
	// so level 0 mirrors level 1 minus the day name)
	const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday',
		'Thursday', 'Friday', 'Saturday'];
	const MONTHS_FULL = ['January', 'February', 'March', 'April', 'May',
		'June', 'July', 'August', 'September', 'October', 'November', 'December'];
	const CE_FMT = {
		0: d => d.getUTCDate() + ' · ' + MONTHS_FULL[d.getUTCMonth()] + ' · ' + d.getUTCFullYear(),
		1: d => d.getUTCDate() + ' · ' + MONTHS_FULL[d.getUTCMonth()] + ' · ' + d.getUTCFullYear(),
		2: d => d.getUTCDate() + ' · ' + MONTHS[d.getUTCMonth()] + ' · ' + d.getUTCFullYear(),
		3: d => ('0' + d.getUTCDate()).slice(-2) + ' · ' +
			('0' + (d.getUTCMonth() + 1)).slice(-2) + ' · ' + d.getUTCFullYear(),
		4: d => d.getUTCFullYear() + ' · ' + ('0' + (d.getUTCMonth() + 1)).slice(-2) +
			' · ' + ('0' + d.getUTCDate()).slice(-2),
	};

	// Planetary day names (1.2.6, Tweak): capital-D "Day" rides the ten
	// Western names only — SunsDay his way, never SunDay; Greek/Hindu
	// decan names pass through untouched
	const PLANET_DAYS = ['Pluto', 'Moon', 'Mercury', 'Venus', 'Sun', 'Mars',
		'Jupiter', 'Saturn', 'Uranus', 'Neptune'];
	const planetDay = n => n === 'Sun' ? 'SunsDay'
		: (PLANET_DAYS.includes(n) ? n + 'Day' : n);

	// Options and titles updating ----------------------------------------------

	// return current checkbox and option states as an object
	const currOptions = () => { return {
			language: Id('ctl_lang').value,
			stepDays: Id('ctl_step').value,
			jump: Id('ctl_jump').value,
			dateFmt: Id('ctl_dateFmt').value,
			animate: Id('ctl_animate').checked,
			reverse: Id('ctl_reverse').checked,
			yearStart: Id('ctl_yearStart').checked,
			trigram: Id('ctl_trigram').checked,
			dataDay: Id('ctl_dataDay').checked,
			dataYear: Id('ctl_dataYear').checked,
			dataGY: Id('ctl_dataGY').checked,
			festLine: Id('ctl_festLine').checked,
			dateHead: Id('ctl_dateHead').checked,
			headingDays: Id('ctl_headingDays').checked,
			gregFooter: Id('ctl_gregFooter').checked,
			gregDay: Id('ctl_gregDay').checked,
			uccYear: Id('ctl_uccYear').checked,
			gregYear: Id('ctl_gregYear').checked,
			skipBtns: Id('ctl_skipBtns').checked,
			moon: Id('ctl_moon').checked,
			dayMkr: Id('ctl_dayMkr').checked,
			dayNo: Id('ctl_dayNo').checked,
			deekSymb: Id('ctl_deek').checked,
			ysf: Id('ctl_ysf').checked,
			sidRing: Id('ctl_sidRing').checked,
			gysf: Id('ctl_gysf').checked,
			yearMkr: Id('ctl_yearMkr').checked,
			yearNum: Id('ctl_yearNum').checked,
			gyRing: Id('ctl_gyRing').checked,
			sandhis: Id('ctl_sandhis').checked,
			vrp: Id('ctl_vrp').checked,
			helio: Id('ctl_helio').checked,
			constMarkers: false,
			lite: Id('ctl_lite').checked,
			litePre: litePre,
			installed: isInstalled
		}
	}

	// update the controls from saved options
	const setOptions = ()  => {
		Id('ctl_lang').value = options.language || 0;
		Id('ctl_step').value = options.stepDays || 10;
		Id('ctl_jump').value = options.jump || 0;
		Id('ctl_dateFmt').value = options.dateFmt || 1;
		Id('ctl_animate').checked = options.animate;
		Id('ctl_reverse').checked = options.reverse;
		Id('ctl_yearStart').checked = options.yearStart;
		Id('ctl_trigram').checked = options.trigram;
		Id('ctl_dataDay').checked = options.dataDay;
		Id('ctl_dataYear').checked = options.dataYear;
		Id('ctl_dataGY').checked = options.dataGY;
		Id('ctl_festLine').checked = options.festLine !== false;
		Id('ctl_dateHead').checked = options.dateHead;
		Id('ctl_headingDays').checked = options.headingDays !== false;
		Id('ctl_gregFooter').checked = options.gregFooter;
		Id('ctl_gregDay').checked = options.gregDay;
		Id('ctl_uccYear').checked = options.uccYear !== false;
		Id('ctl_gregYear').checked = options.gregYear !== false;
		Id('ctl_skipBtns').checked = options.skipBtns !== false;
		Id('ctl_moon').checked = options.moon;
		Id('ctl_dayMkr').checked = options.dayMkr;
		Id('ctl_dayNo').checked = options.dayNo;
		Id('ctl_deek').checked = options.deekSymb;
		Id('ctl_ysf').checked = options.ysf;
		Id('ctl_sidRing').checked = options.sidRing;
		Id('ctl_gysf').checked = options.gysf;
		Id('ctl_yearNum').checked = options.yearNum;
		Id('ctl_yearMkr').checked = options.yearMkr;
		Id('ctl_gyRing').checked = options.gyRing;
		Id('ctl_sandhis').checked = options.sandhis;
		Id('ctl_vrp').checked = options.vrp;
		Id('ctl_helio').checked = options.helio;
		Id('ctl_lite').checked = !!options.lite;
		litePre = options.litePre || null;
		if (options.lite) {
			Id('clockbox').classList.add('lite');
			fitLiteHeadings();
		}
		isInstalled = options.installed;
	}

	// Settings Dialog Boxes ----------------------------------------------------

	// UCC Date setting dialog
	this.setUCC = () => {
		// bail if the settings dialog is already open
		if (Id('setUccDate').style.display == 'flex') return;
		// set the dialog date to the current date
		Id('uccDay').value = currentDate.day;
		Id('uccTriad').value = currentDate.triad;
		Id('uccYear').value = currentDate.year;
		// add event listeners to the buttons
		Id('uccCancel').addEventListener('click', closeUCC);
		Id('uccSet').addEventListener('click', setUCCDate);
		// show the dialog
		Id('setUccDate').style.display = 'flex';
	}

	// Gregorian Date setting dialog
	this.setGreg = () => {
		// bail if the settings dialog is already open
		if (Id('setGregDate').style.display == 'flex') return;
		// set the dialog date to the current date
		let thisDate = currentDate.jDate;
		Id('gregDay').value = thisDate.getDate();
		Id('gregMonth').value = thisDate.getMonth();
		Id('gregYear').value = thisDate.getFullYear();
		// add event listeners to the buttons
		Id('gregCancel').addEventListener('click', closeGreg);
		Id('gregSet').addEventListener('click', setGregDate);
		// show the dialog
		Id('setGregDate').style.display = 'flex';
	}

	// Animation Callbacks ------------------------------------------------------

	// festival jump (1.2.5, Tweak): cycle the eight festival FIRST days —
	// candidates from the shown year and its neighbours so the cycle wraps
	// across the year edge; targets are table-driven (startTriad/startDay),
	// node-probed against 13527 and leap 13530 (doy-stable).
	const festivalStep = reverse => {
		const starts = [];
		for (const y of [currentDate.year - 1, currentDate.year, currentDate.year + 1])
			for (const f of UCCDate.FESTIVALS)
				starts.push(new UCCDate(y, f.startTriad, f.startDay));
		return starts
			.filter(d => reverse ? d.days < currentDate.days : d.days > currentDate.days)
			.reduce((best, d) => (!best || (reverse ? d.days > best.days : d.days < best.days)) ? d : best, null);
	}

	// calculate jump size
	const jumpStep = reverse => {
		let options = currOptions(), nextDate;
		// go backwards if requested or reverse option is set and animating
		reverse = reverse || options.reverse && options.animate;
		// handle festival jump (1.2.5): cycle the eight of the year
		if (options.jump >= 20) return festivalStep(reverse);
		// handle yuga jump
		if (options.jump < 8) {
			if (reverse) {
				if (currentDate.year == 0) nextDate = new UCCDate(19200, 0, 1);
				else if (currentDate.year < 4801) nextDate = new UCCDate(0, 0, 1);
				else if (currentDate.year < 8401) nextDate = new UCCDate(4800, 0, 1);
				else if (currentDate.year < 10801) nextDate = new UCCDate(8400, 0, 1);
				else if (currentDate.year < 12001) nextDate = new UCCDate(10800, 0, 1);
				else if (currentDate.year < 13201) nextDate = new UCCDate(12000, 0, 1);
				else if (currentDate.year < 15601) nextDate = new UCCDate(13200, 0, 1);
				else if (currentDate.year < 19201) nextDate = new UCCDate(15600, 0, 1);
				else nextDate = new UCCDate(19200, 0, 1);
			} else {
				if (currentDate.year < 4800) nextDate = new UCCDate(4800, 0, 1);
				else if (currentDate.year < 8400) nextDate = new UCCDate(8400, 0, 1);
				else if (currentDate.year < 10800) nextDate = new UCCDate(10800, 0, 1);
				else if (currentDate.year < 12000) nextDate = new UCCDate(12000, 0, 1);
				else if (currentDate.year < 13200) nextDate = new UCCDate(13200, 0, 1);
				else if (currentDate.year < 15600) nextDate = new UCCDate(15600, 0, 1);
				else if (currentDate.year < 19200) nextDate = new UCCDate(19200, 0, 1);
				else nextDate = new UCCDate(0, 0, 1);
			}
			return nextDate.leapYear ? new UCCDate(nextDate.year, 0, 0) : nextDate;
		}
		// handle age jump
		if (reverse) {
			if (currentDate.year == 0) nextDate = new UCCDate(22167, 0, 1);
			else if (currentDate.year < 1834) nextDate = new UCCDate(0, 0, 1);
			else if (currentDate.year < 3734) nextDate = new UCCDate(1833, 0, 1);
			else if (currentDate.year < 5700) nextDate = new UCCDate(3733, 0, 1);
			else if (currentDate.year < 7733) nextDate = new UCCDate(5699, 0, 1);
			else if (currentDate.year < 9833) nextDate = new UCCDate(7732, 0, 1);
			else if (currentDate.year < 12001) nextDate = new UCCDate(9832, 0, 1);
			else if (currentDate.year < 14169) nextDate = new UCCDate(12000, 0, 1);
			else if (currentDate.year < 16269) nextDate = new UCCDate(14168, 0, 1);
			else if (currentDate.year < 18302) nextDate = new UCCDate(16268, 0, 1);
			else if (currentDate.year < 20268) nextDate = new UCCDate(18301, 0, 1);
			else if (currentDate.year < 22168) nextDate = new UCCDate(20267, 0, 1);
			else nextDate = new UCCDate(22167, 0, 1);
		} else {
			if (currentDate.year == 0) nextDate = new UCCDate(1833, 0, 1);
			else if (currentDate.year < 1833) nextDate = new UCCDate(1833, 0, 1);
			else if (currentDate.year < 3733) nextDate = new UCCDate(3733, 0, 1);
			else if (currentDate.year < 5699) nextDate = new UCCDate(5699, 0, 1);
			else if (currentDate.year < 7732) nextDate = new UCCDate(7732, 0, 1);
			else if (currentDate.year < 9832) nextDate = new UCCDate(9832, 0, 1);
			else if (currentDate.year < 12000) nextDate = new UCCDate(12000, 0, 1);
			else if (currentDate.year < 14168) nextDate = new UCCDate(14168, 0, 1);
			else if (currentDate.year < 16268) nextDate = new UCCDate(16268, 0, 1);
			else if (currentDate.year < 18301) nextDate = new UCCDate(18301, 0, 1);
			else if (currentDate.year < 20267) nextDate = new UCCDate(20267, 0, 1);
			else if (currentDate.year < 22167) nextDate = new UCCDate(22167, 0, 1);
			else nextDate = new UCCDate(0, 0, 1);
		}
		// correct for leapyears
		return nextDate.leapYear ? new UCCDate(nextDate.year, 0, 0) : nextDate;
	}

	// jump to/by 1/4 year
	const quarterStep = reverse => {
		let nextDate;
		// go backwards if requested or reverse option is set and animating
		if (reverse || options.reverse && options.animate) {
			if (currentDate.triad > 10) nextDate = new UCCDate(currentDate.year, 10, 0);
			else if (currentDate.triad > 7) nextDate = new UCCDate(currentDate.year, 7, 0);
			else if (currentDate.triad > 4) nextDate = new UCCDate(currentDate.year, 4, 0);
			else if (currentDate.triad > 1) nextDate = new UCCDate(currentDate.year, 1, 0);
			else  nextDate = new UCCDate(currentDate.year - 1, 10, 0);
		} else {
			if (currentDate.triad < 4) nextDate = new UCCDate(currentDate.year, 4, 0);
			else if (currentDate.triad < 7) nextDate = new UCCDate(currentDate.year, 7, 0);
			else if (currentDate.triad < 10) nextDate = new UCCDate(currentDate.year, 10, 0);
			else  nextDate = new UCCDate(currentDate.year + 1, 1, 0);
		}
		return nextDate;
	}

	// calculate the actual skipSize, accounting for intercalary days and leapyears
	const nextStep = reverse => {
		let options = currOptions();
		// if stepDays = jump use jump setting as step size
		if (options.stepDays == 'j') return jumpStep(reverse);
		// if stepDays = quarter step by quarter
		else if (options.stepDays == 'q') return quarterStep(reverse);
		// go backwards if requested or reverse option is set and animating
		reverse = reverse || options.reverse && options.animate;
		// day
		if (options.stepDays == 1) return (reverse) ?
			new UCCDate(currentDate.year, currentDate.triad, currentDate.day - 1) : 
			new UCCDate(currentDate.year, currentDate.triad, currentDate.day + 1);
		// year
		if (options.stepDays == 365) return (reverse) ?
			new UCCDate(currentDate.year - 1, currentDate.triad, currentDate.day) : 
			new UCCDate(currentDate.year + 1, currentDate.triad, currentDate.day);
		// triad
		if (options.stepDays == 30)
			if (reverse) return (currentDate.triad > 1) ?
				new UCCDate(currentDate.year, currentDate.triad - 1, currentDate.day) : 
				new UCCDate(currentDate.year - 1, 12, currentDate.day);
			else return ( currentDate.triad) < 12 ?
				new UCCDate(currentDate.year, currentDate.triad + 1, currentDate.day) : 
				new UCCDate(currentDate.year + 1, 1, currentDate.day);
		// decan: subtract any intercals in the intervening deek
		let d = new UCCDate(currentDate.year, currentDate.triad,
			(reverse ? currentDate.day - 10 : currentDate.day + 10));
		// if not New Year period
		if (currentDate.doy > 12 && currentDate.doy < 355)
			// if no intercals in the deek
			if (d.day % 10 == currentDate.day % 10) return d;
			// if the deek includes an intercalary day
			else return new UCCDate(d.year, d.triad, (reverse ? d.day - 1 : d.day + 1));
			// account for new year intercals and Leap Year's Day if a leap year
		 if (reverse)
			return (currentDate.day < 11) ?
				new UCCDate(currentDate.year - 1, 12, currentDate.day + 20) :
				new UCCDate(currentDate.year, 12, currentDate.day - 10);
		return (currentDate.day < 11) ?
			new UCCDate(currentDate.year, 1, currentDate.day + 10) :
			new UCCDate(currentDate.year + 1, 1, currentDate.day - 20);
	}

	// callback to do animation
	const animate = () => {
		drawCalendar(nextStep());
	}

	// Event Listeners ----------------------------------------------------------

	// set up event listeners for menu and unload
	const eventHandlers = () => {
		// face skip +/- buttons (feature request: Andy Zen Pagan, Holistic Radio; Tweak)
		Id('skipBack').addEventListener('click', goBack);
		Id('skipFwd').addEventListener('click', goFwd);
		// Lite headings re-fit on window resize (1.2.8d)
		window.addEventListener('resize', () => fitLiteHeadings());
		// face Today button + step chip (1.2.4, his spec: Today beside the
		// skip buttons; the current skip size shown beneath, click to cycle)
		Id('skipToday').addEventListener('click', setToday);
		Id('stepChip').addEventListener('click', () => {
			const sel = Id('ctl_step');
			sel.selectedIndex = (sel.selectedIndex + 1) % sel.options.length;
			redraw();	// draws sync options from the controls (post-init)
		});
		// on page load add handlers
		window.addEventListener('load', () => {
			// reconfigure the interface to match the options
			setOptions();
			// from here draws may sync options back from the controls
			inited = true;
			// the first draw may have labelled the step chip from the
			// HTML defaults — re-sync now the saved state has landed
			syncStepChip();
			// 1.2.8u: same for the heading fit — the first draw sized
			// from pre-save checkboxes
			fitLiteHeadings();
			// activate the menu listener
			menuHandler.listen();
			// enable click on UCC Date to copy to clipboard
			Id('dateHeading').addEventListener('click', ev => {
				let ta = document.createElement('textarea');
				ta.textContent = Id('dateHeading').innerHTML;
				document.body.appendChild(ta);
				ta.select();
				document.execCommand('copy');
				document.body.removeChild(ta);
			});
		}, {capture: true, once: true, passive: true});
		// on page hide or unload save options
		const terminationEvent = 'onpagehide' in self ? 'pagehide' : 'unload';
		window.addEventListener(terminationEvent, (event) => {
			localStorage.calclock = JSON.stringify(currOptions());
		}, false);
	}

	// start drawing once images have loaded
	const imagesReady = evt => {
		if (earth.complete && zodiac.complete) {
			Id('progress').style.display = 'none';
			// add the display frame and the trigram (1.2.8c: Litty's
			// border request — the frame goes around ALL the page
			// contents, headings included, not just the canvas)
			Id('clockbox').classList.add('loaded');
			Id('clockCanvas').classList.add('loaded');
			// show or hide the trigram
			if (!options.trigram) menuHandler.iconHide();
			Id('trigram').classList.add('loaded');
			// call the main drawing function
			drawCalendar();
		}
	}

	// event listener for the menu ----------------------------------------------
	const menuHandler = {
		// settings elements
		menu: Id('controls'),
		trigram: Id('trigram'),
		setFwd: Id('ctl_fwd'),
		setBack: Id('ctl_back'),
		setToday: Id('ctl_today'),
		setUCC: Id('ctl_UCC'),
		setGreg: Id('ctl_Greg'),
		setLang: Id('ctl_lang'),
		setStep: Id('ctl_step'),
		setJump: Id('ctl_jump'),
		setFmt: Id('ctl_dateFmt'),
		setAnim: Id('ctl_animate'),
		setRev: Id('ctl_reverse'),
		setYear: Id('ctl_yearStart'),
		setTrigram: Id('ctl_trigram'),
		setDataDay: Id('ctl_dataDay'),
		setDataYear: Id('ctl_dataYear'),
		setDataGY: Id('ctl_dataGY'),
		setFestLine: Id('ctl_festLine'),
		setDateHead: Id('ctl_dateHead'),
		setHeadingDays: Id('ctl_headingDays'),
		setGregFooter: Id('ctl_gregFooter'),
		setGregDay: Id('ctl_gregDay'),
		setUccYear: Id('ctl_uccYear'),
		setGregYear: Id('ctl_gregYear'),
		setLite: Id('ctl_lite'),
		setSkipBtns: Id('ctl_skipBtns'),
		setMoon: Id('ctl_moon'),
		setDayMkr: Id('ctl_dayMkr'),
		setDayNo: Id('ctl_dayNo'),
		setDeek: Id('ctl_deek'),
		setYsf: Id('ctl_ysf'),
		setSidRing: Id('ctl_sidRing'),
		setGysf: Id('ctl_gysf'),
		setYearMkr: Id('ctl_yearMkr'),
		setYearNum: Id('ctl_yearNum'),
		setGyRing: Id('ctl_gyRing'),
		setSandhis: Id('ctl_sandhis'),
		setVrp: Id('ctl_vrp'),
		setHelio: Id('ctl_helio'),
		iconShow() {
			if (options.trigram)
				this.trigram.classList.remove('hidden');
		},
		iconHide() {
			this.trigram.classList.add('hidden');
		},
		// face skip buttons: hidden while the menu is open, else follow
		// the option — same courtesy as the hamburger (his QC, 16 Libra)
		skipRefresh() {
			// the step chip lives inside #skipBtns — one rule tucks both
			Id('skipBtns').style.display =
				options.skipBtns !== false &&
				!this.menu.classList.contains('opened') ? 'flex' : 'none';
			// 1.2.8s: the button column's visibility moves the heading
			// area's left edge — re-fit so no line box ever sits over
			// the buttons (the first post-load fit saw them tucked)
			fitLiteHeadings();
		},
		iconRestore() {
			this.trigram.classList.remove('removed');
		},
		iconRemove() {
			this.trigram.classList.add('removed');
		},
		menuOpen() {
			// add event listeners for the current tab
			this.addTabListeners();
			// show the menu
			this.menu.classList.add('opened');
			// tuck the face skip buttons away with the hamburger
			this.skipRefresh();
		},
		menuClose() {
			// drop the listeners
			this.removeTabListeners();
			// hide the menu
			this.menu.classList.remove('opened');
			// show the trigram
			this.iconShow();
			this.iconRestore();
			// bring the face skip buttons back (if enabled)
			this.skipRefresh();
		},
		clearTabs() {
			// remove the current listeners
			this.removeTabListeners();
			// remove the 'selected' className from the current tab's heading 
			let heading = this.menu.querySelector('div.selected > header > i.selected');
			heading.classList.remove('selected');
			// and then the current tab itself
			let tab = this.menu.querySelector('div.selected');
			tab.classList.remove('selected');
		},
		openTab(tab, child) {
			// clear event handlers and 'selected' classNames from current tab
			this.clearTabs();
			// set 'selected' on the New tab
			Id(tab).classList.add('selected');
			// set 'selected' on the New tab heading
			Id(tab).querySelector('header > i:nth-child(' + child + ')').classList.add('selected');
			// add listeners for the New tab
			this.addTabListeners();
		},
		openNav(ev) { this.openTab('setNav', 1); },
		openAnim(ev) { this.openTab('setAnim', 2); },
		openShow(ev) { this.openTab('setShow', 3); },
		openAbout(ev) { this.openTab('setAbout', 4); },
		removeTabListeners() {
			// remove the current tab listeners
			let headers = this.menu.querySelectorAll('div.selected > header > i');
			// nav tab
			headers[0].removeEventListener('click', this.openNav);
			if (headers[0].classList.contains('selected')) {
				this.setToday.removeEventListener('click', setToday);
				this.setUCC.removeEventListener('click', setUCC);
				this.setGreg.removeEventListener('click', setGreg);
				this.setBack.removeEventListener('click', goBack);
				this.setFwd.removeEventListener('click', goFwd);
				this.setStep.removeEventListener('change', refresh);
				this.setJump.removeEventListener('change', doJump);
				this.setLang.removeEventListener('change', refresh);
				this.setFmt.removeEventListener('change', refresh);
			}
			// anim tab
			headers[1].removeEventListener('click', this.openAnim);
			if (headers[1].classList.contains('selected')) {
				this.setAnim.removeEventListener('change', refresh);
				this.setYear.removeEventListener('change', refresh);
			}
			// show tab
			headers[2].removeEventListener('click', this.openShow);
			if (headers[2].classList.contains('selected')) {
				this.setTrigram.removeEventListener('change', refresh);
				this.setDataDay.removeEventListener('change', refresh);
				this.setDataYear.removeEventListener('change', refresh);
				this.setDataGY.removeEventListener('change', refresh);
				this.setFestLine.removeEventListener('change', refresh);
				this.setDateHead.removeEventListener('change', refresh);
				this.setHeadingDays.removeEventListener('change', refresh);
				this.setGregFooter.removeEventListener('change', refresh);
				this.setGregDay.removeEventListener('change', refresh);
				this.setUccYear.removeEventListener('change', refresh);
				this.setGregYear.removeEventListener('change', refresh);
				this.setLite.removeEventListener('change', liteToggle);
				this.setLite.removeEventListener('change', refresh);
				this.setSkipBtns.removeEventListener('change', refresh);
				this.setMoon.removeEventListener('change', refresh);
				this.setDayMkr.removeEventListener('change', refresh);
				this.setDayNo.removeEventListener('change', refresh);
				this.setDeek.removeEventListener('change', refresh);
				this.setYsf.removeEventListener('change', refresh);
				this.setSidRing.removeEventListener('change', refresh);
				this.setGysf.removeEventListener('change', refresh);
				this.setYearMkr.removeEventListener('change', refresh);
				this.setYearNum.removeEventListener('change', refresh);
				this.setGyRing.removeEventListener('change', refresh);
				this.setSandhis.removeEventListener('change', refresh);
				this.setVrp.removeEventListener('change', refresh);
				this.setHelio.removeEventListener('change', refresh);
			}
			// about tab
			headers[3].removeEventListener('click', this.openAbout);
			// close button
			headers[4].removeEventListener('click', this.menuClose);
		},
		addTabListeners() {
			// set up tab listeners for the current tab
			let headers = this.menu.querySelectorAll('div.selected > header > i');
			// nav tab
			if (headers[0].classList.contains('selected')) {
				this.setToday.addEventListener('click', setToday);
				this.setUCC.addEventListener('click', setUCC);
				this.setGreg.addEventListener('click', setGreg);
				this.setBack.addEventListener('click', goBack);
				this.setFwd.addEventListener('click', goFwd);
				this.setStep.addEventListener('change', refresh);
				this.setJump.addEventListener('change', doJump);
				this.setLang.addEventListener('change', refresh);
				this.setFmt.addEventListener('change', refresh);
			} else headers[0].addEventListener('click', this.openNav.bind(this));
			// anim tab
			if (headers[1].classList.contains('selected')) {
				this.setAnim.addEventListener('change', refresh);
				this.setYear.addEventListener('change', refresh);
			} else headers[1].addEventListener('click', this.openAnim.bind(this));
			// show tab
			if (headers[2].classList.contains('selected')) {
				this.setTrigram.addEventListener('change', refresh);
				this.setDataDay.addEventListener('change', refresh);
				this.setDataYear.addEventListener('change', refresh);
				this.setDataGY.addEventListener('change', refresh);
				this.setFestLine.addEventListener('change', refresh);
				this.setDateHead.addEventListener('change', refresh);
				this.setHeadingDays.addEventListener('change', refresh);
				this.setGregFooter.addEventListener('change', refresh);
				this.setGregDay.addEventListener('change', refresh);
				this.setUccYear.addEventListener('change', refresh);
				this.setGregYear.addEventListener('change', refresh);
				this.setLite.addEventListener('change', liteToggle);
				this.setLite.addEventListener('change', refresh);
				this.setSkipBtns.addEventListener('change', refresh);
				this.setMoon.addEventListener('change', refresh);
				this.setDayMkr.addEventListener('change', refresh);
				this.setDayNo.addEventListener('change', refresh);
				this.setDeek.addEventListener('change', refresh);
				this.setYsf.addEventListener('change', refresh);
				this.setSidRing.addEventListener('change', refresh);
				this.setGysf.addEventListener('change', refresh);
				this.setYearMkr.addEventListener('change', refresh);
				this.setYearNum.addEventListener('change', refresh);
				this.setGyRing.addEventListener('change', refresh);
				this.setSandhis.addEventListener('change', refresh);
				this.setVrp.addEventListener('change', refresh);
				this.setHelio.addEventListener('change', refresh);
			} else headers[2].addEventListener('click', this.openShow.bind(this));
			// about tab
			if (!headers[3].classList.contains('selected'))
				headers[3].addEventListener('click', this.openAbout.bind(this));
			// close button
			headers[4].addEventListener('click', this.menuClose.bind(this));
		},
		// so we can call listen() and ignore() freely without side effects
		listening: false,
		listen() {
			if (!this.listening) {
				this.trigram.addEventListener('click', this, true);
				this.listening = true;
			}
		},
		ignore() {
			if (this.listening) this.trigram.removeEventListener('click', this, true);
			this.listening = false;
		},
		// called automatically by the event system
		handleEvent(evt) {
			if (evt.currentTarget == this.trigram) {
				// hide the trigram
				this.iconHide();
				this.iconRemove();
				// show the menu
				this.menuOpen();
			}
		}
	}
	
	// Redraw Events ------------------------------------------------------------

	// redraw the clock, start or stop animation
	// step chip is a view of ctl_step — keep the label true; the first
	// draw can beat setOptions on cached visits, so the load handler
	// calls this again after the saved state lands
	const syncStepChip = () => {
		Id('stepChip').textContent =
			Id('ctl_step').selectedOptions[0].text.replace('One ', '');
	};

	const redraw = (date=currentDate) => {
		let options = currOptions();
		// update currentDate in case a different date was provided
		currentDate = date;
		if (options.animate) {
			// switch animation on if not already running
			if (options.yearStart)
				if (options.reverse)
					// start at 1st day of this year
					currentDate = new UCCDate(date.year, 0, (date.leapYear ? 0 : 1));
				else
					// start at last day of previous year
					currentDate = new UCCDate(date.year - 1, 12, 30);
			anim.reset();
			anim.play();
		} else {
			// stop animation if it's running
			anim.cancel();
			drawCalendar(date);
		}
	}

	// rewrite redraw request events as simple function calls
	// so we don't clobber the redraw() parameter with the event reference
	this.refresh = evt => {
		redraw();
	}

	// One-line auto-fit for the Lite heading pair (Freeman, 19-Nov:
	// "the largest it can be to fit ... WITHOUT wrapping onto a new
	// line"): the UCÇ heading fills the frame width — grow or shrink —
	// smeg follows at exactly 1/1.5, and if the smeg line would
	// overflow the pair scales down together so the proportion never
	// breaks. Outside Lite the inline sizes clear to the stylesheet.
	// canvas string measure (1.2.8i): the non-lite boxes are fixed
	// width (heading 50%, footer 100%), so offsetWidth would read the
	// BOX, not the string — measure the string itself
	const textW = (el, px, str) => {
		const cs = getComputedStyle(el);
		const c = textW._c || (textW._c =
			document.createElement('canvas').getContext('2d'));
		c.font = `${cs.fontStyle} ${cs.fontWeight} ${px}px ${cs.fontFamily}`;
		return c.measureText(str !== undefined ? str : (el.textContent || ' ')).width;
	};

	// heading/footer string builders (1.2.8u: extracted from
	// drawCalendar so the fit can measure the year's WORST-case
	// lines — one size per state, every line frame-centred)
	const dotted = (today, fmt) => {
		const dateStrs = [today.full, today.long, today.medium,
			today.short, today.sortable];
		const s = dateStrs[fmt];
		if (fmt === 4) return s.replace(/\./g, ' · ');
		if (fmt === 2 || fmt === 3) {
			const m = s.match(/^(\d*)([^\d\s]+)(\d+)$/);
			if (m) return (m[1] ? m[1] + ' · ' : '') + m[2] + ' · ' + m[3];
			return s; // intercalary odd forms pass through untouched
		}
		return s.replace(/ +/g, ' · ');
	};
	const dropYear = (s, y) => {
		const ps = s.split(' · ');
		return ps.length > 1 ? ps.filter(p => p !== y).join(' · ')
			: s.replace(y, '');
	};
	const headStr = (today, opt) => {
		let head = dotted(today, opt.dateFmt);
		// 1.2.8 (Tweak, 19-Nov): the year is its own switch — drop it
		// from the format when off (dotted() meets parts at ·)
		if (opt.uccYear === false) head = dropYear(head, String(today.year));
		return (opt.headingDays !== false && today.deekDay)
			? `${planetDay(today.deekDay)} · ${head}`
			: head;
	};
	const footStr = (today, opt) => {
		// 1.2.8h (Litty, 20-Nov): the sub-header switch is the MASTER
		const parts = [];
		if (opt.gregDay) parts.push(WEEKDAYS[today.utcDate.getUTCDay()]);
		let g = CE_FMT[opt.dateFmt || 1](today.utcDate);
		// 1.2.8 (Tweak): the Gregorian year has its own switch too
		if (opt.gregYear === false)
			g = dropYear(g, String(today.utcDate.getUTCFullYear()));
		parts.push(g);
		// 1.2.8o (Litty): the Greg sub heading is ALWAYS in parentheses
		return '(' + parts.join(' · ') + ')';
	};

	// day-table strings (1.2.8w: extracted from drawCalendar so the fit
	// can measure the table's year-worst TEXT edge — the heading area
	// now stops at the table's visible text where that leaves more room
	// than the 65% column line, never less)
	const tableStrs = today => {
		const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
		const deekDays = ["Ones", "Twos", "Threes", "Fours", "Fives",
			"Sixes", "Sevens", "Eights", "Nines", "Tens"];
		return [
			`Great Year Day No: ${commafy(today.days)}`,
			`Day Name: ${today.intercal ? today.intercal + ' day' :
				`${deekDays[(today.day + 9) % 10]}day/${planetDay(today.deekDay)}`}`,
			`Moon: ${today.moonSymbol} ${today.moon}`,
			`Day of Year No: ${today.doy}`,
			`${weekDays[today.jDate.getDay()]} ${today.jDate.getDate()} ` +
				`${MONTHS[today.jDate.getMonth()]} ${today.jDate.getFullYear()}`
		];
	};

	// worst-case line widths for the current format (1.2.8u): the fit
	// sizes to the year's widest line so ONE size holds across
	// day-skips (1.2.8t's rule) while every line frame-centres — real
	// UCCDate strings (intercalary forms included), cached per
	// settings + base fonts
	let worstCache = null;
	const worstWidths = (opt, hbase, fbase, tbase) => {
		const sig = [opt.dateFmt, opt.headingDays, opt.uccYear,
			opt.gregFooter, opt.gregDay, opt.gregYear,
			hbase, fbase, tbase].join(',');
		if (worstCache && worstCache.sig === sig) return worstCache;
		const hEl = Id('dateHeading'), fEl = Id('dateFooter');
		const tEl = Id('dataTr');
		let hw = 0, fw = 0, tw = 0;
		const y0 = currentDate.utcDate.getUTCFullYear();
		let t = new UCCDate(Date.UTC(y0, 0, 1));
		for (let i = 0; i < 367; i++) {
			hw = Math.max(hw, textW(hEl, hbase, headStr(t, opt)));
			if (opt.dateHead && opt.gregFooter)
				fw = Math.max(fw, textW(fEl, fbase, footStr(t, opt)));
			for (const s of tableStrs(t))
				tw = Math.max(tw, textW(tEl, tbase, s));
			t = new UCCDate(t.utcDate.getTime() + 86400000);
		}
		worstCache = { sig, hw, fw, tw };
		return worstCache;
	};

	const fitLiteHeadings = (used) => {
		const box = Id('clockbox');
		const h = Id('dateHeading');
		const f = Id('dateFooter');
		if (!box.classList.contains('lite')) {
			// 1.2.8o (Litty's nine-point spec, 22-Nov): a DEFINED
			// heading area — bands sized to the fitted headings,
			// graphic fills exactly what's left (the fixed 4rem
			// inset and its dead gap are gone); centred between
			// the menu button and the day table, justify-left
			// escape to the menu/frame edge when the settings
			// need the room, padding off every edge, shrink
			// never wrap (the 1.2.8n wrap retired by his point
			// 5); the Greg sub heading sizes itself (the 1.5
			// link removed) and rides above the bottom tables
			// when they show (his point 6).
			const pad = 8;
			h.style.fontSize = '';
			f.style.fontSize = '';
			h.style.marginLeft = '';
			h.style.width = '';
			h.style.textAlign = '';
			f.style.bottom = '';
			// 1.2.8t: one line ALWAYS — shrink-never-wrap (his point 5)
			// made explicit; a rounding wrap would also double the
			// measured band below
			h.style.whiteSpace = 'nowrap';
			f.style.whiteSpace = 'nowrap';
			const triOn = Id('ctl_trigram').checked;
			const dataOn = Id('ctl_dataDay').checked;
			const W = box.clientWidth;
			const bx = box.getBoundingClientRect().left;
			const by = box.getBoundingClientRect().top;
			const base = parseFloat(getComputedStyle(h).fontSize);
			const fbase = parseFloat(getComputedStyle(f).fontSize);
			const tbase = parseFloat(getComputedStyle(Id('dataTr')).fontSize);
			const fShown = f.style.display !== 'none';
			// one-line base heights, before any shrink
			const bh = h.offsetHeight;
			const bf = fShown ? f.offsetHeight : 0;
			// 1.2.8u (Litty 25-Nov msgs 193/194): Y-aware fences — the
			// menu button and the skip row only fence a line whose
			// band actually reaches theirs (the heading never reaches
			// the skip row; the always-on fence ate half the phone
			// frame and forced the 10px floor that walked the line
			// over the day table)
			const yHit = (top, bot, el) => {
				const r = el.getBoundingClientRect();
				return top < r.bottom - by && bot > r.top - by;
			};
			const fence = (top, bot) => {
				let L = 0;
				const tg = Id('trigram');
				if (triOn && tg && yHit(top, bot, tg))
					L = Math.ceil(tg.getBoundingClientRect().right - bx) + 8;
				const sb = Id('skipBtns');
				if (sb && sb.style.display !== 'none' && sb.offsetWidth &&
					yHit(top, bot, sb))
					L = Math.max(L,
						Math.ceil(sb.getBoundingClientRect().right - bx) + 8);
				return L;
			};
			const opt = used || currOptions();
			const ww = worstWidths(opt, base, fbase, tbase);
			// 1.2.8w (Litty msg:200: "both headings are very small when
			// all rings are showing"): the day-table fence sits at the
			// table's year-worst TEXT edge where the right-aligned text
			// leaves MORE room than its 65% column line, never less —
			// the headings grow into the table's empty left margin and
			// can no longer reach its visible text
			const Rc = dataOn ? Math.round(Math.max(W * 0.65,
				Id('dataTr').getBoundingClientRect().right - bx - ww.tw))
				: W; // day-table edge
			// place one line (1.2.8u): ONE size per state — fitted to
			// the year's worst-case line so skipping days never
			// resizes (1.2.8t's rule); frame-centred whenever the
			// centred band can carry it at a readable size (his
			// msg:194), else corridor-centred; the box HUGS the text
			// so centred nowrap overflow (which spills RIGHT-ONLY,
			// LTR) can never reach the day table (his msg:193)
			const place = (el, top, bot, wantPx, minPx, sworst, sbase,
					centreX, mirror) => {
				if (!el.textContent || el.style.display === 'none' ||
					!wantPx || !W) return;
				const L = fence(top, bot);
				const lo = L + pad, hi = Rc - pad;
				const area = Math.max(40, hi - lo);
				sworst = sworst || 1;
				sbase = sbase || wantPx;
				const bar = Math.min(10, wantPx);
				// 1.2.8w (Litty msg:200 — the sub riding off centre under
				// the centred heading): sizes come from the year's WORST
				// width measured at sbase. The old want-scaled formula
				// measured the sub's worst at the footer base but scaled
				// it as if at its fitted want — it fell under the
				// readable bar and took the corridor shove off frame
				// centre. For the heading (sbase = want = base) the
				// arithmetic is unchanged.
				const fit = band => Math.floor(band * sbase / sworst);
				const pxA = Math.min(wantPx, Math.max(minPx,
					fit(2 * Math.min(centreX - lo, hi - centreX))));
				let px, left;
				if (pxA >= bar) {
					// exact frame centre (base at most)
					px = pxA;
					left = centreX - textW(el, px) / 2;
				} else if (mirror) {
					// 1.2.8q "mirrored into the heading area" made whole
					// (msg:200): the pair never splits — the sub keeps
					// the heading's centre through the shrink branch too
					px = Math.min(wantPx, Math.max(minPx, fit(area)));
					left = centreX - textW(el, px) / 2;
				} else {
					// frame centring would need unreadable text — keep
					// the size honest and centre in the corridor
					px = Math.min(wantPx, Math.max(minPx, fit(area)));
					left = lo + (area - textW(el, px)) / 2;
				}
				const tw = Math.ceil(textW(el, px));
				el.style.fontSize = px + 'px';
				el.style.marginLeft = Math.round(Math.min(Math.max(
					left, lo), Math.max(lo, hi - tw))) + 'px';
				el.style.width = tw + 'px';
				el.style.textAlign = 'center';
			};
			place(h, h.offsetTop, h.offsetTop + bh, base, 6, ww.hw,
				base, W / 2);
			// Greg sub heading (1.2.8q, Prajna 23-Nov): smaller and
			// directly under the UCÇ heading — the old 1/1.5
			// proportion (fitted UCÇ ÷ 1.5), shrink-never-wrap, MIRRORED
			// onto the heading's placed centre (1.2.8w, his msg:200)
			if (fShown) {
				const hpx = parseFloat(h.style.fontSize) || base;
				// 1.2.8v (Litty msg:198): never larger than the
				// heading — the 8px floor must not beat a tiny fit
				const want = Math.min(hpx,
					Math.max(8, Math.floor(hpx / 1.5)));
				const fTop = h.offsetTop + bh + 2;
				// 1.2.8w: the fence test sees the sub's WANT-height band
				// — its base-height line box grazed the skip row by a
				// few px and the fence helped shove it off centre (the
				// fitted text never reaches the buttons)
				place(f, fTop, fTop + Math.ceil(bf * want / fbase),
					want, 6, ww.fw, fbase,
					parseFloat(h.style.marginLeft) +
						parseFloat(h.style.width) / 2,
					true);
			}
			// heading AREA (his point 1): bands hug what's actually
			// there — the band includes the Greg line and the graphic
			// takes the rest; 1.2.8t: heights read at BASE so the
			// area holds its maximum instead of hugging each day's
			// fitted text
			box.style.setProperty('--headband',
				Math.round(h.offsetTop + bh +
					(fShown ? 2 + bf : 0) + 6) + 'px');
			box.style.setProperty('--footband', '8px');
			return;
		}
		if (!h.textContent) return;
		h.style.fontSize = '';		// stylesheet base (2.4rem)
		// 1.2.8m: also clear the non-lite area styles (the menu-button
		// zone from 1.2.8l) — an inline width poisons the offsetWidth
		// measure (it reads the box, not the string), so the lite fit
		// grew the font until the line walked out of the frame
		// (Litty's lite report, both viewports)
		h.style.marginLeft = '';
		h.style.width = '';
		h.style.whiteSpace = '';
		// 1.2.8o: clear the non-lite alignment too — an inline
		// 'left' from the justify escape would beat lite's CSS
		// centring (inline style wins)
		h.style.textAlign = '';
		// 1.2.8o: also clear the non-lite footer band position —
		// lite's footer is static, an inline bottom would stick
		f.style.bottom = '';
		// 1.2.8t: clear the non-lite nowrap too — lite's CSS decides
		f.style.whiteSpace = '';
		// 1.2.8v (Litty msg:198): clear the REST of the non-lite footer
		// styles too — the 1.2.8m heading-clear's missed sibling. A
		// stale width/marginLeft/textAlign (armed by any non-lite fit
		// in the same document, the pre-save first draw included)
		// shoved the sub heading half outside the frame
		f.style.marginLeft = '';
		f.style.width = '';
		f.style.textAlign = '';
		const base = parseFloat(getComputedStyle(h).fontSize);
		const avail = box.clientWidth - 16;	// edge padding (his point 9)
		if (!avail || !base) return;
		let px = Math.max(10, Math.round(base * avail / Math.max(1, h.offsetWidth)));
		h.style.fontSize = px + 'px';
		// Greg sub sizes itself now (his point 6 — no 1.5 link) — but
		// never larger than the fitted UCÇ heading (1.2.8v, Litty
		// msg:198: "the smeg subheading can't be larger than the UCÇ
		// heading")
		f.style.fontSize = '';
		const fbase = parseFloat(getComputedStyle(f).fontSize);
		if (!fbase) return;
		const fw = textW(f, fbase);
		let fpx = fbase;
		if (fw > avail)
			fpx = Math.max(8, Math.floor(fbase * avail / fw));
		f.style.fontSize = Math.min(fpx, px) + 'px';
	};

	// Çync Lite (Tweak, 19-Nov): snapshot every Show switch, cut to
	// centred headings only, restore the exact prior state on exit
	// (his ruling: "back to how they left the settings before lite")
	let litePre = null;
	this.liteToggle = evt => {
		const keep = new Set(['ctl_lite', 'ctl_trigram', 'ctl_dateHead',
			'ctl_headingDays', 'ctl_gregFooter', 'ctl_gregDay',
			'ctl_uccYear', 'ctl_gregYear']);
		if (Id('ctl_lite').checked) {
			litePre = {};
			document.querySelectorAll('#setShow input[type="checkbox"]')
				.forEach(cb => {
					if (cb.id === 'ctl_lite') return;
					litePre[cb.id] = cb.checked;
				});
			// Lite's Show selections persist SEPARATELY (1.2.8q,
			// Prajna: "persist Lite config and non-lite config show
			// selections") — first-ever entry keeps the headings-only
			// default; every later entry restores what he chose in Lite
			let liteSaved = null;
			try {
				liteSaved = localStorage.calclockLite ?
					JSON.parse(localStorage.calclockLite) : null;
			} catch (e) { liteSaved = null; }
			if (liteSaved) {
				for (const [id, v] of Object.entries(liteSaved)) {
					const el = Id(id);
					if (el) el.checked = v;
				}
			} else {
				for (const id of Object.keys(litePre)) {
					if (!keep.has(id)) {
						const el = Id(id);
						if (el) el.checked = false;
					}
				}
			}
			Id('ctl_dateHead').checked = true; // the headings are the point
			Id('clockbox').classList.add('lite');
			fitLiteHeadings();
		} else {
			// capture Lite's Show selections BEFORE the pre-lite
			// snapshot restores (1.2.8q) — this is what the next
			// entry applies
			const snap = {};
			document.querySelectorAll('#setShow input[type="checkbox"]')
				.forEach(cb => {
					if (cb.id !== 'ctl_lite') snap[cb.id] = cb.checked;
				});
			localStorage.calclockLite = JSON.stringify(snap);
			if (litePre) {
				for (const [id, v] of Object.entries(litePre)) {
					const el = Id(id);
					if (el) el.checked = v;
				}
				litePre = null;
			}
			Id('clockbox').classList.remove('lite');
			fitLiteHeadings();
		}
	}

	// cancel button clicked, close the settings dialog
	this.closeUCC = evt => {
		Id('setUccDate').style.display = 'none';
		Id('uccCancel').removeEventListener('click', closeUCC);
		Id('uccSet').removeEventListener('click', setUCCDate);
	}

	// cancel button clicked, close the settings dialog
	this.closeGreg = evt => {
		Id('setGregDate').style.display = 'none';
		Id('gregCancel').removeEventListener('click', closeGreg);
		Id('gregSet').removeEventListener('click', setGregDate);
	}

	// set button clicked, save the settings, close the dialog and redraw
	this.setUCCDate = evt => {
		currentDate = new UCCDate(Id('uccYear').value,
			Id('uccTriad').value, Id('uccDay').value);
		Id('setUccDate').style.display = 'none';
		Id('uccCancel').removeEventListener('click', closeUCC);
		Id('uccSet').removeEventListener('click', setUCCDate);
		redraw();
	}

	// set button clicked, save the settings, close the dialog and redraw
	this.setGregDate = evt => {
		// have to check the year is a reasonable value
		if (/^-?[0-9]{1,6}$/.test(Id('gregYear').value)) {
			currentDate = new UCCDate(Date.UTC(Id('gregYear').value,
				Id('gregMonth').value, Id('gregDay').value));
		} else alert("Year must be less than 7 digits and may be preceeded with" +
			" '-' for BCE dates.");
		Id('setGregDate').style.display = 'none';
		Id('gregCancel').removeEventListener('click', closeGreg);
		Id('gregSet').removeEventListener('click', setGregDate);
		redraw();
	}

	// set the date to today and redraw
	this.setToday = evt => {
		if (currOptions().animate) return; // ignore if animating
		currentDate = new UCCDate();
		redraw();
	}

	// set the date to yuga or age
	this.doJump = evt => {
		let options = currOptions(), nextDate;
		if (options.animate) return; // ignore if animating
		switch (Number(options.jump)) {
			case 0: nextDate = new UCCDate(0, 0, 1); break;
			case 1: nextDate = new UCCDate(4800, 0, 1); break;
			case 2: nextDate = new UCCDate(8400, 0, 1); break;
			case 3: nextDate = new UCCDate(10800, 0, 1); break;
			case 4: nextDate = new UCCDate(12000, 0, 1); break;
			case 5: nextDate = new UCCDate(13200, 0, 1); break;
			case 6: nextDate = new UCCDate(15600, 0, 1); break;
			case 7: nextDate = new UCCDate(19200, 0, 1); break;
			case 8: nextDate = new UCCDate(0, 0, 1); break;
			case 9: nextDate = new UCCDate(1833, 0, 1); break;
			case 10: nextDate = new UCCDate(3733, 0, 1); break;
			case 11: nextDate = new UCCDate(5699, 0, 1); break;
			case 12: nextDate = new UCCDate(7732, 0, 1); break;
			case 13: nextDate = new UCCDate(9832, 0, 1); break;
			case 14: nextDate = new UCCDate(12000, 0, 1); break;
			case 15: nextDate = new UCCDate(14168, 0, 1); break;
			case 16: nextDate = new UCCDate(16268, 0, 1); break;
			case 17: nextDate = new UCCDate(18301, 0, 1); break;
			case 18: nextDate = new UCCDate(20267, 0, 1); break;
			case 19: nextDate = new UCCDate(22167, 0, 1); break;
			// festival jumps (1.2.5): land on the festival's FIRST day of
			// the shown year — table-driven anchors, no doy arithmetic
			case 20: case 21: case 22: case 23:
			case 24: case 25: case 26: case 27: {
				const f = UCCDate.FESTIVALS[Number(options.jump) - 20];
				nextDate = new UCCDate(currentDate.year, f.startTriad, f.startDay);
				break;
			}
		}
		// leap correction anchors the yuga/age year-boundary targets only —
		// festival first days are mid-cycle dates (1.2.5)
		if (options.jump >= 20) redraw(nextDate);
		else redraw(nextDate.leapYear ? new UCCDate(nextDate.year, 0, 0) : nextDate);
	}

	// go back one step (day, deek, triad, ...) and redraw
	this.goBack = evt => {
		if (currOptions().animate) return; // ignore if animating
		redraw(nextStep(true));
	}

	// go forward one step (day, deek, triad, ...) and redraw
	this.goFwd = evt => {
		if (currOptions().animate) return; // ignore if animating
		redraw(nextStep());
	}

	// generally quicker than Math.floor()
	const floor = num => ~~num;

	// Main Drawing Function ----------------------------------------------------
	const drawCalendar = (today = currentDate) => {

		// Helper Functions ------------------------------------------------------

		// return degrees for a given number of radians (anti-clockwise)
		const rad2deg = rads => -(rads  * 180 / Math.PI);

		// return radians for a given number of degrees (anti-clockwise)
		const deg2rad = deg => -(deg  * Math.PI / 180.0);

		// return radian angle for a given year
		const yr2rad = year => deg2rad(DEG_PER_YR * year);

		// return an orbital position, in radians, for a given year,
		// orbital period and elliptical eccentricity
		// Thanks to:
		// http://nbodyphysics.com/blog/2016/05/29/planetary-orbits-in-javascript/
		// Here be the rocket science. You have been warned!
		const orbit = (year, period, eccentricity) => {
			 // M is the position of a body moving in a uniform circle
			 // at a constant rate
			let M = 2.0 * Math.PI * year/period,
			    u = M,
			    new_u = 0,
			    n = 0,
			    limit = 10;
			// calculate the difference between a circular and elliptical orbit
			// for this point in the orbit
			while (n++<limit) {
				new_u = u + (M - (u - eccentricity * Math.sin(u))) /
					(1 - eccentricity * Math.cos(u));
				// bail out if required precision is reached
				if (Math.abs(new_u - u) < 1E-6)
					break;
				u = new_u;
			}
			return -u;
		}

		// return a precession-adjusted lunar orbital position
		const lunaPos = () => {
			const periods = {
				synodic: 29.530588853,
				sidereal: 27.321662,
				tropical: 27.321582,
				anomilistic: 27.554550,
				draconic: 27.212221
			};
			// get the difference in days between this date and the full moon
			// eclipse date of 11 Aug 1999
			const fullMoon = new UCCDate(Date.UTC(1999, 7, 11));
			const days = Math.abs(today.days - fullMoon.days);
			// get orbit adjusted to line up with full moon position on 11 Aug 1999
			return orbit(days, periods.sidereal, 0.0549) + deg2rad(140);
		}

		// return a precession-adjusted great year orbital position
		const yearPos = year => orbit(year, 24000, 0.08);

		// return radian angle for a given year accounting for vrp if set
		const yr2radP = year => (options.vrp ? yearPos(year) : yr2rad(year));

		// convert a day number into radians
		const day2rad = day => deg2rad(today.doy - today.intercals);

		// set and save a heading (direction)
		const setHeading = year => {
			heading = (options.vrp ? yearPos(year) : yr2rad(year));
			ctx.rotate(heading);
		}

		// keep track of how many saves we've done (context AND heading)
		const save = () => {
			ctx.save();
			headingStack.push(heading);
			saveCount++;
		}

		// keep track of how many restores we've done (context AND heading)
		const restore = () => {
			ctx.restore();
			heading = headingStack.pop();
			saveCount--;
		}

		// General Drawing Functions ---------------------------------------------

		// set any unspecified styles to defaults
		// and configure canvas context styles
		const setStyles = settings => {
			const getFont = settings => `${settings.fontSize}pt ${settings.fontFamily}`;
			settings.lineHeight = settings.lineHeight || defaults.lineHeight;
			settings.fill = settings.fill || defaults.fill;
			settings.stroke = settings.stroke || defaults.stroke;
			settings.fontFamily = settings.fontFamily || defaults.fontFamily;
			settings.fontSize = settings.fontSize || defaults.fontSize;
			ctx.shadowOffsetX = settings.shadowOffsetX || defaults.shadowOffsetX;
			ctx.shadowOffsetY = settings.shadowOffsetY || defaults.shadowOffsetY;
			ctx.shadowBlur = settings.shadowBlur || defaults.shadowBlur;
			ctx.shadowColor = settings.shadowColor || defaults.shadowColor;
			ctx.font = getFont(settings);
			ctx.fillStyle = settings.fillStyle || defaults.fillStyle;
			ctx.strokeStyle = settings.strokeStyle || defaults.strokeStyle;
			ctx.lineWidth = settings.lineWidth || defaults.lineWidth;
			ctx.setLineDash(settings.lineDash || defaults.lineDash);
			ctx.textAlign = settings.textAlign || defaults.textAlign;
		}

		// create gradient from a settings data structure
		const grads = settings => {
			// scale the gradient radii
			let g = settings.grad.slice();
			let gradient = ctx.createRadialGradient(g[0], g[1], g[2], g[3], g[4], g[5]);
			for (let n=0; n<settings.stops.length; n++)
				gradient.addColorStop(settings.stops[n][0], settings.stops[n][1]);
			return gradient;
		}

		// fill or stroke text horizontally at a given radius
		const drawText = (str, settings) => {
			save();
			ctx.translate(settings.radius, 0);
			// rotate to write text oriented horizontally when rotated back to 0
			ctx.rotate(deg2rad(180) - heading);
			setStyles(settings);
			if (settings.fill) ctx.fillText(str, 0, 0);
			if (settings.stroke) ctx.strokeText(str, 0, 0);
			restore();
		}

		// draw a line on the clock-face at a specified rotation
		const marker = (year, settings) => {
			save();
			setStyles(settings);
			setHeading(year);
			ctx.beginPath();
			ctx.moveTo(settings.radius - settings.length, 0);
			ctx.lineTo(settings.radius, 0);
			ctx.stroke();
			restore();
		}

		// draw a disc on the canvas
		const doDisc = settings => {
			save();
			setStyles(settings);
			ctx.fillStyle = grads(settings.grads);
			ctx.beginPath();
			ctx.arc(0, 0, settings.radius, 0, CIRC, true);
			if (settings.fill) ctx.fill();
			if (settings.stroke) ctx.stroke();
			restore();
		}

		// draw Text along an arc -- Banglashi
		function drawTextAlongArc(str, radius, angle) {
			var len = str.length,
			  s;
			save();
			
			let centerAngle = len/2 * .032;
			let rotationAngle = ((2 * Math.PI) / 12);
			ctx.rotate(rotationAngle * angle - centerAngle);
			for (var n = 0; n < len; n++) {
                s = str[n];
                ctx.rotate(.032);
                save();
                ctx.translate(0, -1 * radius);
                ctx.strokeStyle = '#001138';
                ctx.lineWidth = 4;
                ctx.strokeText(s, 0, 0);
                ctx.fillText(s, 0, 0);
                restore();
			}
			restore();
		}

		// Specific Drawing Functions --------------------------------------------

		const doGreatYear = settings => {
			// draw the ascending and descending arc for the current yuga
			const arc = (radius, settings) => {
				save();
				// draw descending arc
				ctx.beginPath();
				ctx.arc(0, 0, radius, yr2radP(settings.descending.start),
					yr2radP(settings.descending.start + settings.length), true);
				ctx.arc(0, 0, 0, yr2radP(settings.descending.start),
					yr2radP(settings.descending.start + settings.length), true);
				ctx.fillStyle = grads(settings);
				ctx.fill();
				// draw ascending arc
				ctx.beginPath();
				ctx.arc(0, 0, radius, yr2radP(settings.ascending.start),
					yr2radP(settings.ascending.start + settings.length), true);
				ctx.arc(0, 0, 0, yr2radP(settings.ascending.start),
					yr2radP(settings.ascending.start + settings.length), true);
				ctx.fill();
				restore();
			}
			// draw the year number for the current year
			const yearCaption = (year, settings) => {
				save();
				setStyles(settings);
				// move year captions off the horizontal line
				if (year==0) setHeading(year + 120);
				else if (year==24000) setHeading(year - 80);
				else if (year==12000) setHeading(year + 80);
				else setHeading(year);
				drawText(year, settings)
				restore();
			}
			save();
			// draw the golden age arc
			arc(settings.radius, settings.golden);
			// silver age
			arc(settings.radius, settings.silver);
			// bronze age
			arc(settings.radius, settings.bronze);
			// iron age arc
			arc(settings.radius, settings.iron);
			// year 0 marker
			marker(0, settings.marker);
			// year 12,000 marker
			marker(12000, settings.marker);
			// write year numbers
			yearCaption(24000, settings.caption);
			yearCaption(settings.golden.descending.start, settings.caption);
			yearCaption(settings.golden.ascending.start, settings.caption);
			yearCaption(settings.silver.descending.start, settings.caption);
			yearCaption(settings.silver.ascending.start, settings.caption);
			yearCaption(settings.bronze.descending.start, settings.caption);
			yearCaption(settings.bronze.ascending.start, settings.caption);
			yearCaption(settings.iron.descending.start, settings.caption);
			yearCaption(settings.iron.ascending.start, settings.caption);
			// restore original rotation */
			restore();
		}

		// draw the sandhi rays
		const doSandhis = settings => {
			save();
			for (let n=0; n<settings.years.length; n++)
				marker(settings.years[n], settings);
			restore();
		}

		// draw the constellations background image
		const doConstellations = settings => {
			const constMarkers = settings => {
				save();
				for (let n=0; n<settings.years.length; n++)
					marker(settings.years[n], settings);
				restore();
			}
			save();
			let r = settings.radius;
			// clip around the zodiac constellation background
			ctx.beginPath();
			ctx.arc(0, 0, r, 0, CIRC, true);
			ctx.clip();
			
			// rotate so 1 Aries points at today
			setHeading(today.year);
			
			// draw the background
			ctx.drawImage(zodiac, -r, -r, 2 * r, 2 * r);
			if (options.constMarkers) constMarkers(settings);
			restore();
		}

		// draw the constellations titles -- Banglashi
		const doConstellationTitles = settings => {
			save();
			ctx.font = '18pt Calibri';
			ctx.textAlign = 'center';
			ctx.fillStyle = 'pink';
			ctx.strokeStyle = 'pink';
			let angleShift = yr2rad(today.year);
			ctx.rotate(angleShift-deg2rad(-76));
			for (let n=0; n<12; n++) {
				let angle = n+1;
				let triad = currentDate.TRIADS[n];
				drawTextAlongArc(triad, settings.radius, angle*-1);
			}
			restore();
		}

		// draw the Great Year so Far ring
		const doGYSFRing = settings => {
			save();
			setHeading(12000);
			setStyles(settings);
			ctx.beginPath();
			ctx.arc(0, 0, settings.radius, 0, yr2radP(today.year), true);
			ctx.arc(0, 0, settings.radius - settings.length,
				yr2radP(today.year), 0, false);
			ctx.fillStyle = grads(settings.grads);
			ctx.fill();
			restore();
		}
		// draw the Year so Far ring
		const doYSFRing = settings => {
			save();
			setStyles(settings);
			ctx.beginPath();
			ctx.arc(0, 0, settings.radius, 0, day2rad(today.doy - today.intercals), true);
			ctx.arc(0, 0, settings.radius - settings.length,
				deg2rad(today.doy - today.intercals), 0, false);
			ctx.fillStyle = grads(settings.grads);
			ctx.fill();
			restore();
		}
		// draw the year marker outside
		const yearMkrOutside = settings => {
			save();
			// rotate year
			setHeading(12000)
			setHeading(today.year);
			ctx.beginPath();
			// draw marker
			setStyles(settings);
			ctx.arc(0, 0, settings.radius, deg2rad(5), deg2rad(-5));
			ctx.arc(0, 0, settings.radius - settings.length, deg2rad(5), deg2rad(-5));
			ctx.fillStyle = grads(settings);
			ctx.fill();
			restore();
		}
		// draw the year marker inside Sid ring or Trop ring
		const yearMkrInside = settings => {
			save();
			// rotate year
			setHeading(12000)
			setHeading(today.year);
			ctx.beginPath();
			// draw marker
			setStyles(settings);
			ctx.moveTo(settings.radius, 0);
			ctx.lineTo(settings.radius - settings.length, settings.length / 2);
			ctx.lineTo(settings.radius - settings.length, 0 - settings.length / 2);
			ctx.fillStyle = grads(settings);
			ctx.fill();
			restore();
		}
		// draw alternative day marker
		const dayMkr = settings => {
			save();
			// rotate the clock to where the day is
			let rotation = day2rad(today.doy - today.intercals);
			ctx.rotate(rotation);
			ctx.beginPath();
			// draw marker
			setStyles(settings);
			ctx.moveTo(settings.radius, 0);
			ctx.lineTo(settings.radius - settings.length, settings.length / 2);
			ctx.lineTo(settings.radius - settings.length, 0 - settings.length / 2);
			ctx.fillStyle = grads(settings);
			ctx.fill();
			restore();
		}
		// draw the day number
		const dayNumber = settings => {
			save();
			let rotation = day2rad(today.doy - today.intercals);
			ctx.rotate(rotation);
			// write the year number
			ctx.translate(settings.radius, 0);
			// rotate to write text oriented horizontally when rotated back to 0
			ctx.rotate(-rotation);
			setStyles(settings);
			if (settings.fill) ctx.fillText(today.doy, 0, 0);
			if (settings.stroke) ctx.strokeText(today.doy, 0, 0);
			restore();
		}
		// draw the year number
		const yearNumber = settings => {
			save();
			// rotate year
			setHeading(12000)
			setHeading(today.year);
			// write the year number
			drawText(today.year, settings);
			restore();
		}
		// draw the earth image in the centre of the canvas
		const doEarth = settings => {
			let r = settings.radius;
			ctx.drawImage(earth, -r, -r, 2 * r, 2 * r);
		}
		// draw the shadow oposite the sun position
		const earthShadow = settings => {
			save();
			ctx.fillStyle = grads(settings.grads)
			ctx.rotate(day2rad(today.day - today.intercals));
			ctx.beginPath();
			ctx.arc(0, 0, settings.radius, deg2rad(-90), deg2rad(90));
			ctx.arc(0, -settings.radius, 2, deg2rad(-90), deg2rad(90));
			ctx.fill();
			restore();
		}
		// draw the sun (day disc)
		const dayDisc = settings => {
			// draw the cogwheel surrounding the sun (day disc)
			const cog = settings => {
				save(); // before rotating again
				let rot = today.doy - today.intercals;
				// synchronize the cog with the clock-face
				ctx.rotate(deg2rad(rot * 4));
				ctx.beginPath();
				setStyles(settings.cog);
				ctx.fillStyle = grads(settings.grads);
				// draw the cog teeth
				for (let n=1; n<37; n++) {
					let deg = n * 10;
					if (n % 2)
						ctx.arc(0, 0, settings.size, deg2rad(deg), deg2rad(deg + 7), true);
					else
						ctx.arc(0, 0, settings.size - 5, deg2rad(deg), deg2rad(deg + 7), true);
				}
				ctx.stroke();
				ctx.fill();
				// ring inside cog teeth
				ctx.beginPath();
				ctx.strokeStyle = settings.ring.strokeStyle;
				ctx.arc(0, 0, settings.size - 10, 0, CIRC, true);
				ctx.stroke();
				restore();
			}
			save();
			// rotate the clock to where the day is
			let rotation = day2rad(today.doy - today.intercals);
			ctx.rotate(rotation);
			// move into position
			ctx.translate(settings.radius, 0);
			setStyles(settings.disc);
			// draw the cog
			cog(settings);
			// rotate before drawing text
			ctx.rotate(0 - rotation);
			setStyles(settings.text);
			let str = today.day,
				lh = settings.text.lineHeight,
				top = -lh + 10;
			ctx.fillText(str, 0, top - lh);
			// draw deekday symbol or not
			if (today.intercal || !options.deekSymb) {
				str = (today.intercal) ? today.intercal : today.deekDay;
				ctx.fillText(str, 0, top + (lh / 2));
			} else {
				str = today.deekSymbol;
				ctx.fillText(str, 0, top);
				str = today.deekDay;
				ctx.fillText(str, 0, top + lh);
			}
			// draw the day of the year number
			str = today.doy;
			ctx.fillText(str, 0, top + (2 * lh));
			restore();
		}
		// spotlight the current deek or triad
		const spotLight = settings => {
			save();
			setStyles(settings);
			ctx.fillStyle = grads(settings.grads);
			ctx.beginPath();
			ctx.arc(0, 0, settings.radius, 0, CIRC, true);
			ctx.fill();
			restore();
		}
		// draw the triad symbols
		const doTriadSymbols = settings => {
			save();
			// rotate back a little to center the numbers
			ctx.rotate(deg2rad(15));
			for (let n=1; n<13; n++) {
				// move out to text position
				ctx.translate(settings.radius, 0);
				// style the text
				setStyles(settings.normal);
				// spotlight the current triad symbol
				if (today.triad == n && today.day != 0) {
					spotLight(settings.spotLight);
					setStyles(settings.special);
				}
				// rotate to draw text in correct orientation
				ctx.rotate(deg2rad((n * -30) + 15));
				ctx.fillText(today.TSYMBOLS[n -1], 0, 2);
				ctx.strokeText(today.TSYMBOLS[n -1], 0, 2);
				// then move back before rotating the clock
				ctx.rotate(deg2rad((n * 30) - 15));
				ctx.translate(-settings.radius, 0);
				ctx.rotate(deg2rad(30));
			}
			restore();
		}
		// draw the deek numbers
		const doDeekNumbers = settings => {
			save();
			// rotate back a little to center the numbers
			ctx.rotate(deg2rad(5));
			for (let n=1; n<37; n++) {
				// move out to text position
				ctx.translate(settings.radius, 0);
				// style the text
				setStyles(settings.normal);
				// fixed-sign mid-decans (5, 14, 23, 32): yellow (item 12)
				if ([5, 14, 23, 32].includes(n)) setStyles(settings.fixedMid);
				// spotlight the current deek
				if (today.deekNumber == n && today.day != 0) {
					spotLight(settings.spotLight);
					setStyles(settings.special);
				}
				// rotate before drawing text
				ctx.rotate(deg2rad((n * -10) + 5));
				ctx.fillText(n, 0, 2);
				if (today.deekNumber == n) ctx.strokeText(n, 0, 2);
				// then move back before rotating the clock
				ctx.rotate(deg2rad((n * 10) - 5));
				ctx.translate(-settings.radius, 0);
				ctx.rotate(deg2rad(10));
			}
			restore();
		}
		// draw the triad numbers
		const doTriadNumbers = settings => {
			save();
			// rotate back a little to center the numbers
			ctx.rotate(deg2rad(15));
			for (let n=1; n<13; n++) {
				// move out to where the number will be
				ctx.translate(settings.radius, 0);
				// style the text
				setStyles(settings.normal);
				// spotlight the current triad number
				if (today.triad == n && today.day != 0) {
					spotLight(settings.spotLight);
					setStyles(settings.special);
				}
				// rotate before drawing text
				ctx.rotate(deg2rad((n * -30) + 15));
				ctx.fillText(n, 0, 2);
				if (today.triad == n && today.day != 0) ctx.strokeText(n, 0, 2);
				// then move back before rotating the clock
				ctx.rotate(deg2rad((n * 30) - 15));
				ctx.translate(-settings.radius, 0);
				ctx.rotate(deg2rad(30));
			}
			restore();
		}
		// draw the triad rays
		const doTriadRays = settings => {
			const line = settings => {
				ctx.beginPath();
				setStyles(settings);
				ctx.moveTo(settings.radius - settings.length, 0);
				ctx.lineTo(settings.radius, 0);
				ctx.stroke();
			}
			save();
			for (let n=0; n<12; n++) {
				line(settings);
				ctx.rotate(deg2rad(30));
			}
			restore();
		}
		// draw the cardinal rays
		const doCardRays = settings => {
			const line = () => {
				save();
				setStyles(settings.line1);
				ctx.beginPath();
				ctx.moveTo(settings.radius - settings.length, 0);
				ctx.lineTo(settings.radius, 0);
				ctx.stroke();
				setStyles(settings.line2);
				ctx.beginPath();
				ctx.moveTo(settings.radius - settings.length, 0);
				ctx.lineTo(settings.radius, 0);
				ctx.stroke();
				restore();
			}
			save();
			for (let n=0; n<4; n++) {
				setStyles(settings.style);
				line();
				// move out to do the disc and text
				ctx.translate(settings.normal.pos, 0);
				if (today.doy == Number(settings.strs[n]))
					doDisc(settings.special);
				else
					doDisc(settings.normal);
				// rotate to draw text
				ctx.rotate(deg2rad(n * -90));
				ctx.fillText(settings.strs[n], 0, 0);
				ctx.rotate(deg2rad(n * 90));
				ctx.translate(-settings.normal.pos, 0);
				ctx.rotate(deg2rad(90));
			}
			restore();
		}
		// draw the deek rays
		const doDeekRays = settings => {
			const line = () => {
				ctx.beginPath();
				ctx.moveTo(settings.radius - settings.length, 0);
				ctx.lineTo(settings.radius, 0);
				ctx.stroke();
			}
			save();
			for (let n=0; n<36; n++) {
				line();
				ctx.rotate(deg2rad(10));
			}
			restore();
		}
		// draw the number in the centre (day 1 or 0)
		const doSunText = settings => {
			save();
			setStyles(settings);
			let str = (today.doy) ? '1' : '0';
			if (settings.fill) ctx.fillText(str, 0, 5);
			if (settings.stroke) ctx.strokeText(str, 0, 5);
			restore();
		}
		// draw the festival darts
		const doDarts = settings => {
			const dart = special => {
				save();
				setStyles(settings.normal);
				ctx.beginPath();
				ctx.moveTo(settings.radius, -settings.width);
				ctx.lineTo(settings.radius, settings.width);
				ctx.lineTo(settings.radius + settings.length, 0);
				ctx.lineTo(settings.radius, -settings.width);
				// filled dart if today is a festival
				if (special) {
					setStyles(settings.special);
					ctx.fill();
				}
				ctx.stroke();
				restore();
			}
			save();
			// draw the darts
			for (let n=1; n<9; n++) {
				dart(today.doy == 0 || n == today.festivalNumber);
				ctx.rotate(deg2rad(45));
			}
			restore();
		}
		// draw the moon
		const doMoon = settings => {
			const moonShadow = settings => {
				save();
				ctx.fillStyle = grads(settings.grads)
				ctx.rotate((day2rad(today.day) - lunaPos()));
				ctx.beginPath();
				ctx.arc(0, 0, settings.radius, deg2rad(-90), deg2rad(90));
				ctx.arc(0, -settings.radius, 2, deg2rad(-90), deg2rad(90));
				ctx.fill();
				restore();
			}
			save();
			setStyles(settings);
			ctx.fillStyle = grads(settings.grads);
			ctx.rotate(lunaPos());
			ctx.translate(settings.radius, 0);
			ctx.beginPath();
			ctx.arc(0, 0, settings.size, 0, CIRC, true);
			if (settings.fill) ctx.fill();
			if (settings.stroke) ctx.stroke();
			moonShadow(settings.shadow);
			restore();
		}
		// Draw the whole calendar -----------------------------------------------

		// update the options and checkbox titles — but only after init:
		// a pre-init draw would clobber the saved options with the HTML
		// defaults (his 1.2.3 refresh bug: settings wouldn't stick)
		if (inited) options=currOptions();

		// set the day name order and language for deekday/triad names
		today.helio = options.helio;
		today.names = options.language;
		currentDate = today;  // so we can animate from this date

		// tidy up any unrestored saves to reset to original canvas state
		// (restore() pops `heading` too, so the stack stays in step)
		while (saveCount) restore();

		// adjust canvas size if no Great Year or Sidereal rings — the
		// crop makes the drawn face FILL the fixed display box (Tweak,
		// 19-Nov: wanted; the box itself is what must not impinge on the
		// headings — that band lives in #clockCanvas's CSS calc)
		if (!options.sidRing) {
			Id('clockCanvas').width = 520;
			Id('clockCanvas').height = 520;
		} else if (!options.gyRing) {
			Id('clockCanvas').width = 870;
			Id('clockCanvas').height = 870;
		} else {
			Id('clockCanvas').width = 1100;
			Id('clockCanvas').height = 1100;
		}
		
		// save the context
		save();

		// get canvas size and center
		let canvas = {
			width: ctx.canvas.width,
			height: ctx.canvas.height,
			cx: ctx.canvas.width / 2,
			cy: ctx.canvas.height / 2
		}
	
		// clear the canvas
		ctx.clearRect(0, 0, canvas.width, canvas.height);

		// call the drawing functions passing them configuration data as a settings object
		// -----------------------------------------------------------------------

		// write today's UCC Date (1.2.6, Tweak: planetary day name with
		// its Day, and centre-dot separators across the whole date)
		if (options.dateHead) {
			Id('dateHeading').innerHTML = headStr(today, options);
			Id('dateHeading').style.display = 'block';
		} else Id('dateHeading').style.display = 'none';

		// step chip mirrors the step select — both views of stepDays;
		// lives in the draw path so the FIRST draw labels it too
		syncStepChip();

		// Gregorian Date Sub Header (1.2.6, Tweak: renamed from footer;
		// one line, centre-dot parts). 1.2.8h (Litty, 20-Nov): the
		// sub-header switch is the MASTER — off removes the whole
		// line, day name included, whatever the day-name toggle says
		// (it used to ride along alone when only day name was on).
		if (options.dateHead && options.gregFooter) {
			Id('dateFooter').innerHTML = footStr(today, options);
			Id('dateFooter').style.display = 'block';
		} else Id('dateFooter').style.display = 'none';

		// show or hide the skip +/- buttons (single rule: follows the
		// option and tucks away while the menu is open)
		menuHandler.skipRefresh();

		// draw the DAY data table
		if (options.dataDay) {
			let weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
			let deekDays = ["Ones", "Twos", "Threes", "Fours", "Fives", "Sixes", 
				"Sevens", "Eights", "Nines", "Tens"];
			Id('dataTr').innerHTML = `Great Year Day No: ${commafy(today.days)}<br>
				Day Name: ${today.intercal ? today.intercal + ' day' :
					`${deekDays[(today.day + 9) % 10]}day/${planetDay(today.deekDay)}`}<br>
				Moon: ${today.moonSymbol} ${today.moon}<br>
				Day of Year No: ${today.doy}<br>
				${weekDays[today.jDate.getDay()]} ${today.jDate.getDate()}
				${MONTHS[today.jDate.getMonth()]} ${today.jDate.getFullYear()}`;
			Id('dataTr').style.display = 'block';
		} else Id('dataTr').style.display = 'none';

		// YEAR data table + Festival line (1.2.6, Tweak): the Festival
		// line is the table's bottom line, but shows on its own whenever
		// we are affirmatively in a festival — independent of the table's
		// Show/Don't Show option
		if (options.dataYear || ((options.festLine !== false) && today.festivalNumber)) {
			// festival day-of counter (his spec, 12-Oct): [N] = which day
			// of this festival — start picked by EPOCH days (year-1 fallback
			// for the Ostara wrap), so intercalary and leap fall out free;
			// node-probed 13527 + leap 13530: every window counts 1..len,
			// Jan doy4 of 13528 = day 8 of the wrap ✓
			const fday = today.festivalNumber ? (() => {
				const e = UCCDate.FESTIVALS[today.festivalNumber - 1];
				let s = new UCCDate(today.year, e.startTriad, e.startDay);
				if (s.days > today.days)
					s = new UCCDate(today.year - 1, e.startTriad, e.startDay);
				return ` [${today.days - s.days + 1}]`;
			})() : '';
			const head = options.dataYear ? `Quarter: ${today.quarter}<br>
				Triad No: ${today.triad}<br>
				Decan No: ${today.deekNumber}<br>
				Leap Year: ${(today.leapYear ? 'yes' : 'no')}<br>` : '';
			const fest = `Festival: ${today.festivalNumber ?
				`<span class='festival'>${today.festivalSymbol} ${today.festival} - ${today.pagan}${fday}</span>` :
				'no festival'}`;
			// festival-line toggle (Ed, 19-Nov, clean screenshots): off =
			// table only, trailing <br> stripped; off + table off = hidden
			Id('dataBr').innerHTML = (options.festLine !== false)
				? head + fest
				: head.replace(/<br>\s*$/, '');
			Id('dataBr').style.display = 'block';
		} else Id('dataBr').style.display = 'none';

		// draw the GREAT YEAR data table
		if (options.dataGY) {
			Id('dataBl').innerHTML = `Great Year No: 187500<br>
				Year No: ${today.year} of 24,000<br>
				${today.zodiac}<br>
				${today.yuga}`;
			Id('dataBl').style.display = 'block';
		} else Id('dataBl').style.display = 'none';

		// One-line fit + heading AREA (1.2.8o): re-fit after every
		// heading rewrite — placed AFTER the data tables so the
		// Greg sub heading's clearance reads their FINAL display
		// state (fitting before them saw the previous draw's);
		// 1.2.8u passes the draw's own options (the worst-case scan
		// must see the format this draw used)
		fitLiteHeadings(options);

		// Write data to About tab
		Id('swVersion').innerHTML = VERSION;
		Id('libVersion').innerHTML = today.version;
		// real install = display-mode standalone — menu-installed PWAs never
		// trip our a2hs flag (his root-cause); the flag still counts for
		// installs made through our own banner
		Id('runMode').innerHTML = hosted &&
			(matchMedia('(display-mode: standalone)').matches || options.installed)
			? 'Mode: PWA, Installed'
			: hosted ? 'Mode: PWA, Not installed' : 'Mode: local';

		// move the origin to the center of the canvas
		ctx.translate(canvas.cx, canvas.cy);
		
		// draw and rotate text from its center
		ctx.textBaseline = 'middle';
		
		// save context + heading, then rotate to year 12000 for the ring
		save();
		setHeading(12000);
		
		// draw the Great Year disc
		if (options.gyRing) doGreatYear({
			radius: 500,
			marker: {
				radius: 500,
				length: 120,
				lineWidth: 2,
				shadowColor: "rgba(256, 100, 100, 1)"
			},
			caption: {
				radius: 440,
				shadowColor: "rgba(256, 100, 100, 0.8)"
			},
			golden: {
				length: 4800,
				descending: {start: 0},
				ascending: {start: 19200},
				grad: [0, 0, 0, 0, 0, 500],
				stops: [[0.75,'rgba(255, 200, 0, 0)'],
					[0.85, 'rgba(255, 200, 0, 1)'], [1, 'rgba(255, 200, 0, 0)']]
			},
			silver: {
				length: 3600,
				descending: {start: 4800},
				ascending: {start: 15600},
				grad: [0, 0, 0, 0, 0, 500],
				stops: [[0.75,'rgba(255, 255, 255, 0)'],
					[0.85, 'rgba(255, 255, 255, 1)'], [1, 'rgba(255, 255, 255, 0)']]
			},
			bronze: {
				length: 2400,
				descending: {start: 8400},
				ascending: {start: 13200},
				grad: [0, 0, 0, 0, 0, 500],
				stops: [[0.75,'rgba(200, 100, 0, 0)'],
					[0.85, 'rgba(200, 100, 0, 1)'], [1, 'rgba(200, 100, 0, 0)']]
			},
			iron: {
				length: 1200,
				descending: {start: 10800},
				ascending: {start: 12000},
				grad: [0, 0, 0, 0, 0, 500],
				stops: [[0.75,'rgba(120, 100, 100, 0)'],
					[0.85, 'rgba(120, 100, 100, 1)'], [1, 'rgba(120, 100, 100, 0)']]
			}
		});

		if (options.gyRing && options.sandhis) doSandhis({
			radius: 500,
			length: 120,
			lineDash: [3, 6],
			shadowColor: "rgba(256, 100, 100, 1)",
			years: [400, 4400, 5100, 8100, 8600, 10600, 10900, 11900, 12100,
				13100, 13400, 15400, 15900, 18900, 19600, 23600]
		});

		// restore the rotation and heading after the ring (item 23):
		// save()/restore() now push+pop `heading` too, so this clean
		// restore retires the old double setHeading(12000) reset —
		// the shape we noted 7 Libra 13527 (Setu & Prajna). ctx comes
		// back to 0 (post-translate) for the constellations and discs.
		restore();

		// draw constellation background
		if (options.sidRing) doConstellations({
			radius: 400,
			length: 30,
			lineWidth: 2,
			fillStyle: 'white',
			strokeStyle: 'white',
			shadowColor: "rgba(256, 100, 100, 1)",
			years: [0, 1833, 3733, 5699, 7732, 9832, 12000, 14168, 16268,
				18301, 20267, 22167]
		});

		doConstellationTitles({
			radius: 370
		});

		// this year-to-Date arc
		if (options.ysf) doYSFRing({
			radius: 250,
			length: 250,
			shadowColor: "rgba(100, 50, 50, 0)",
			grads: {
				grad: [0, 0, 235, 0, 0, 260],
				stops: [[0,'rgba(250, 250, 100, 0)'],
					[0.1, 'rgba(250, 250, 100, 1)'],
					[0.2, 'rgba(250, 250, 100, 0.75)'],
					[0.3, 'rgba(250, 250, 100, 0.25)'],
					[0.4, 'rgba(250, 250, 100, 0.01)'],
					[0.6, 'rgba(250, 250, 100, 0)']]
			 }
		});

		// do the day disc 1st so the calendar overlaps it
		if (options.dayMkr && options.sidRing) dayDisc({
			radius: 288,
			size: 60,
			grads: {
				grad: [0, 0, 0, 0, 0, 60],
				stops: [[0,'orange'],[0.3,'orange'],
					[0.7, 'yellow'], [0.95, '#885138'], [1, '#885138']]
			},
			disc: {
				shadowColor: "rgba(256, 100, 100, 1)",
				fillStyle: 'yellow',
				strokeStyle: 'cyan'
			},
			cog: {
				strokeStyle: 'white'
			},
			ring: {
				strokeStyle: 'gray'
			},
			text: {
				strokeStyle: 'cyan'
			}
		});
		
		// define and draw discs
		// blue disc
		doDisc({
			radius: 235,
			grads: {
				grad: [0, 0, 175, 0, 0, 240],
				stops: [[0,'#98CCFE'],[0.5, '#99fffd'], [1, '#999bff']]
			}
		});

		// red disc
		doDisc({
			radius: 175,
			grads: {
				grad: [0, 0, 142, 0, 0, 180],
				stops: [[0,'#ebb73d'],
					[0.2, '#eb3d71'], [0.5, '#eb603c'], [1, '#ebb73d']]
			}
		});

		// white disc
		doDisc({
			radius: 142,
				grads: {
					grad: [0, 0, 120, 0, 0, 135],
					stops: [[0,'#e0e0e0'],[0.5, '#ffffff'], [1, '#f0f0f0']]
				}
		});

		// green disc
		doDisc({
			radius: 115,
			grads: {
				grad: [0, 0, 78, 0, 0, 112],
				stops: [[0,'#bab45b'],[0.2, '#91ba5b'], [0.9, '#62ba5b'], [1, '#bab45b']]
			}
		});

		// Great Year to-Date arc
		if (options.gysf) doGYSFRing({
			radius: 420,
			length: 400,
			shadowColor: "rgba(100, 50, 50, 0)",
			grads: {
				grad: [0, 0, 395, 0, 0, 420],
				stops: [[0,'rgba(100, 250, 100, 0)'],
					[0.1, 'rgba(100, 250, 100, 1)'],
					[0.2, 'rgba(100, 250, 100, 0.75)'],
					[0.3, 'rgba(100, 250, 100, 0.25)'],
					[0.4, 'rgba(100, 250, 100, 0.01)'],
					[0.6, 'rgba(100, 250, 100, 0)']]
			 }
		});

		// earth
		doEarth({
			radius: 80
		});

		// sun shadow on earth
		earthShadow({
			radius: 70,
			grads: {
				grad: [0, 0, 0, 0, 0, 80],
				stops: [[0,'rgba(50, 50, 50, 0.0)'],
					[0.2, 'rgba(50, 50, 50, 0.8)'], [0.5, 'rgba(50, 50, 50, 0.8)'],
					[1, 'rgba(0, 0, 0, 1)']]
			}
		});

		// draw text inside the earth disc
		doSunText({
			shadowColor: "rgba(0, 0, 200, 0.8)",
			fontSize: 32,
			fillStyle: 'white',
			strokeStyle: 'white'
		});

		// draw darts
		doDarts({
			radius: 34,
			length: 28,
			width: 10,
			normal: {
				lineWidth: 2,
				strokeStyle: 'yellow'
			},
			special: {
				lineWidth: 3,
				fillStyle: 'yellow'
			}
		});

		// draw triad rays
		doTriadRays({
			radius: 235,
			length: 165
		});

		// draw decan rays
		doDeekRays({
			radius: 175,
			length: 33
		});

		// draw cardinal discs and rays
		doCardRays({
			radius: 195,
			length: 123,
			line1: {
				lineWidth: 6,
				fillStyle: 'yellow',
				strokeStyle: 'yellow'
			},
			line2: {
				lineWidth: 2
			},
			normal: {
				radius: 20,
				pos: 215,
				grads: {
					grad: [0, 0, 0, 2, -4, 20],
					stops: [[0,'#98CCFE'],[0.5, '#99fffd'], [1, '#999bff']]
				}
			},
			special: {
				radius: 20,
				lineWidth: 2,
				grads: {
					grad: [0, 0, 0, 2, -4, 20],
					stops: [[0,'#FFFF00'],[0.5, '#eeee00'], [1, '#ffff99']]
				}
			},
			style: {
				shadowOffsetX: 3,
				shadowOffsetY: 3,
				shadowBlur: 4,
				shadowColor: "rgba(0, 0, 200, 1)"
			},
			strs: ['2', '93', '184', '275']
		});

		// draw Triad numbers
		doTriadNumbers({
			radius: 90,
			normal: {
				shadowOffsetX: 3,
				shadowOffsetY: 3,
				shadowBlur: 4,
				shadowColor: "rgba(0, 0, 200, 1)",
				strokeStyle: 'yellow'
			},
			special: {
				shadowOffsetX: 3,
				shadowOffsetY: 3,
				shadowBlur: 4,
				shadowColor: "rgba(255, 255, 0, 1)",
				fontSize: 26,
				fillStyle: 'cyan',
			},
			spotLight: {
				radius: 20,
				shadowColor: 'rgba(255, 255, 0, 0)',
				grads: {
					grad: [0, 0, 0, 0, 0, 20],
					stops: [[0,'rgba(255, 255, 255, 0.8'],
						[0.5, 'rgba(255, 255, 0, 0.5'], [1, 'rgba(255, 255, 0, 0)']]
				}
			}
		});

		// draw Decan numbers
		doDeekNumbers({
			radius: 160,
			normal: {
				shadowOffsetX: 3,
				shadowOffsetY: 3,
				shadowBlur: 4,
				shadowColor: "rgba(0, 0, 200, 1)",
				fillStyle: 'white',
				strokeStyle: 'yellow'
			},
			special: {
				shadowOffsetX: 3,
				shadowOffsetY: 3,
				shadowBlur: 4,
				shadowColor: "rgba(255, 255, 0, 1)",
				fontSize: 18,
				fillStyle: 'cyan'
			},
			fixedMid: {
				shadowOffsetX: 3,
				shadowOffsetY: 3,
				shadowBlur: 4,
				shadowColor: "rgba(255, 255, 0, 1)",
				fillStyle: 'yellow'
			},
			spotLight: {
				radius: 20,
				shadowColor: 'rgba(255, 255, 0, 0)',
				grads: {
					grad: [0, 0, 0, 0, 0, 20],
					stops: [[0,'rgba(255, 255, 255, 0.8'],
						[0.5, 'rgba(255, 255, 0, 0.5'], [1, 'rgba(255, 255, 0, 0)']]
				}
			}
		});

		// draw Triad symbols
		doTriadSymbols({
			radius: 205,
			normal: {
				shadowOffsetX: 3,
				shadowOffsetY: 3,
				shadowBlur: 4,
				shadowColor: "rgba(0, 0, 200, 1)",
				fontSize: 24,
				fillStyle: 'yellow',
				strokeStyle: 'yellow'
			},
			special: {
				shadowOffsetX: 3,
				shadowOffsetY: 3,
				shadowBlur: 8,
				shadowColor: "rgba(255, 255, 0, 1)",
				fontSize: 32,
				fillStyle: 'cyan',
				strokeStyle: '#333'
			},
			spotLight: {
				radius: 20,
				shadowColor: 'rgba(255, 255, 0, 0)',
				grads: {
					grad: [0, 0, 0, 0, 0, 20],
					stops: [[0,'rgba(255, 255, 255, 0.8'],
						[0.5, 'rgba(255, 255, 0, 0.5'], [1, 'rgba(255, 255, 0, 0)']]
				}
			}
		});

		// year marker
		if (options.yearMkr) {
			if (options.gyRing && options.sidRing) yearMkrOutside({
				radius: 500,
				length: 170,
				grad: [0, 0, 50, 0, 0, 500],
				stops: [[0.75,'rgba(100, 250, 100, 0)'],
					[0.85, 'rgba(100, 250, 100, 1)'], [1, 'rgba(100, 250, 100, 0)']]
			});
			else if (options.sidRing) yearMkrInside({
				radius: (options.gysf) ? 400 : 390,
				length: 40,
				grad: [0, 0, 50, 0, 0, 400],
				stops: [[0,'rgba(100, 250, 100, .5)'], [1, 'rgba(100, 250, 100, .5)']]
			});
			else yearMkrInside({
				radius: 235,
				length: 40,
				grad: [0, 0, 50, 0, 0, 200],
				stops: [[0,'rgba(100, 250, 100, .5)'], [1, 'rgba(100, 250, 100, .5)']]
			});
		}

		// alternative day marker
		if (options.dayMkr && !options.sidRing) dayMkr({
			radius: 235,
			length: 40,
			grad: [0, 0, 50, 0, 0, 380],
			stops: [[0,'rgba(255, 255, 100, .5)'], [1, 'rgba(255, 200, 50, .5)']]
		});
		
		// day number
		if (options.dayNo && options.dayMkr && !options.sidRing) dayNumber({
			radius: 207,
			length: 170,
			shadowColor: "rgba(256, 100, 100, 1)",
			fontSize: 10,
			fillStyle: 'white',
			strokeStyle: 'white'
		});

		// year number
		if (options.yearNum && options.gyRing && options.sidRing) yearNumber({
			radius: 500,
			length: 170,
			shadowColor: "rgba(256, 100, 100, 1)",
			fontSize: 24,
			fillStyle: 'white',
			strokeStyle: 'white'
		});
		else if (options.yearNum && options.sidRing) yearNumber({
			radius: 330,
			length: 170,
			shadowColor: "rgba(256, 100, 100, 1)",
			fontSize: 24,
			fillStyle: 'white',
			strokeStyle: 'white'
		});

		if (options.moon) doMoon({
			radius: 130,
			size: 20,
			grads: {
				grad: [0, 0, 0, 2, 2, 28],
				stops: [[0,'#909000'],[0.9, '#ffffff'], [1, '#f0f0f0']]
			},
			shadow: {
				radius: 20,
				grads: {
					grad: [0, 0, 0, 0, 0, 80],
					stops: [[0,'rgba(50, 50, 50, 0.0)'],
						[0.2, 'rgba(50, 50, 50, 0.8)'], [0.5, 'rgba(50, 50, 50, 0.8)'],
						[1, 'rgba(0, 0, 0, 1)']]
				}
			}
		});
		restore();
	}
	// handle Add to Home Screen ------------------------------------------------
	const addToHome = () => {
		// to store beforeinstallprompt event
		let a2hsEv;
		// handler for yes button
		function a2hsYesEv(ev) {
			// eat the click
			ev.stopPropagation();
			// hide the a2hs banner
			document.querySelector('#a2hsBanner').style.display = 'none';
			// call the browser's a2hs prompt method via the saved event
			a2hsEv.prompt();
			// and wait for the promise
			a2hsEv.userChoice.then(result => {
				if (result.outcome === 'accepted')
					// tell settings we're installed
					isInstalled = true;
			});
			// drop the event listeners
			document.querySelector('#a2hsYes').removeEventListener('click', a2hsYesEv);
			document.querySelector('#a2hsNo').removeEventListener('click', a2hsNoEv);
		}
		// handler for no button
		function a2hsNoEv(ev) {
			// eat the click
			ev.stopPropagation();
			// hide the a2hs banner
			document.querySelector('#a2hsBanner').style.display = 'none';
			// drop the button listeners
			document.querySelector('#a2hsYes').removeEventListener('click', a2hsYesEv);
			document.querySelector('#a2hsNo').removeEventListener('click', a2hsNoEv);
		}
		// listen for beforeInstall to see if we can add to home screen
		window.addEventListener('beforeinstallprompt', ev => {
			// save the event so we can call its prompt method later
			a2hsEv = ev;
			ev.preventDefault();
			// show our prompt
			document.querySelector('#a2hsBanner').style.display = 'block';
			// add listeners for the yes and no buttons
			document.querySelector('#a2hsNo').addEventListener('click', a2hsNoEv);
			document.querySelector('#a2hsYes').addEventListener('click', a2hsYesEv);
		}, {capture: true, once: true, passive: true});
	}
	// MAIN ---------------------------------------------------------------------
	// find out if we're running as an app or standalone
	const hosted = ['http:', 'https:'].includes(location.protocol);
	// set default options
	const defaultOptions = () => ({
	    language: 0, stepDays: 10, jump: 0, dateFmt: 1,
	    animate: false, reverse: false, yearStart: false,
	    trigram: true, dataDay: true, dataYear: true, dataGY: true,
	    festLine: true,
	    dateHead: true, moon: false, dayMkr: true, dayNo: true,
	    headingDays: true,
	    skipBtns: true,
	    deekSymb: true, ysf: false, sidRing: true, gysf: true,
	    yearMkr: true, yearNum: true, gyRing: true, sandhis: true,
	    vrp: true, helio: false, constMarkers: false, gregFooter: false,
	    gregDay: false, uccYear: true, gregYear: true,
	    lite: false,
	    installed: false
	});
		// update options from local storage if they've been saved
	let options = (localStorage.calclock) ?
	    JSON.parse(localStorage.calclock) : defaultOptions();
	// register our service worker if running as app and add
	// beforeinstallprompt listener
	if (hosted && 'serviceWorker' in navigator) {
		navigator.serviceWorker.register('worker.js').then(reg => {

	        // When a new SW finishes installing (enters 'waiting'), send it
	        // SKIP_WAITING so it activates immediately on reload.
	        const awaitNewWorker = (worker) => {
	            worker.addEventListener('statechange', ev => {
	                if (ev.target.state === 'installed')
	                    // New worker is ready and waiting — tell it to take over
	                    worker.postMessage('SKIP_WAITING');
	            });
	        };

	        // Once the new worker takes control, reload cleanly.
		    // but only reload if a worker was already controlling the page,
		    // i.e. this is a genuine update, not the first install.
		    let wasControlled = !!navigator.serviceWorker.controller;
		    navigator.serviceWorker.addEventListener('controllerchange', () => {
		        if (wasControlled) location.reload();
		    });

	        // Handle Update button clicks
	        Id('btnUpdate').addEventListener('click', ev => {
	            // If there's already a waiting worker (update already downloaded),
	            // just activate it immediately.
	            if (reg.waiting) {
	                reg.waiting.postMessage('SKIP_WAITING');
	                return;
	            }
	            // Otherwise disable the update button and fetch the update, then watch for the new worker.
	           	Id('btnUpdate').disabled = true;
	            reg.update().then(() => {
	                if (reg.installing)
	                	// New worker is downloading/installing, watch for it to finish
	                	awaitNewWorker(reg.installing);
	                else if (reg.waiting)
	                	// Finished installing while we were checking, activate it
	                	reg.waiting.postMessage('SKIP_WAITING');
	                else
	                	// Nothing new — re-enable the button
						Id('btnUpdate').disabled = false;
	            }).catch(() => {
	            	// Update check failed (e.g. offline) — re-enable the button
	            	Id('btnUpdate').disabled = false;
	            });
	        });
	    });

		if (!options.installed) addToHome();
	};
	
	// get the drawing context
	let ctx = Id('clockCanvas').getContext("2d");

	// load the background images, asp
	// once they're loaded imagesReady() will call the main drawing function
	let zodiac = new Image();
	zodiac.onload = imagesReady;
	zodiac.src = 'asset/images/zodiac.png';
	let earth = new Image();
	earth.onload = imagesReady;
	earth.src = 'asset/images/earth.png';

	// set up the animation timer
	let anim = new schedules(animSpeed, animate);
	anim.pause();

	// set default styles
	let defaults = {
		shadowOffsetX: 2,
		shadowOffsetY: 2,
		shadowBlur: 2,
		shadowColor: "rgba(100, 50, 50, 1)",
		fontFamily: "sans-serif",
		fontSize: 14,
		fillStyle: 'black',
		strokeStyle: 'black',
		lineWidth: 1,
		lineDash: [1, 0],
		lineHeight: 22,
		textAlign: 'center',
		stroke: true,
		fill: true
	};

	// set up event handlers
	eventHandlers();
}