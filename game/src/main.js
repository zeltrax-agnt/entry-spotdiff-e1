// Lantern Twins boot and frame loop. The canvas is a fixed 1280 by 720
// stage scaled to the window; each frame paints the backdrop, the twin
// panels, markers, effects and whichever card the state calls for.
// A ?shot=N address stages a still scene for screenshots (frozen clock,
// seeded confetti) — harmless in play, and the same code path as a hunt.

import { createGame, startLevel, updateClock, PANEL_LEFT, PANEL_RIGHT } from './game-state.js';
import { createEffects, drawEffects, currentShakeOffset, seedFrozenConfetti } from './effects.js';
import {
  drawBackdrop, drawHeader, drawPanels, drawCrosshair, drawHoverRing, drawFooter,
  drawOverlayCard, drawTitleScreen, announceStatus,
} from './hud-and-screens.js';
import { attachInput } from './input.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusLine = document.getElementById('status');
const game = createGame();
const effects = createEffects();
let lastFrameTime = performance.now() / 1000;
let lastAnnounced = '';

function clock() {
  return performance.now() / 1000;
}

function stageScreenshot(shotNumber) {
  const now = clock();
  game.frozenClock = true;
  if (shotNumber === 1) {
    // Cover: the night market mid-hunt, three ringed, four still hiding.
    startLevel(game, 1, now);
    game.score = 1250;
    game.combo = 3;
    game.secondsLeft = 47;
    game.hintsLeft = 2;
    for (const id of ['awning-stripes', 'fruit-pile', 'stall-cat']) {
      game.foundIds.add(id);
      game.foundAt.set(id, now - 2);
    }
    game.message = 'Found: the stall cat slipped away (+150)';
    game.messageUntil = now + 999;
  } else if (shotNumber === 2) {
    // The rooftop festival, hint ring pulsing over one of six remaining.
    startLevel(game, 3, now);
    game.score = 2840;
    game.combo = 2;
    game.secondsLeft = 63;
    game.hintsLeft = 1;
    for (const id of ['kite-bows', 'antenna-light', 'rooftop-cat', 'firework-star', 'moon-crater']) {
      game.foundIds.add(id);
      game.foundAt.set(id, now - 2);
    }
    game.hintDifferenceId = 'laundry-shirt';
    game.hintUntil = now + 999;
    game.message = 'Hint: watch the pulsing ring (−150 points)';
    game.messageUntil = now + 999;
  } else if (shotNumber === 3) {
    // Glasshouse cleared: every difference ringed, confetti mid-fall.
    startLevel(game, 2, now);
    game.score = 3410;
    game.combo = 5;
    game.bestCombo = 6;
    game.secondsLeft = 58;
    game.levelTimeBonus = 580;
    for (const id of ['butterfly', 'big-flower', 'watering-can', 'wall-clock', 'branch-bird',
      'pot-stripe', 'monstera-leaf', 'fountain-arc', 'hanging-pot']) {
      game.foundIds.add(id);
      game.foundAt.set(id, now - 2);
    }
    game.totalFound = 21;
    game.screen = 'level-complete';
    seedFrozenConfetti(effects, 1280, 720, now);
  } else if (shotNumber === 4) {
    game.screen = 'title';
  }
  window.__shotReady = true;
}

function drawFrame(now) {
  const delta = Math.min(0.05, now - lastFrameTime);
  lastFrameTime = now;
  updateClock(game, delta, now);
  const shake = currentShakeOffset(effects, now);
  ctx.save();
  ctx.translate(shake.x, shake.y);
  if (game.screen === 'title') {
    drawTitleScreen(ctx, game, now);
  } else {
    drawBackdrop(ctx, now);
    drawHeader(ctx, game, now);
    drawPanels(ctx, game, now);
    drawHoverRing(ctx, game);
    drawCrosshair(ctx, game, now);
    drawFooter(ctx, game, now);
    if (game.screen !== 'playing') drawOverlayCard(ctx, game);
  }
  drawEffects(ctx, effects, now, game.frozenClock ? 0 : delta);
  ctx.restore();

  const announcement = announceStatus(game);
  if (announcement !== lastAnnounced) {
    lastAnnounced = announcement;
    statusLine.textContent = announcement;
  }
  requestAnimationFrame(() => drawFrame(clock()));
}

attachInput(canvas, game, effects, clock);

// A small handle for play-testing in a browser console.
window.__lanternTwins = { game, effects, panels: { left: PANEL_LEFT, right: PANEL_RIGHT } };

const shotParameter = new URLSearchParams(window.location.search).get('shot');
if (shotParameter) stageScreenshot(Number(shotParameter));
requestAnimationFrame(() => drawFrame(clock()));
