# USYK — The Last Dance

An award-style ("awwwards") scroll story about Oleksandr Usyk, told in nine rounds. Its thread: a boy from Crimea who couldn't afford football boots put on boxing gloves instead and became a two-time undisputed heavyweight champion. Designed by NOCODO, with every image, film frame and music track generated in Evom.

## Structure
- No build step. Serve the folder with a static server (`npx serve .` or `python3 -m http.server`).
  - `index.html`: markup only, plus the tiny inline CDN fallback and `window.__inert`.
  - `style.css`: all styles, in cascade order (one sheet; later rules win ties, so keep new rules at the end of their section).
  - `js/sound.js`: the Web Audio engine (`window.SND`); it runs before the libraries load.
  - `js/app.js`: everything else, in order: fight data and tickets, chapter scenes, scroll choreography and intro, WebGL and cloth, grain, scroll hint, magnetic Enter, closing gloves, the record strip, cursor.
  - The three files are linked with `?v=N`; bump the number when you change a file so browsers and GitHub Pages fetch the new one. Images use `?v=` too (`'frames/'+f[6]+'.webp?v=N'`, the closing film frames).
- `frames/` holds the images:
  - `01-…10-*.webp`: story prints, one per chapter.
  - `fights/`: images for the fight pages. Files starting `m` are the fight-moment images.
  - `in/`, `op/`, `fin/`: frame sequences for the intro punch, the Crimea landscape and the closing film, at 1280 px. Folders ending `-s` hold the 720 px versions for phones and data-saver.
- `audio/score.mp3` is the score; `audio/bell.mp3` is the ring bell.
- The libraries load from CDNs: GSAP 3.12.5 with ScrollTrigger (cdnjs) and Lenis 1.1.13 (jsdelivr). `window.__lenis` is driven by the GSAP ticker.

## How it works
- **Video is drawn as frame sequences on canvas**, not with `<video>`, because the claude.ai artifact viewer blocks video. Keep it that way.
- **Intro sequence:**
  1. A "THE LAST *DANCE*" title screen with "Enter with sound" and "Enter in silence".
  2. The gloves punch: 38 frames, about 0.8 s of wind-up before the hit (`T_HIT`), then about 1 s of settle.
  3. The bell rings and the torn-hills curtain (`.iedge`, `.iwfill`) rises.
  4. The "Seconds out / ROUND *One* / Simferopol · 1987" card appears, with a hills band (`.rcband`).
  5. The curtain slides up to show the hero in one clean lift: the round card, its text and the hills band ride up with it, and nothing fades (fades here read as a glitch). `window.__heroTl` plays.
  6. The page's first full frame (scroll unlock, layer paints, WebGL texture uploads) costs ~100 ms, so `wake()` runs while the round card holds still and covers the screen, never while the hero animates. The finished intro is hidden at once (visibility, so its vignette ::before goes too) and click-through, and removed about 2.6 s later, on idle.
- **Chapters:** each section (`.ch`) has a sticky `.stage` and torn engraved layers (`.layer.far`). Those layers are drawn in code by `paint()` from their `data-s="far:<scene>"` names. `.print` figures rise with parallax. One `frame()` loop handles the transforms, so don't put GSAP transforms on `.layer` or `.print`. Use the CSS `translate`/`rotate` properties instead, as the hero scroll hint does.
- **Closing gloves (`.glv`):** the last section, after the end card, the intro's first 9 punch frames play backwards as you scroll, so the gloves part again. "STILL *UNDEFEATED*" appears under "The final bell", and the bell rings once if sound is on.
- **Fight pages:** the fight data is the `fights` array, with fields `[date, opponent, result, city, meaning, goldFlag, imgPath, story, momentCaption?, focusX?]`.
- **WebGL:** one shared context draws into `.glc` canvases (print bend, ripple, RGB split, ticket paper). It turns off when reduced motion is on.
- **Cloth pictures (desktop, 900 px and up):** each story print is an 18×11 Verlet cloth pinned along its top edge, simulated on the CPU and drawn as a lit mesh (`clothStep`, `clothMesh`, `clothDraw`). Scroll speed makes it billow and its bottom edge lift, the cursor dents it, and a weak spring flattens it again; idle sheets stop simulating. The card turns transparent (`.cloth-on`), the shader draws the torn top edge, and a CSS drop shadow follows the cloth. The ideas come from Codrops' cloth carousel, but none of its code: that demo's domgl engine is proprietary and WebGPU-only.
- **The record (`.strip`):** tickets carry a perforated tear-off stub (`.perf`, `.stub` with "Nº 06 / 12" and "Open the fight →") and, only on title nights, a faint rubber-stamped dome seal with "TITLE WON · year" around it (`.stamp.seal`, ink speckle from an SVG noise mask). Title-winning nights (`goldFlag`, currently Joshua I, Fury I, Dubois II) print on gold stock (`.tix.champ`: a gold layer multiplied over the WebGL paper). Under the tickets a timeline (`.tl`) places one mark per fight by date, 2013–2026, all the same colour (only the current one lights up blue); the frame loop reports the track offset to `window.__tl`, which maps progress through the strip to the counter and lit mark (01 at the start, 12 at the end). The strip starts a quarter of the way in (track padding-left 26vw, 12vw under 900 px), holds still for the first 7% of the section's scroll, then moves with a smoothstep ease; marks jump to the matching progress point through the inverse of that mapping (`yFor`). With a mouse the strip can be dragged, with momentum; a drag never opens the ticket it ends on. The drag cue is the cursor's swinging "← Drag →" tag; there is no separate drag hint text or stamp cursor (both were tried and removed as too busy).
- **Ticket lift:** clicking a ticket tips it up by the clicked point, hinged on the opposite edge, before the fight page opens from it. It settles back with an elastic ease on close.
- **Top bar:** "A TRIBUTE TO *Usyk*" on the left (the label hides under 600 px) and, on the right, the round counter then the sound button: a thin ring badge holding the equaliser, then "SOUND *On/Off*" with the state word in Fraunces italic (`.snd-l em`).
- **Custom cursor (`#cur`):** mouse and trackpad only. A live cut-paper boxing glove (inline SVG, tilted so the knuckles point up-left, the click point on the top-left knuckle: paper fill, thin charcoal outline, gold offset edge) pinned exactly to the pointer with the CSS `translate` property; only its motion is springy: it tilts as its body trails (max 15°), its gold edge lags opposite the movement, and anywhere over the fights strip (tickets included) a torn gold tag swings from it on a thread like a pendulum. It reads "← *Drag* →", and switches to "*Open* the fight →" only while hovering a ticket's printed "Open the fight" (`#cur.opn`). Over buttons and links it turns gold and pops. The loop stops when everything settles. With reduced motion it falls back to a static CSS cursor (`cur-css`, inline SVG data URL, quotes %22-encoded).
- **Round counter (`.rnd`):** inline in the top bar just before the sound button, in the same outlined-pill style: "ROUND | *04* / 08" with the round in Fraunces italic, rolling as the chapters change ("ROUND" hides under 600 px). It follows the chapter labels (Round one to eight), holds 07 through the record, and fades out over the hero, the closing film, the end card and the gloves while the sound button stays put. Numbers only, never chapter names.
- **Sound** is `window.SND` (Web Audio). The score is muted after impact and starts after the bell (`SND.deferMusic`). The intro sound effects (tension, punch, sub, dust, wind and birds) are generated in code.

- **Dome seal (`emblem(ring,id)`):** an engraved seal of three onion domes with Orthodox crosses, a nod to the churches tattooed on Usyk's sleeve, drawn as inline SVG with ring text. It stamps the gold title tickets and sits top right of the end card ("OLEKSANDR USYK · SIMFEROPOL 1987 · UKRAINE"; above the title under 700 px). 

## Design system (locked)
- **Fonts:**
  - Big Shoulders Display 900: titles.
  - Fraunces italic: the accent word in each title and the captions.
  - Manrope: body text and labels. Labels are 800 weight, uppercase, .14em tracking.
- **Palette:** charcoal `#1b1a18`, paper `#efe4cf`, gold `#f2c230`, Ukraine blue `#0057b7` (solid fills) and `#5b9cf2` (text). Chapters with class `ua` use blue accents.
- **Title colours:** the accent words alternate blue (`--ual`) and gold down the page, starting with the hero's *Usyk* in blue: Usyk, Glory, Dream, Bell, Gold, Undisputed, More, Kings, 0 losses, Dance, Oleksandr, then Undefeated in gold. The end card's *Ukraine's champion* stays dark blue because it sits on paper.
- **Title alignment:**
  - The italic `em.s` uses `line-height:.6`, and its word box is nudged by `top:var(--emfix,-.04em)` so the two fonts share a baseline.
  - Titles use `line-height:1` so the taller italic capitals don't touch the line above.
  - After any title change, measure baselines; don't judge by eye.

## Rules
- Never depict Usyk's face, and don't use real photos or YouTube footage, not even as Evom references (describe what you need in words). Images show scenes and figures seen from behind or in silhouette. Opponents may be shown with accurate skin tone, faces hidden.
- By the owner's choice (December 2026), the champion seen from behind carries Usyk's real tattoos, kept consistent everywhere: one slim archangel with a sword and a single wing on the LEFT half of his back only (never crossing the spine, the right half bare), a Ukrainian baroque church with smooth domes among clouds on his left upper arm (never striped onion domes, never St Basil's), clouds on his right upper arm. Hair: short in fights up to 2025, collar-length and swept back for 2026 (Giza and the closing film). The reference card for the tattoos on the Evom Board is "5a6d4680" (closing still, arms raised).
- New imagery comes from Evom's Board: board_plan, then board_generate, which the owner approves and which costs money on Replicate. Space generations about 15 s apart, because Replicate rate-limits.
- Keep the facts accurate and check them against current reporting:
  - 25–0 with 16 KOs, and 335–15 as an amateur.
  - He vacated his titles in June 2026.
  - The Wilder farewell talks collapsed in autumn 2026, so his final opponent is still unknown.
- The owner removed these on purpose; don't add them back: a skip-intro button, the outlined chapter numbers, the chapter name in the top bar, and the Sources list.
- The impeccable detector (github.com/pbakaus/impeccable, build with `RUSTUP_TOOLCHAIN=stable cargo build --release -p impeccable`, then `impeccable detect index.html style.css`) leaves 6 findings on purpose: Fraunces is the locked accent font, the torn-paper clip-paths on `.note` and `.print`, the punch flash halo, the curtain's engraved hatching, and two full-bleed film sections it reads as cramped. Don't add coloured glow shadows or gradient-clipped text.
- Before and after any CSS or layout change, run a computed-style snapshot of every element at 1440, 768 and 390 px wide, before and after the intro, and compare: the December 2026 cleanup (duplicate rules merged, safe `body .` prefixes removed, files split) changed nothing on screen by that measure. The remaining `body .` prefixes and `!important`s are load-bearing.
