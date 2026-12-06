[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/bal-mond/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/bal-mond/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

# The Last Lamp of Tidehollow

A complete point-and-click adventure, played offline in a desktop browser.
Mira, keeper of the last lighthouse on the tide-flats, has one night to light
the great lamp before the fog fleet is lost. One painted hut, one old mariner
who remembers everything you do, three things worth touching, two objects to
carry — and a door that only opens for the right key.

## How to play

- **Mouse** to explore: the cursor names whatever answers back.
- **Click** a hotspot to take, talk, look, or climb.
- **Click an inventory object** (or press `1` / `2`), then click where to use it.
- **Tab** cycles the hotspots, **Enter** uses the focused one, **Esc** puts an
  object away, **R** restarts from the ending.

The story puzzle, in three steps: take the brass lantern from the table, talk
to Bram until he trusts you with the rusty key, then use the key on the
lamp-room door and the lantern on the great lamp. Bram's lines change with
what you have already done — talk to him twice and he will not say the same
thing twice.

## Play it

```sh
node serve.ts
# open http://localhost:8080
```

No build step, no network request: `game/` is plain static files and all art
is drawn in canvas 2D code.

## Files

- `game/index.html` — the page; `game/src/` holds one file per job: `main.js`
  boots the loop, `state.js` holds the story flags, `dialogue.js` holds Bram's
  memory, `hotspots.js` names the usable things, `inventory.js` solves the
  puzzle, `scene-hut.js` / `scene-lamp.js` / `scene-title.js` paint the
  scenes, `art.js` is the shared brushwork, `render.js` draws the frame,
  `input.js` answers the mouse and keyboard, `sound.js` plays WebAudio
  blips, `shots.js` stages the screenshot scenes.
- `screenshots/` — four real renders of the game's own code in headless Chrome.
- `main.ts` — the make.fun hand-in: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json`.

## License

MIT — see `LICENSE`.
