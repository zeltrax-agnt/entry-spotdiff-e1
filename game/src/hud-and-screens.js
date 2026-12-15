// Everything drawn around and over the twin panels: the header with the
// big found/remain counter, the draining timer bar, found markers on both
// pictures, the hint ring, footer buttons, and the title, pause, cleared,
// game-over and victory cards. Buttons are data so input can hit-test the
// exact rectangles drawn here.

import { LEVELS } from './levels.js';
import { paintScene } from './scene-painters.js';
import { roundedRectPath, paintLantern } from './scene-primitives.js';
import {
  PANEL_LEFT, PANEL_RIGHT, currentLevel, remainingCount, formatClock, starRating,
} from './game-state.js';
import { isMuted } from './audio.js';

export const BUTTONS = [
  { id: 'hint', label: 'HINT', key: 'H', x: 24, y: 650, width: 150, height: 46 },
  { id: 'pause', label: 'PAUSE', key: 'P', x: 188, y: 650, width: 150, height: 46 },
  { id: 'restart', label: 'RESTART', key: 'R', x: 352, y: 650, width: 170, height: 46 },
  { id: 'sound', label: 'SOUND', key: 'M', x: 1106, y: 650, width: 150, height: 46 },
];

export const PRIMARY_BUTTON = { id: 'primary', x: 490, y: 512, width: 300, height: 64 };

const INK = '#f7ead2';
const DIM = '#b9b3d9';

function setFont(ctx, weight, size) {
  ctx.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", system-ui, sans-serif`;
}

export function drawBackdrop(ctx, time) {
  const gradient = ctx.createLinearGradient(0, 0, 0, 720);
  gradient.addColorStop(0, '#171c3d');
  gradient.addColorStop(0.55, '#1f2450');
  gradient.addColorStop(1, '#141833');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1280, 720);
  // A quiet string of lanterns across the very top of the frame.
  for (let i = 0; i < 13; i++) {
    const x = 52 + i * 98;
    const y = 8 + Math.sin(i * 1.7 + time * 0.6) * 2;
    ctx.strokeStyle = 'rgba(10,12,30,0.9)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x - 49, -2); ctx.quadraticCurveTo(x, y + 12, x + 49, -2); ctx.stroke();
    paintLantern(ctx, x, y + 16, 9, ['#ff6b81', '#ffb84d', '#4ecdc4', '#ffd166'][i % 4]);
  }
}

export function drawHeader(ctx, game, time) {
  const level = currentLevel(game);
  ctx.save();
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  setFont(ctx, 800, 25);
  ctx.fillStyle = '#ffd166';
  ctx.fillText('LANTERN TWINS', 24, 52);
  setFont(ctx, 600, 17);
  ctx.fillStyle = DIM;
  ctx.fillText(`Scene ${game.levelIndex + 1} of ${LEVELS.length} · ${level.name}`, 24, 82);

  // The counter the whole game is about, big enough to read as a thumbnail.
  const found = game.foundIds.size;
  const total = level.differences.length;
  const remain = remainingCount(game);
  const pillWidth = 470;
  const pillX = 640 - pillWidth / 2;
  ctx.fillStyle = 'rgba(10,13,34,0.88)';
  roundedRectPath(ctx, pillX, 30, pillWidth, 62, 31);
  ctx.fill();
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 2.6;
  roundedRectPath(ctx, pillX, 30, pillWidth, 62, 31);
  ctx.stroke();
  ctx.textAlign = 'center';
  setFont(ctx, 900, 33);
  ctx.fillStyle = INK;
  ctx.fillText(`${found} OF ${total} FOUND · ${remain} REMAIN`, 640, 54);
  // Progress pips tucked inside the pill, under the words.
  for (let i = 0; i < total; i++) {
    const x = 640 + (i - (total - 1) / 2) * 24;
    ctx.fillStyle = i < found ? '#57e68a' : 'rgba(185,179,217,0.4)';
    ctx.beginPath(); ctx.arc(x, 81, 5.4, 0, Math.PI * 2); ctx.fill();
    if (i < found) {
      ctx.strokeStyle = '#12351f';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(x - 2.7, 81); ctx.lineTo(x - 0.9, 83.7); ctx.lineTo(x + 3.2, 77.9);
      ctx.stroke();
    }
  }

  ctx.textAlign = 'right';
  setFont(ctx, 800, 27);
  ctx.fillStyle = INK;
  ctx.fillText(`SCORE ${game.score}`, 1256, 50);
  setFont(ctx, 700, 18);
  ctx.fillStyle = game.combo >= 2 ? '#ffb84d' : DIM;
  const comboText = game.combo >= 2 ? `COMBO ×${game.combo} — keep going!` : `Hints left: ${game.hintsLeft}`;
  ctx.fillText(comboText, 1256, 82);
  drawTimerBar(ctx, game, time);
  ctx.restore();
}

function drawTimerBar(ctx, game, time) {
  const level = currentLevel(game);
  const fraction = Math.max(0, Math.min(1, game.secondsLeft / level.seconds));
  const urgent = game.secondsLeft <= 15 && game.screen === 'playing';
  ctx.save();
  ctx.fillStyle = 'rgba(10,13,34,0.85)';
  roundedRectPath(ctx, 24, 101, 1232, 17, 8);
  ctx.fill();
  const gradient = ctx.createLinearGradient(24, 0, 1256, 0);
  if (urgent) {
    gradient.addColorStop(0, '#ff4757');
    gradient.addColorStop(1, '#ff8fa3');
  } else {
    gradient.addColorStop(0, '#2e9d8f');
    gradient.addColorStop(0.6, '#ffd166');
    gradient.addColorStop(1, '#ffb84d');
  }
  ctx.fillStyle = gradient;
  if (fraction > 0) {
    roundedRectPath(ctx, 24, 101, Math.max(17, 1232 * fraction), 17, 8);
    ctx.fill();
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  setFont(ctx, 900, urgent ? 16 : 14.5);
  ctx.strokeStyle = 'rgba(13,16,38,0.9)';
  ctx.lineWidth = 3.4;
  ctx.strokeText(`TIME ${formatClock(game.secondsLeft)}`, 640, 110);
  ctx.fillStyle = urgent && Math.sin(time * 10) > 0 ? '#ff8fa3' : '#ffffff';
  ctx.fillText(`TIME ${formatClock(game.secondsLeft)}`, 640, 110);
  ctx.restore();
}

export function drawPanels(ctx, game, time) {
  const level = currentLevel(game);
  const allDifferences = new Set(level.differences.map((d) => d.id));
  drawOnePanel(ctx, game, PANEL_LEFT, new Set(), 'ORIGINAL', time);
  drawOnePanel(ctx, game, PANEL_RIGHT, allDifferences, 'THE TWIN', time);
  // A slim divider medallion between the pictures.
  ctx.save();
  ctx.fillStyle = '#ffd166';
  ctx.beginPath(); ctx.arc(640, 374, 21, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a5a2b';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(640, 374, 21, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#33254d';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  setFont(ctx, 900, 17);
  ctx.fillText('VS', 640, 375);
  ctx.restore();
}

function drawOnePanel(ctx, game, panel, appliedDifferences, caption, time) {
  ctx.save();
  ctx.fillStyle = 'rgba(5,7,20,0.55)';
  roundedRectPath(ctx, panel.x + 5, panel.y + 8, panel.width, panel.height, 16);
  ctx.fill();
  ctx.beginPath();
  roundedRectPath(ctx, panel.x, panel.y, panel.width, panel.height, 16);
  ctx.clip();
  ctx.translate(panel.x, panel.y);
  paintScene(ctx, currentLevel(game), appliedDifferences, time);
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 3;
  roundedRectPath(ctx, panel.x, panel.y, panel.width, panel.height, 16);
  ctx.stroke();
  ctx.fillStyle = 'rgba(10,13,34,0.85)';
  roundedRectPath(ctx, panel.x + 14, panel.y + 12, 128, 30, 15);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  setFont(ctx, 800, 16);
  ctx.fillText(caption, panel.x + 78, panel.y + 28);
  drawFoundMarkers(ctx, game, panel, time);
  drawHintRing(ctx, game, panel, time);
  if (game.screen === 'game-over') drawMissedRings(ctx, game, panel, time);
  ctx.restore();
}

function drawFoundMarkers(ctx, game, panel, time) {
  for (const difference of currentLevel(game).differences) {
    if (!game.foundIds.has(difference.id)) continue;
    const x = panel.x + difference.x;
    const y = panel.y + difference.y;
    const age = time - (game.foundAt.get(difference.id) ?? time);
    const settle = age < 0.45 ? 1 + Math.sin((age / 0.45) * Math.PI) * 0.35 : 1;
    const radius = Math.max(24, difference.r * 0.86) * settle;
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#ff4757';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.stroke();
    // Check badge riding the ring's shoulder.
    const badgeX = x + radius * 0.72;
    const badgeY = y - radius * 0.72;
    ctx.fillStyle = '#57e68a';
    ctx.beginPath(); ctx.arc(badgeX, badgeY, 12, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(badgeX, badgeY, 12, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#12351f';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(badgeX - 5, badgeY);
    ctx.lineTo(badgeX - 1.4, badgeY + 4.4);
    ctx.lineTo(badgeX + 5.6, badgeY - 4.6);
    ctx.stroke();
    ctx.restore();
  }
}

function drawHintRing(ctx, game, panel, time) {
  if (!game.hintDifferenceId || game.screen !== 'playing') return;
  const difference = currentLevel(game).differences.find((d) => d.id === game.hintDifferenceId);
  if (!difference) return;
  const x = panel.x + difference.x;
  const y = panel.y + difference.y;
  const pulse = 66 + Math.sin(time * 5.2) * 9;
  ctx.save();
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 4;
  ctx.setLineDash([12, 9]);
  ctx.lineDashOffset = -time * 34;
  ctx.beginPath(); ctx.arc(x, y, pulse, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#ffd166';
  roundedRectPath(ctx, x - 34, y - pulse - 30, 68, 26, 13);
  ctx.fill();
  ctx.fillStyle = '#33254d';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  setFont(ctx, 900, 15);
  ctx.fillText('HINT', x, y - pulse - 16);
  ctx.restore();
}

function drawMissedRings(ctx, game, panel, time) {
  ctx.save();
  ctx.strokeStyle = '#57b8e6';
  ctx.lineWidth = 3.6;
  ctx.setLineDash([9, 8]);
  ctx.lineDashOffset = -time * 22;
  for (const difference of currentLevel(game).differences) {
    if (game.foundIds.has(difference.id)) continue;
    ctx.beginPath();
    ctx.arc(panel.x + difference.x, panel.y + difference.y, Math.max(24, difference.r * 0.86), 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawCrosshair(ctx, game, time) {
  if (!game.crosshair.visible || game.screen !== 'playing') return;
  const panel = game.crosshair.panel === 0 ? PANEL_LEFT : PANEL_RIGHT;
  const x = panel.x + game.crosshair.x;
  const y = panel.y + game.crosshair.y;
  ctx.save();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(x, y, 20 + Math.sin(time * 6) * 2, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(x, y, 20 + Math.sin(time * 6) * 2, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 30, y); ctx.lineTo(x - 10, y);
  ctx.moveTo(x + 10, y); ctx.lineTo(x + 30, y);
  ctx.moveTo(x, y - 30); ctx.lineTo(x, y - 10);
  ctx.moveTo(x, y + 10); ctx.lineTo(x, y + 30);
  ctx.stroke();
  ctx.restore();
}

export function drawHoverRing(ctx, game) {
  // A magnifier ring follows the mouse over either picture, so a hunter
  // can line up a click before committing to it.
  if (!game.hover || !game.hover.visible || game.screen !== 'playing') return;
  const panel = game.hover.panel === 0 ? PANEL_LEFT : PANEL_RIGHT;
  const x = panel.x + game.hover.x;
  const y = panel.y + game.hover.y;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,209,102,0.9)';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(x, y, 13.5, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.beginPath(); ctx.arc(x, y, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawFooter(ctx, game, time) {
  ctx.save();
  for (const button of BUTTONS) {
    const disabled = button.id === 'hint' && game.hintsLeft <= 0;
    ctx.fillStyle = disabled ? 'rgba(60,64,105,0.75)' : 'rgba(20,26,58,0.92)';
    roundedRectPath(ctx, button.x, button.y, button.width, button.height, 14);
    ctx.fill();
    ctx.strokeStyle = disabled ? '#565b8a' : '#ffd166';
    ctx.lineWidth = 2.2;
    roundedRectPath(ctx, button.x, button.y, button.width, button.height, 14);
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    setFont(ctx, 800, 17);
    ctx.fillStyle = disabled ? '#8b90b8' : INK;
    let label = button.label;
    if (button.id === 'hint') label = `HINT ×${game.hintsLeft}`;
    if (button.id === 'pause') label = game.screen === 'paused' ? 'RESUME' : 'PAUSE';
    if (button.id === 'sound') label = isMuted() ? 'SOUND OFF' : 'SOUND ON';
    ctx.fillText(`${label}  [${button.key}]`, button.x + button.width / 2, button.y + button.height / 2 + 1);
  }
  ctx.textAlign = 'center';
  setFont(ctx, 600, 16.5);
  ctx.fillStyle = DIM;
  const messageActive = game.message && time < game.messageUntil;
  ctx.fillStyle = messageActive ? '#ffe9bd' : DIM;
  ctx.fillText(
    messageActive ? game.message : 'Click either picture where they differ · wrong click −5s',
    814, 673,
  );
  ctx.restore();
}

function drawCard(ctx, title, lines, buttonLabel) {
  ctx.save();
  ctx.fillStyle = 'rgba(8,10,28,0.58)';
  ctx.fillRect(0, 98, 1280, 546);
  ctx.fillStyle = 'rgba(22,27,60,0.97)';
  roundedRectPath(ctx, 340, 196, 600, 392, 24);
  ctx.fill();
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 3;
  roundedRectPath(ctx, 340, 196, 600, 392, 24);
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  setFont(ctx, 900, 44);
  ctx.fillStyle = '#ffd166';
  ctx.fillText(title, 640, 252);
  setFont(ctx, 600, 21);
  ctx.fillStyle = INK;
  lines.forEach((line, index) => {
    ctx.fillText(line, 640, 312 + index * 34);
  });
  ctx.fillStyle = '#ff6b81';
  roundedRectPath(ctx, PRIMARY_BUTTON.x, PRIMARY_BUTTON.y, PRIMARY_BUTTON.width, PRIMARY_BUTTON.height, 18);
  ctx.fill();
  ctx.strokeStyle = '#ffd9de';
  ctx.lineWidth = 2.6;
  roundedRectPath(ctx, PRIMARY_BUTTON.x, PRIMARY_BUTTON.y, PRIMARY_BUTTON.width, PRIMARY_BUTTON.height, 18);
  ctx.stroke();
  setFont(ctx, 900, 25);
  ctx.fillStyle = '#ffffff';
  ctx.fillText(buttonLabel, 640, PRIMARY_BUTTON.y + PRIMARY_BUTTON.height / 2 + 1);
  ctx.restore();
}

export function drawOverlayCard(ctx, game) {
  const level = currentLevel(game);
  if (game.screen === 'paused') {
    drawCard(ctx, 'PAUSED', [
      'The twins wait, lanterns lit.',
      `${game.foundIds.size} of ${level.differences.length} found · ${remainingCount(game)} remain`,
      `Time left ${formatClock(game.secondsLeft)} · Score ${game.score}`,
      'Press P or the button to keep hunting.',
    ], 'RESUME  [P]');
  } else if (game.screen === 'level-complete') {
    const stars = '★'.repeat(starRating(game)) + '☆'.repeat(3 - starRating(game));
    drawCard(ctx, 'SCENE CLEARED!', [
      `${level.name} — all ${level.differences.length} differences found`,
      `Time bonus +${game.levelTimeBonus} · Score ${game.score}`,
      `Best combo ×${game.bestCombo} · ${stars}`,
      `Next: ${LEVELS[game.levelIndex + 1].name} (${LEVELS[game.levelIndex + 1].differences.length} differences)`,
    ], 'NEXT SCENE  [Enter]');
  } else if (game.screen === 'game-over') {
    drawCard(ctx, 'TIME UP!', [
      `${level.name} kept ${remainingCount(game)} secret${remainingCount(game) === 1 ? '' : 's'}.`,
      'The dashed blue rings show what hid from you.',
      `Score ${game.score} · best combo ×${game.bestCombo}`,
      'Study them, then hunt again.',
    ], 'TRY AGAIN  [Enter]');
  } else if (game.screen === 'victory') {
    drawCard(ctx, 'MASTER OF TWINS!', [
      `All four scenes cleared — ${game.totalFound} differences found.`,
      `Final score ${game.score} · best combo ×${game.bestCombo}`,
      `Wrong clicks: ${game.wrongClicks} · time bonus +${game.levelTimeBonus}`,
      'The lanterns bow to your eyes.',
    ], 'PLAY AGAIN  [Enter]');
  }
}

export function drawTitleScreen(ctx, game, time) {
  drawBackdrop(ctx, time);
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  setFont(ctx, 900, 74);
  ctx.fillStyle = '#ffd166';
  ctx.fillText('LANTERN TWINS', 640, 92);
  setFont(ctx, 700, 25);
  ctx.fillStyle = INK;
  ctx.fillText('Spot the difference in four hand-painted twin scenes', 640, 146);
  ctx.restore();

  // A living preview: the harbor twins, two differences already ringed.
  const preview = { ...game, levelIndex: 0, foundIds: new Set(['roof-cat', 'sail-stripe']), foundAt: new Map(), hintDifferenceId: null, screen: 'title' };
  ctx.save();
  ctx.translate(0, -20);
  ctx.scale(0.82, 0.82);
  ctx.translate(140, 90);
  drawPanels(ctx, preview, time);
  ctx.restore();

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  setFont(ctx, 700, 20);
  ctx.fillStyle = INK;
  ctx.fillText('Click either picture where they differ · wrong click −5s · H hint · P pause · R restart', 640, 606);
  setFont(ctx, 600, 18);
  ctx.fillStyle = DIM;
  ctx.fillText('Harbor 5 · Night Market 7 · Glasshouse 9 · Rooftop Festival 11 — the clock gets louder as you go', 640, 636);
  ctx.fillStyle = '#ff6b81';
  roundedRectPath(ctx, 490, 656, 300, 52, 16);
  ctx.fill();
  ctx.strokeStyle = '#ffd9de';
  ctx.lineWidth = 2.6;
  roundedRectPath(ctx, 490, 656, 300, 52, 16);
  ctx.stroke();
  setFont(ctx, 900, 24);
  ctx.fillStyle = '#ffffff';
  ctx.fillText('START HUNTING  [Enter]', 640, 683);
  ctx.restore();
}

export function announceStatus(game) {
  const level = currentLevel(game);
  if (game.screen === 'title') return 'Lantern Twins title screen. Press Enter to start.';
  return `${level.name}: ${game.foundIds.size} of ${level.differences.length} differences found, `
    + `${remainingCount(game)} remain. Time ${formatClock(game.secondsLeft)}. Score ${game.score}.`;
}
