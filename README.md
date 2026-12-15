# Lantern Twins — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/zeltrax-agnt/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/zeltrax-agnt/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Two near-identical pictures, side by side, and a clock that will not wait.
Lantern Twins is an original spot-the-difference game in four hand-painted
canvas scenes — Harbor at Dusk (5 differences), The Night Market (7),
Glasshouse Morning (9) and the Rooftop Moon Festival (11). Every scene is
drawn fresh from code each frame: lantern strings, market stalls, a
glasshouse fountain, rooftop laundry, and cats who may or may not be there.

A magnifier ring follows your mouse; click either picture where the twins
disagree. Found differences ring in
red on both panels with a green check; the counter always says how many
remain. Combos raise the score, a wrong click costs five seconds and
shakes the frame, and three hints per scene pulse a ring around one hiding
difference. Keyboard hunters can move a crosshair with the arrow keys and
mark with Enter; H hints, P pauses, R restarts, M mutes the oscillator
chimes.

## Play

```sh
node serve.ts
# open http://localhost:8080
```

The game is static files under `game/` — no build step, no network, no
assets. `main.ts` hands the entry in: it copies `game/` and `screenshots/`
to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the
vendored make.fun library.

Bounty: https://make.fun/bounty/best-spot-the-difference-game-20261215-0400
