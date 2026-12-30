# Hedge Hop Golf — handoff

## Goal
A fun browser mini golf game, **Hedge Hop Golf**, made by Benjamin. It's one of many games and projects that will hang in the Projects room of the personal website benjaminmachuma.com. Clicking its frame on the site opens the game, the way a Cool Math Games tile does. The user wants it entertaining and good-looking, built from their own art: `golf-background`, the bush tiles and the stump tiles.

## Where things are
- **Game source:** `C:\Users\oyugi\OneDrive\Desktop\my_game\public\`
  - `index.html`: 3 screens inside `<main>`: intro, then the menu (level select), then the level page.
  - `levels.js`: the 5 courses. Each has par, tee, hole, bushes, moving bushes, hedges, water, sand, jump pads, boosts and coins.
  - `game.js`: the game. Physics, input (mouse, touch and keyboard), saving, sound, drawing and the menu.
  - `fx.js`: WebGL2 lighting for the course. If WebGL2 is missing, or with `?flat` in the address, the game draws flat 2D.
  - `style.css`.
  - Images: `golf-background.webp`, `stump-tiles.webp`, `bush-tiles.webp`, `cover.webp` (960x720, the site thumbnail source) and `share.jpg` (1200x630 link preview).
  - The PNGs are the original source art. The game doesn't load them.
- **Express dev server:** `server.js` serves `public/` on port 3000. Start it with `npm start`, or the `game` config in `.claude/launch.json`.
- **Old files, not used:** `index.old.html` is the original game. `my_game/website/` is an old site starter; the real site is the repo below.
- **Website repo:** `C:\Users\oyugi\OneDrive\Desktop\benjaminmachuma_website` (GitHub `oyugimachumab/benjaminmachuma_website`).
  - Static site, planned for Cloudflare Pages, with the domain at Porkbun.
  - The game lives at `games/hedge-hop-golf/`. The Projects room links to it, and the game's "Back to projects" link goes to `/#projects`.
  - Preview it with the `website` config in launch.json (python http.server, port 5174).
  - Another Claude session, "Benjamin Machuma portfolio website", owns the site. Leave the site's own files to it.

## How to work on it
1. Edit the files in `my_game/public/` and test them at localhost:3000.
2. Run `npm run site` to copy the game files into the website folder. `copy-to-site.js` lists the files; add any new file there.
3. Tell the website session about anything that touches the site:
   - **CSP (the site's security rules):** `script-src 'self'`, `style-src 'self'` plus inline style attributes, `img-src 'self' data:`, `connect-src 'self'`, and no framing. So: no inline `<script>`, no eval, no workers and no outside resources unless you ask that session first.
   - **Thumbnail:** if `cover.webp` changes, it refreshes its 640x480 thumbnail.
4. **Testing tip:** the preview pane slows `requestAnimationFrame` and pauses CSS animations. Call `update()` and `draw()` by hand with `preview_eval`, and set `animation: none` on the screens before taking screenshots.

## Design decisions
- **Aiming and shooting**
  - **Mouse or touch:** drag back anywhere on the course and let go (a slingshot). A pull past 75% is a chip, which flies over low hedges.
  - **Keyboard:** the arrow keys aim and set the power (Shift for fine steps). Space shows the aim, then Space shoots. R restarts and Esc opens the menu.
- **Hazards and items**
  - Tall bushes block the ball unless it's above z>60, which only jump pads reach.
  - Water adds 1 stroke and puts the ball back where it was. Sand slows the ball.
  - Boost arrows speed the ball up. Coins are there to collect.
- **Stars:** each course gives 3: finishing, making par or better, and collecting every coin. Finishing a course unlocks the next. Progress is saved in localStorage under `hedgeHopGolf.v1`.
- **Courses:** 1 First Swing, 2 Hedge Hop, 3 Splash Zone, 4 Moving Garden, 5 The Gauntlet (par 3,3,3,3,4). A test bot found no hole-in-ones, and each course can be finished in 2 strokes.
- **Lighting** (fx.js) is only on the course; menus and the UI stay flat. It covers:
  - surface shape: bumps from the height maps and procedural noise
  - surfaces: how shiny each one is
  - the sun: soft shadows, leaves that glow when lit from behind, and rim light
  - glow: bloom and light shafts
  - colour: ACES filmic tone mapping
  - It drops resolution by itself on slow computers.
- **Accessibility and sharing:** `<main>` landmark, aria labels, a live region that reads out the aim and strokes, the win box works as a dialog, and focus moves between screens. Canonical, og and twitter tags point to `https://benjaminmachuma.com/games/hedge-hop-golf/`.

## Current state (2026-12-30)
- Everything above is built, tested in the preview, and copied to the website folder.
- **Nothing is committed:**
  - `my_game` has only its first commit.
  - The website repo has uncommitted game files: `game.js`, `index.html` and `style.css` changed, `fx.js` and `share.jpg` new. They must be committed and pushed to go live.
  - Commit only when the user asks.
- **Not checked yet:**
  - a full play with lighting at normal speed in a real browser
  - the sounds, by ear
  - a real screen reader
