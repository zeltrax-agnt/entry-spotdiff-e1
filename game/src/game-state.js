// The hunt itself: which scene is up, which differences are found, the
// clock, the score, the combo streak, hints, and every transition between
// title, playing, paused, cleared, game over and victory. Rendering and
// input read this state; only the functions here change it.

import { LEVELS, levelByIndex } from './levels.js';
import {
  playFindChime, playWrongBuzz, playHintShimmer, playClockTick,
  playLevelFanfare, playGameOverFall,
} from './audio.js';
import { burstSparklesAt, markWrongCross, launchConfetti } from './effects.js';

export const PANEL_LEFT = { x: 24, y: 124, width: 600, height: 500 };
export const PANEL_RIGHT = { x: 656, y: 124, width: 600, height: 500 };
export const WRONG_CLICK_SECONDS = 5;
export const HINT_SCORE_COST = 150;
export const HINTS_PER_LEVEL = 3;

export function createGame() {
  return {
    screen: 'title',
    levelIndex: 0,
    foundIds: new Set(),
    foundAt: new Map(),
    score: 0,
    combo: 0,
    bestCombo: 0,
    wrongClicks: 0,
    hintsLeft: HINTS_PER_LEVEL,
    hintDifferenceId: null,
    hintUntil: 0,
    secondsLeft: LEVELS[0].seconds,
    lastWholeSecond: LEVELS[0].seconds,
    message: '',
    messageUntil: 0,
    levelTimeBonus: 0,
    totalFound: 0,
    frozenClock: false,
    crosshair: { panel: 0, x: 300, y: 250, visible: false },
    hover: { panel: 0, x: 300, y: 250, visible: false },
    startedAt: 0,
  };
}

export function currentLevel(game) {
  return levelByIndex(game.levelIndex);
}

export function remainingCount(game) {
  return currentLevel(game).differences.length - game.foundIds.size;
}

export function startRun(game, now) {
  game.score = 0;
  game.totalFound = 0;
  game.bestCombo = 0;
  game.wrongClicks = 0;
  startLevel(game, 0, now);
}

export function startLevel(game, levelIndex, now) {
  game.levelIndex = levelIndex;
  game.screen = 'playing';
  game.foundIds = new Set();
  game.foundAt = new Map();
  game.combo = 0;
  game.hintsLeft = HINTS_PER_LEVEL;
  game.hintDifferenceId = null;
  game.secondsLeft = currentLevel(game).seconds;
  game.lastWholeSecond = Math.ceil(game.secondsLeft);
  game.levelTimeBonus = 0;
  game.startedAt = now;
  setMessage(game, `${currentLevel(game).name} — find ${currentLevel(game).differences.length} differences!`, now, 2.6);
}

export function setMessage(game, text, now, seconds = 2.2) {
  game.message = text;
  game.messageUntil = now + seconds;
}

export function panelScenePoint(panel, screenX, screenY) {
  return { x: screenX - panel.x, y: screenY - panel.y };
}

export function differenceAtScenePoint(game, sceneX, sceneY) {
  let best = null;
  let bestDistance = Infinity;
  for (const difference of currentLevel(game).differences) {
    const distance = Math.hypot(sceneX - difference.x, sceneY - difference.y);
    if (distance <= difference.r && distance < bestDistance) {
      best = difference;
      bestDistance = distance;
    }
  }
  return best;
}

export function markScenePoint(game, effects, panel, sceneX, sceneY, now) {
  if (game.screen !== 'playing') return 'ignored';
  const difference = differenceAtScenePoint(game, sceneX, sceneY);
  if (difference && !game.foundIds.has(difference.id)) {
    game.foundIds.add(difference.id);
    game.foundAt.set(difference.id, now);
    game.totalFound += 1;
    game.combo += 1;
    game.bestCombo = Math.max(game.bestCombo, game.combo);
    const points = 100 + (game.combo - 1) * 25;
    game.score += points;
    if (game.hintDifferenceId === difference.id) game.hintDifferenceId = null;
    burstSparklesAt(effects, panel.x + difference.x, panel.y + difference.y, now);
    const otherPanel = panel === PANEL_LEFT ? PANEL_RIGHT : PANEL_LEFT;
    burstSparklesAt(effects, otherPanel.x + difference.x, otherPanel.y + difference.y, now, 14);
    playFindChime(game.combo);
    if (remainingCount(game) === 0) {
      finishLevel(game, effects, now);
      return 'level-complete';
    }
    setMessage(game, `Found: ${difference.label} (+${points})`, now);
    return 'found';
  }
  if (difference && game.foundIds.has(difference.id)) {
    setMessage(game, 'Already marked — keep hunting!', now, 1.4);
    return 'already-found';
  }
  game.combo = 0;
  game.wrongClicks += 1;
  game.secondsLeft = Math.max(0, game.secondsLeft - WRONG_CLICK_SECONDS);
  markWrongCross(effects, panel.x + sceneX, panel.y + sceneY, now);
  playWrongBuzz();
  setMessage(game, `Not a difference — minus ${WRONG_CLICK_SECONDS} seconds!`, now, 1.8);
  game.hover.visible = false;
  if (game.secondsLeft <= 0) finishGameOver(game, now);
  return 'wrong';
}

export function useHint(game, now) {
  if (game.screen !== 'playing') return false;
  if (game.hintsLeft <= 0) {
    setMessage(game, 'No hints left in this scene!', now, 1.6);
    return false;
  }
  const unfound = currentLevel(game).differences.filter((d) => !game.foundIds.has(d.id));
  if (unfound.length === 0) return false;
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  game.hintsLeft -= 1;
  game.score = Math.max(0, game.score - HINT_SCORE_COST);
  game.hintDifferenceId = pick.id;
  game.hintUntil = now + 4.5;
  playHintShimmer();
  setMessage(game, `Hint: watch the pulsing ring (−${HINT_SCORE_COST} points)`, now, 2.4);
  return true;
}

export function togglePause(game) {
  if (game.screen === 'playing') game.screen = 'paused';
  else if (game.screen === 'paused') game.screen = 'playing';
  return game.screen;
}

function finishLevel(game, effects, now) {
  game.levelTimeBonus = Math.round(game.secondsLeft) * 10;
  game.score += game.levelTimeBonus;
  game.screen = game.levelIndex >= LEVELS.length - 1 ? 'victory' : 'level-complete';
  launchConfetti(effects, 1280, now, game.screen === 'victory' ? 190 : 130);
  playLevelFanfare();
}

function finishGameOver(game, now) {
  game.screen = 'game-over';
  setMessage(game, 'Time! The unfound differences are ringed in dashes.', now, 4);
  playGameOverFall();
}

export function advanceAfterLevel(game, now) {
  if (game.screen === 'level-complete') startLevel(game, game.levelIndex + 1, now);
  else if (game.screen === 'victory' || game.screen === 'game-over') startRun(game, now);
}

export function updateClock(game, deltaSeconds, now) {
  if (game.screen !== 'playing' || game.frozenClock) return;
  game.secondsLeft -= deltaSeconds;
  const whole = Math.ceil(game.secondsLeft);
  if (whole !== game.lastWholeSecond) {
    game.lastWholeSecond = whole;
    if (whole <= 10 && whole > 0) playClockTick();
  }
  if (game.hintDifferenceId && now > game.hintUntil) game.hintDifferenceId = null;
  if (game.secondsLeft <= 0) {
    game.secondsLeft = 0;
    finishGameOver(game, now);
  }
}

export function starRating(game) {
  const seconds = currentLevel(game).seconds;
  if (game.secondsLeft > seconds * 0.45 && game.wrongClicks <= 2) return 3;
  if (game.secondsLeft > seconds * 0.2) return 2;
  return 1;
}

export function formatClock(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(whole / 60);
  const rest = whole % 60;
  return `${minutes}:${String(rest).padStart(2, '0')}`;
}
