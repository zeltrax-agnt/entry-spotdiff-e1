// Mouse and keyboard hunting. Clicks land on either panel (both pictures
// accept a mark), on the footer buttons, or on a card's primary button.
// Arrow keys move a crosshair that can hop between panels; Enter marks
// where it rests. H hints, P pauses, R restarts, M mutes.

import {
  PANEL_LEFT, PANEL_RIGHT, markScenePoint, useHint, togglePause,
  startRun, startLevel, advanceAfterLevel,
} from './game-state.js';
import { BUTTONS, PRIMARY_BUTTON } from './hud-and-screens.js';
import { toggleMuted, playButtonClick } from './audio.js';

function insideRect(x, y, rect) {
  return x >= rect.x && x <= rect.x + rect.width && y >= rect.y && y <= rect.y + rect.height;
}

export function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * canvas.width,
    y: ((event.clientY - rect.top) / rect.height) * canvas.height,
  };
}

export function handlePointerDown(game, effects, point, now) {
  if (game.screen === 'title') {
    if (insideRect(point.x, point.y, { x: 490, y: 656, width: 300, height: 52 })) {
      playButtonClick();
      startRun(game, now);
      return 'start';
    }
    return 'ignored';
  }
  if (game.screen !== 'playing' && game.screen !== 'paused') {
    if (insideRect(point.x, point.y, PRIMARY_BUTTON)) {
      playButtonClick();
      advanceAfterLevel(game, now);
      return 'advance';
    }
    return 'ignored';
  }
  for (const button of BUTTONS) {
    if (insideRect(point.x, point.y, button)) {
      return pressButton(game, button.id, now);
    }
  }
  if (game.screen !== 'playing') return 'ignored';
  for (const panel of [PANEL_LEFT, PANEL_RIGHT]) {
    if (insideRect(point.x, point.y, panel)) {
      game.crosshair.visible = false;
      return markScenePoint(game, effects, panel, point.x - panel.x, point.y - panel.y, now);
    }
  }
  return 'ignored';
}

export function pressButton(game, buttonId, now) {
  if (buttonId === 'hint') {
    useHint(game, now);
    return 'hint';
  }
  if (buttonId === 'pause') {
    playButtonClick();
    togglePause(game);
    return 'pause';
  }
  if (buttonId === 'restart') {
    playButtonClick();
    startLevel(game, game.levelIndex, now);
    return 'restart';
  }
  if (buttonId === 'sound') {
    toggleMuted();
    playButtonClick();
    return 'sound';
  }
  return 'ignored';
}

export function handleKeyDown(game, effects, event, now) {
  const key = event.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) {
    event.preventDefault();
  }
  if (game.screen === 'title') {
    if (key === 'enter' || key === ' ') {
      playButtonClick();
      startRun(game, now);
      return 'start';
    }
    return 'ignored';
  }
  if (game.screen !== 'playing' && game.screen !== 'paused') {
    if (key === 'enter' || key === ' ') {
      playButtonClick();
      advanceAfterLevel(game, now);
      return 'advance';
    }
    return 'ignored';
  }
  if (key === 'h') return pressButton(game, 'hint', now);
  if (key === 'p' || key === 'escape') return pressButton(game, 'pause', now);
  if (key === 'r') return pressButton(game, 'restart', now);
  if (key === 'm') return pressButton(game, 'sound', now);
  if (game.screen !== 'playing') return 'ignored';

  const step = event.shiftKey ? 42 : 16;
  const crosshair = game.crosshair;
  if (key.startsWith('arrow')) {
    crosshair.visible = true;
    if (key === 'arrowleft') crosshair.x -= step;
    if (key === 'arrowright') crosshair.x += step;
    if (key === 'arrowup') crosshair.y -= step;
    if (key === 'arrowdown') crosshair.y += step;
    if (crosshair.x < 0 && crosshair.panel === 1) {
      crosshair.panel = 0;
      crosshair.x = 600 + crosshair.x;
    } else if (crosshair.x > 600 && crosshair.panel === 0) {
      crosshair.panel = 1;
      crosshair.x -= 600;
    }
    crosshair.x = Math.max(6, Math.min(594, crosshair.x));
    crosshair.y = Math.max(6, Math.min(494, crosshair.y));
    return 'crosshair';
  }
  if (key === 'tab') {
    event.preventDefault();
    crosshair.visible = true;
    crosshair.panel = crosshair.panel === 0 ? 1 : 0;
    return 'crosshair-panel';
  }
  if ((key === 'enter' || key === ' ') && crosshair.visible) {
    const panel = crosshair.panel === 0 ? PANEL_LEFT : PANEL_RIGHT;
    return markScenePoint(game, effects, panel, crosshair.x, crosshair.y, now);
  }
  return 'ignored';
}

export function attachInput(canvas, game, effects, clock) {
  canvas.addEventListener('pointerdown', (event) => {
    handlePointerDown(game, effects, canvasPoint(canvas, event), clock());
  });
  canvas.addEventListener('pointermove', (event) => {
    const point = canvasPoint(canvas, event);
    game.hover.visible = false;
    [PANEL_LEFT, PANEL_RIGHT].forEach((panel, index) => {
      if (insideRect(point.x, point.y, panel)) {
        game.hover = { panel: index, x: point.x - panel.x, y: point.y - panel.y, visible: true };
      }
    });
  });
  canvas.addEventListener('pointerleave', () => {
    game.hover.visible = false;
  });
  canvas.addEventListener('contextmenu', (event) => event.preventDefault());
  window.addEventListener('keydown', (event) => {
    handleKeyDown(game, effects, event, clock());
  });
}
