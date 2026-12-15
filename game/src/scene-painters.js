// The four twin scenes, painted fresh each frame from canvas shapes — no
// image assets anywhere. A painter receives the set of difference ids to
// apply: the left panel passes an empty set, the right panel passes every
// difference of the level, and each planted change is one small branch
// inside an otherwise identical, busy, study-worthy picture.

import {
  seededRandom, roundedRectPath, paintVerticalGradient, paintStars, paintMoon,
  paintCloud, paintLantern, paintLanternString, paintBunting, paintGlyph,
  paintCat, paintPerson, paintWindow, paintBuilding, paintTree, paintBird,
  paintButterfly, paintSignBoard, paintReflectionStreaks,
} from './scene-primitives.js';

const LANTERN_COLOURS = ['#ff6b81', '#ffb84d', '#4ecdc4', '#ffd166', '#c3a6ff'];

export function paintScene(ctx, level, appliedDifferences, timeSeconds) {
  const has = (id) => appliedDifferences.has(id);
  if (level.id === 'harbor-dusk') paintHarborAtDusk(ctx, has, timeSeconds);
  else if (level.id === 'night-market') paintNightMarket(ctx, has, timeSeconds);
  else if (level.id === 'glasshouse-morning') paintGlasshouseMorning(ctx, has, timeSeconds);
  else paintRooftopMoonFestival(ctx, has, timeSeconds);
}

function paintHarborAtDusk(ctx, has, time) {
  paintVerticalGradient(ctx, 0, 0, 600, 500, [
    [0, '#2b2a5e'], [0.34, '#7a3b69'], [0.58, '#e0655a'], [0.72, '#f4a259'],
  ]);
  paintStars(ctx, 101, 70, 150);
  paintMoon(ctx, 500, 66, 27, { colour: '#ffe9bd' });
  paintCloud(ctx, 128, 62, 1, 'rgba(255,183,165,0.5)');
  paintCloud(ctx, 330, 42, 0.8, 'rgba(255,205,180,0.42)');
  paintCloud(ctx, 452, 128, 0.7, 'rgba(240,150,150,0.4)');
  // Distant headland and its tiny houses.
  ctx.fillStyle = '#4a3268';
  ctx.beginPath();
  ctx.moveTo(0, 300); ctx.quadraticCurveTo(150, 238, 320, 282);
  ctx.quadraticCurveTo(470, 316, 600, 288); ctx.lineTo(600, 360); ctx.lineTo(0, 360);
  ctx.closePath(); ctx.fill();
  // Quayside buildings, windows already lit.
  paintBuilding(ctx, 104, 352, 92, 138, '#5d4370', '#33254d', 11, { door: '#2e7d74' });
  paintBuilding(ctx, 202, 352, 78, 112, '#6e4a63', '#3a2a52', 12, { roofHeight: 38 });
  paintBuilding(ctx, 286, 352, 104, 152, '#54406e', '#2c2147', 13, { door: '#b84a5e' });
  paintBuilding(ctx, 396, 352, 84, 122, '#65486a', '#362851', 14, {});
  paintBuilding(ctx, 486, 352, 96, 142, '#503d66', '#2e2349', 15, { door: '#2e7d74' });
  // The rooftop cat sits over the second house — unless it has vanished.
  if (!has('roof-cat')) paintCat(ctx, 158, 196, 0.92, '#241d3d', { eyes: true, collar: true });
  paintTree(ctx, 96, 356, 0.72, ['#3f5a52', '#4d7263', '#5d8a72'], 21);
  paintTree(ctx, 592, 358, 0.8, ['#3f5a52', '#527a66', '#67907a'], 22);
  // Lighthouse on the point, lamp warm or cyan.
  ctx.fillStyle = '#3a2c55';
  ctx.beginPath();
  ctx.moveTo(18, 360); ctx.lineTo(52, 300); ctx.lineTo(104, 300); ctx.lineTo(128, 360);
  ctx.closePath(); ctx.fill();
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#f2e3c9' : '#c94f5e';
    const y = 168 + i * 27;
    const half = 17 + i * 2.2;
    ctx.beginPath();
    ctx.moveTo(74 - half, y + 27); ctx.lineTo(74 - half + 2, y);
    ctx.lineTo(74 + half - 2, y); ctx.lineTo(74 + half, y + 27);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#2b2440';
  ctx.fillRect(52, 158, 44, 10);
  const lampColour = has('lighthouse-lamp') ? '#57e6e0' : '#ffd166';
  const beam = ctx.createLinearGradient(74, 148, 300, 210);
  beam.addColorStop(0, has('lighthouse-lamp') ? 'rgba(87,230,224,0.34)' : 'rgba(255,209,102,0.34)');
  beam.addColorStop(1, 'rgba(255,209,102,0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(74, 140); ctx.lineTo(312, 196); ctx.lineTo(300, 238); ctx.lineTo(74, 158);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = lampColour;
  roundedRectPath(ctx, 60, 132, 28, 28, 5); ctx.fill();
  ctx.strokeStyle = '#2b2440'; ctx.lineWidth = 3;
  roundedRectPath(ctx, 60, 132, 28, 28, 5); ctx.stroke();
  ctx.fillStyle = '#2b2440';
  ctx.beginPath();
  ctx.moveTo(54, 132); ctx.lineTo(74, 112); ctx.lineTo(94, 132);
  ctx.closePath(); ctx.fill();
  paintWindow(ctx, 66, 222, 15, 20, true);
  // Lantern strings over the quay; one lantern may be missing.
  paintLanternString(ctx, 96, 118, 330, 92, 44, 7, LANTERN_COLOURS, { radius: 12 });
  paintLanternString(ctx, 330, 92, 584, 76, 40, 7, LANTERN_COLOURS, {
    radius: 12, skipIndex: has('string-lantern') ? 3 : -1,
  });
  // Water with the sunset broken into streaks.
  paintVerticalGradient(ctx, 0, 352, 600, 148, [[0, '#7a4470'], [0.4, '#4a3a6e'], [1, '#2b2a52']]);
  paintReflectionStreaks(ctx, 31, 0, 360, 600, 128, ['#ffb84d', '#ff8fa3', '#ffd166', '#8be9d8']);
  // Boats: a striped-sail fishing boat and a smaller one with a mast flag.
  paintFishingBoat(ctx, 332, 404, 1, has('sail-stripe') ? '#e0447c' : '#2e9d8f');
  paintFishingBoat(ctx, 478, 416, 0.72, '#f4a259');
  paintMastFlag(ctx, 478, 340, has('mast-flag'));
  paintFishingBoat(ctx, 168, 430, 0.58, '#7a6fd0');
  // Dock foreground: posts, crates, barrels, a fisher and gulls.
  ctx.fillStyle = '#3d2c46';
  ctx.fillRect(0, 458, 600, 42);
  ctx.fillStyle = 'rgba(255,210,160,0.14)';
  for (let x = 6; x < 600; x += 46) ctx.fillRect(x, 458, 3, 42);
  for (const x of [36, 150, 262, 540]) {
    ctx.fillStyle = '#2c2038';
    ctx.fillRect(x, 424, 11, 42);
    paintLantern(ctx, x + 5, 412, 10, '#ffb84d');
  }
  paintCrate(ctx, 66, 424, 40);
  paintCrate(ctx, 102, 434, 30);
  paintBarrel(ctx, 208, 426);
  paintBarrel(ctx, 238, 432);
  paintCrate(ctx, 566, 428, 34);
  paintPerson(ctx, 300, 402, 0.92, '#2e7d74', '#f4a259', { hatStyle: 'cap', scarf: '#ffd166' });
  paintPerson(ctx, 438, 406, 0.88, '#b84a5e', '#2e3350', { bag: '#ffd166' });
  paintBird(ctx, 236, 96, 0.62, '#f2e3c9', '#cbb8a0');
  paintBird(ctx, 272, 76, 0.5, '#f2e3c9', '#cbb8a0', { flip: true });
  paintCat(ctx, 492, 442, 0.8, '#191430', { eyes: true, flip: true });
  void time;
}

function paintFishingBoat(ctx, x, y, scale, stripeColour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#2b2440';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(0, -96); ctx.stroke();
  // Sail with its tell-tale stripe.
  ctx.fillStyle = '#fdf3da';
  ctx.beginPath();
  ctx.moveTo(3, -94); ctx.quadraticCurveTo(44, -52, 40, -6); ctx.lineTo(3, -6);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = stripeColour;
  ctx.beginPath();
  ctx.moveTo(3, -66); ctx.quadraticCurveTo(32, -48, 40, -32);
  ctx.lineTo(40, -12); ctx.quadraticCurveTo(24, -26, 3, -36);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.beginPath();
  ctx.moveTo(3, -66); ctx.quadraticCurveTo(32, -48, 40, -32);
  ctx.lineTo(40, -26); ctx.quadraticCurveTo(28, -42, 3, -58);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8d9b8';
  ctx.beginPath();
  ctx.moveTo(-3, -88); ctx.quadraticCurveTo(-34, -50, -30, -6); ctx.lineTo(-3, -6);
  ctx.closePath(); ctx.fill();
  // Hull with painted waterline.
  ctx.fillStyle = '#7a3b4f';
  ctx.beginPath();
  ctx.moveTo(-52, 2); ctx.lineTo(54, 2); ctx.lineTo(38, 26); ctx.lineTo(-34, 26);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2e9d8f';
  ctx.fillRect(-52, 2, 106, 6);
  ctx.fillStyle = '#ffd166';
  for (const px of [-28, -8, 12, 30]) {
    ctx.beginPath(); ctx.arc(px, 16, 3.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function paintMastFlag(ctx, x, y, flippedAndRed) {
  ctx.save();
  ctx.strokeStyle = '#2b2440';
  ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(x, y + 52); ctx.lineTo(x, y - 22); ctx.stroke();
  ctx.fillStyle = flippedAndRed ? '#e63950' : '#2e9d8f';
  ctx.beginPath();
  if (flippedAndRed) {
    ctx.moveTo(x, y - 22); ctx.lineTo(x - 34, y - 13); ctx.lineTo(x, y - 4);
  } else {
    ctx.moveTo(x, y - 22); ctx.lineTo(x + 34, y - 13); ctx.lineTo(x, y - 4);
  }
  ctx.closePath(); ctx.fill();
  paintGlyph(ctx, 'star', x + (flippedAndRed ? -13 : 13), y - 13, 6, '#fff7dd');
  ctx.restore();
}

function paintCrate(ctx, x, y, size) {
  ctx.save();
  ctx.fillStyle = '#8a5a3b';
  ctx.fillRect(x, y, size, size * 0.82);
  ctx.strokeStyle = '#5f3d26';
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 2, y + 2, size - 4, size * 0.82 - 4);
  ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + size, y + size * 0.82);
  ctx.moveTo(x + size, y); ctx.lineTo(x, y + size * 0.82);
  ctx.stroke();
  ctx.restore();
}

function paintBarrel(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = '#6e4a63';
  ctx.beginPath();
  ctx.ellipse(x + 14, y + 18, 15, 19, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3a2a52';
  ctx.lineWidth = 3;
  for (const dy of [6, 18, 30]) {
    ctx.beginPath();
    ctx.ellipse(x + 14, y + dy, 14.6, 4.6, 0, 0, Math.PI);
    ctx.stroke();
  }
  ctx.restore();
}

function paintNightMarket(ctx, has, time) {
  paintVerticalGradient(ctx, 0, 0, 600, 500, [
    [0, '#141a3d'], [0.45, '#27306b'], [0.75, '#3d3a75'], [1, '#2a2450'],
  ]);
  paintStars(ctx, 202, 110, 190);
  paintMoon(ctx, 76, 58, 24, { sleepyFace: true });
  paintCloud(ctx, 250, 48, 0.85, 'rgba(90,100,170,0.5)');
  paintCloud(ctx, 470, 36, 0.7, 'rgba(90,100,170,0.45)');
  // Rooftop silhouettes behind the stalls.
  paintBuilding(ctx, -18, 300, 120, 190, '#232a55', '#171d40', 41, { flatRoof: true });
  paintBuilding(ctx, 128, 300, 110, 220, '#28305e', '#1a2148', 42, {});
  paintBuilding(ctx, 368, 300, 112, 205, '#232a55', '#171d40', 43, {});
  paintBuilding(ctx, 502, 300, 118, 228, '#28305e', '#1a2148', 44, { flatRoof: true });
  // Bulb strings: one bulb may have gone dark.
  paintBulbString(ctx, 6, 128, 300, 96, 46, 11, has('string-bulb') ? -1 : -1);
  paintBulbString(ctx, 300, 96, 594, 70, 42, 11, has('string-bulb') ? 8 : -1);
  paintLanternString(ctx, 30, 168, 570, 150, 52, 9, LANTERN_COLOURS, { radius: 14 });
  // Three stalls with striped awnings and glyph signs.
  paintMarketStall(ctx, 34, 238, 168, ['#e63950', '#fdf3da'], has('sign-glyph') ? 'moon' : 'fish', '#ffd166');
  paintMarketStall(ctx, 216, 228, 168, has('awning-stripes') ? ['#2e9d8f', '#fdf3da'] : ['#f4a259', '#7a3b69'], 'star', '#ffd166');
  paintMarketStall(ctx, 398, 238, 168, ['#4a6fd0', '#fdf3da'], 'heart', '#ff8fa3');
  // Counter goods: jars, fruit piles, bread, bottles.
  paintJarRow(ctx, 48, 318, has('counter-jar') ? 2 : 3);
  paintFruitPile(ctx, 322, 398, has('fruit-pile') ? '#8e5bb5' : '#f4883a', has('fruit-pile') ? '#6d4390' : '#d96f26');
  paintFruitPile(ctx, 112, 402, '#c94f5e', '#a83a4a');
  paintFruitPile(ctx, 478, 402, '#ffd166', '#e0aa3e');
  paintBreadRow(ctx, 238, 322);
  paintBottleRow(ctx, 428, 316);
  // Street and its puddle reflections.
  paintVerticalGradient(ctx, 0, 418, 600, 82, [[0, '#332a5c'], [1, '#211c42']]);
  paintReflectionStreaks(ctx, 55, 0, 426, 600, 62, ['#ffb84d', '#ff8fa3', '#4ecdc4', '#ffd166']);
  // Shoppers, a stall-keeper, and the cat who may have slipped away.
  paintPerson(ctx, 198, 380, 1, '#2e7d74', '#e63950', { bag: '#ffd166', scarf: '#ff8fa3' });
  paintPerson(ctx, 398, 352, 1.02, '#7a3b69', has('shopper-hat') ? '#4ecdc4' : '#ffd166', { armUp: true, bag: '#4ecdc4' });
  paintPerson(ctx, 300, 300, 0.82, '#b84a5e', '#2e3350', { hatStyle: 'cap' });
  paintPerson(ctx, 66, 392, 0.9, '#4a6fd0', '#f4a259', { hatStyle: 'pointy' });
  if (!has('stall-cat')) paintCat(ctx, 556, 456, 0.95, '#241d3d', { eyes: true, collar: true });
  paintCat(ctx, 250, 448, 0.78, '#57406e', { eyes: true, flip: true });
  paintBicycle(ctx, 520, 372);
  paintCrate(ctx, 18, 440, 38);
  paintCrate(ctx, 356, 446, 34);
  void time;
}

function paintBulbString(ctx, x1, y1, x2, y2, sag, count, darkIndex) {
  ctx.save();
  ctx.strokeStyle = 'rgba(16,18,40,0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    const lit = i !== darkIndex;
    if (lit) {
      const glow = ctx.createRadialGradient(x, y + 8, 1, x, y + 8, 17);
      glow.addColorStop(0, 'rgba(255,220,140,0.75)');
      glow.addColorStop(1, 'rgba(255,220,140,0)');
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(x, y + 8, 17, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = lit ? '#ffe6a3' : '#454a73';
    ctx.beginPath(); ctx.arc(x, y + 8, 4.6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function paintMarketStall(ctx, x, topY, width, awningColours, signGlyph, glyphColour) {
  ctx.save();
  // Posts and counter.
  ctx.fillStyle = '#4a3226';
  ctx.fillRect(x + 6, topY + 30, 8, 150);
  ctx.fillRect(x + width - 14, topY + 30, 8, 150);
  ctx.fillStyle = '#6e4a3b';
  ctx.fillRect(x - 4, topY + 118, width + 8, 16);
  ctx.fillStyle = '#54382c';
  ctx.fillRect(x + 2, topY + 134, width - 4, 52);
  ctx.fillStyle = 'rgba(255,220,170,0.13)';
  for (let px = x + 14; px < x + width - 8; px += 26) ctx.fillRect(px, topY + 138, 3, 44);
  // Warm interior glow.
  const glow = ctx.createRadialGradient(x + width / 2, topY + 84, 8, x + width / 2, topY + 84, width * 0.62);
  glow.addColorStop(0, 'rgba(255,196,110,0.4)');
  glow.addColorStop(1, 'rgba(255,196,110,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x, topY + 26, width, 96);
  // Striped awning with a scalloped edge.
  const stripes = 7;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = awningColours[i % 2];
    const sx = x - 10 + (i * (width + 20)) / stripes;
    const sw = (width + 20) / stripes;
    ctx.beginPath();
    ctx.moveTo(sx, topY + 34);
    ctx.lineTo(sx + sw * 0.28, topY - 8);
    ctx.lineTo(sx + sw * 1.28, topY - 8);
    ctx.lineTo(sx + sw, topY + 34);
    ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.arc(sx + sw / 2, topY + 34, sw / 2, 0, Math.PI);
    ctx.fill();
  }
  paintSignBoard(ctx, x + width / 2 - 27, topY - 62, 54, 44, '#33254d', signGlyph, glyphColour);
  paintLantern(ctx, x + 22, topY + 58, 11, '#ffb84d');
  paintLantern(ctx, x + width - 22, topY + 58, 11, '#ff8fa3');
  ctx.restore();
}

function paintJarRow(ctx, x, y, jarCount) {
  const jarColours = ['#7fb069', '#e0aa3e', '#c94f5e'];
  for (let i = 0; i < jarCount; i++) {
    const jx = x + i * 44;
    ctx.save();
    ctx.fillStyle = 'rgba(220,240,235,0.85)';
    roundedRectPath(ctx, jx, y, 32, 40, 7);
    ctx.fill();
    ctx.fillStyle = jarColours[i % jarColours.length];
    roundedRectPath(ctx, jx + 4, y + 12, 24, 24, 5);
    ctx.fill();
    ctx.fillStyle = '#5b3a29';
    ctx.fillRect(jx + 3, y - 6, 26, 8);
    ctx.restore();
  }
  // A fourth spot stays as a pale ring on the counter when a jar is gone.
  if (jarCount < 3) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255,240,210,0.5)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(x + 2 * 44 + 16, y + 38, 15, 4.5, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

function paintFruitPile(ctx, x, y, colour, shade) {
  ctx.save();
  ctx.fillStyle = '#8a5a3b';
  ctx.beginPath();
  ctx.moveTo(x - 42, y + 8); ctx.lineTo(x + 42, y + 8);
  ctx.lineTo(x + 32, y + 30); ctx.lineTo(x - 32, y + 30);
  ctx.closePath(); ctx.fill();
  const rows = [[-26, 0], [-9, 0], [9, 0], [26, 0], [-17, -14], [0, -15], [17, -14], [0, -28]];
  rows.forEach(([dx, dy], index) => {
    ctx.fillStyle = index % 3 === 2 ? shade : colour;
    ctx.beginPath(); ctx.arc(x + dx, y + dy, 10.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath(); ctx.arc(x + dx - 3.4, y + dy - 3.6, 3, 0, Math.PI * 2); ctx.fill();
  });
  ctx.restore();
}

function paintBreadRow(ctx, x, y) {
  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.fillStyle = i % 2 ? '#d99a55' : '#e8b06a';
    ctx.beginPath();
    ctx.ellipse(x + i * 36, y + 22, 16, 10, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#b97c3e';
    ctx.lineWidth = 2.2;
    for (const dx of [-7, 0, 7]) {
      ctx.beginPath();
      ctx.moveTo(x + i * 36 + dx - 3, y + 15);
      ctx.lineTo(x + i * 36 + dx + 3, y + 21);
      ctx.stroke();
    }
    ctx.restore();
  }
}

function paintBottleRow(ctx, x, y) {
  const colours = ['#2e9d8f', '#e0aa3e', '#c94f5e', '#4a6fd0'];
  colours.forEach((colour, i) => {
    const bx = x + i * 30;
    ctx.save();
    ctx.fillStyle = colour;
    roundedRectPath(ctx, bx, y + 8, 17, 34, 5);
    ctx.fill();
    ctx.fillRect(bx + 5, y - 6, 7, 16);
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.fillRect(bx + 3, y + 12, 3.4, 24);
    ctx.restore();
  });
}

function paintBicycle(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = '#d9d4e8';
  ctx.lineWidth = 3.4;
  for (const dx of [-30, 30]) {
    ctx.beginPath(); ctx.arc(x + dx, y + 34, 19, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 1.4;
    for (let s = 0; s < 6; s++) {
      const a = (s * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(x + dx, y + 34);
      ctx.lineTo(x + dx + Math.cos(a) * 18, y + 34 + Math.sin(a) * 18);
      ctx.stroke();
    }
    ctx.lineWidth = 3.4;
  }
  ctx.strokeStyle = '#e63950';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x - 30, y + 34); ctx.lineTo(x - 4, y + 6); ctx.lineTo(x + 30, y + 34);
  ctx.moveTo(x - 4, y + 6); ctx.lineTo(x + 2, y + 34); ctx.lineTo(x - 30, y + 34);
  ctx.moveTo(x + 30, y + 34); ctx.lineTo(x + 24, y + 2);
  ctx.stroke();
  ctx.strokeStyle = '#d9d4e8';
  ctx.beginPath(); ctx.moveTo(x + 16, y); ctx.lineTo(x + 32, y - 2); ctx.stroke();
  ctx.fillStyle = '#5b3a29';
  ctx.fillRect(x - 14, y + 1, 17, 5);
  // Basket with flowers.
  ctx.fillStyle = '#8a5a3b';
  ctx.beginPath();
  ctx.moveTo(x + 30, y + 6); ctx.lineTo(x + 52, y + 6);
  ctx.lineTo(x + 48, y + 24); ctx.lineTo(x + 34, y + 24);
  ctx.closePath(); ctx.fill();
  for (const [dx, colour] of [[34, '#ff8fa3'], [42, '#ffd166'], [49, '#c3a6ff']]) {
    ctx.fillStyle = colour;
    ctx.beginPath(); ctx.arc(x + dx, y + 3, 5.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function paintGlasshouseMorning(ctx, has, time) {
  paintVerticalGradient(ctx, 0, 0, 600, 500, [
    [0, '#bfe3d8'], [0.4, '#e6f2d8'], [0.72, '#f7ecc8'], [1, '#e8d9ae'],
  ]);
  // Sunbeams through the glass.
  ctx.save();
  ctx.fillStyle = 'rgba(255,244,190,0.34)';
  for (const [x, width] of [[70, 90], [250, 130], [450, 100]]) {
    ctx.beginPath();
    ctx.moveTo(x, 0); ctx.lineTo(x + width, 0);
    ctx.lineTo(x + width + 130, 500); ctx.lineTo(x + 60, 500);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  // Arched glass panes and their iron ribs.
  ctx.strokeStyle = 'rgba(58,94,86,0.55)';
  ctx.lineWidth = 4;
  for (let i = 0; i < 5; i++) {
    const x = 24 + i * 138;
    ctx.beginPath();
    ctx.moveTo(x, 500); ctx.lineTo(x, 170);
    ctx.quadraticCurveTo(x, 40, x + 69, 30);
    ctx.quadraticCurveTo(x + 138, 40, x + 138, 170);
    ctx.lineTo(x + 138, 500);
    ctx.stroke();
  }
  ctx.lineWidth = 2.4;
  for (const y of [150, 260, 370]) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(600, y); ctx.stroke();
  }
  paintCloud(ctx, 120, 66, 0.8, 'rgba(255,255,255,0.65)');
  paintCloud(ctx, 480, 52, 0.65, 'rgba(255,255,255,0.55)');
  // Wall clock between the arches; its hands may tell another time.
  paintWallClock(ctx, 300, 104, has('wall-clock'));
  // Hanging plants from the ribs.
  paintHangingPlant(ctx, 120, 128, '#c96f4a');
  paintHangingPlant(ctx, 522, 196, has('hanging-pot') ? '#2e9d8f' : '#c94f5e');
  paintHangingPlant(ctx, 430, 108, '#7a6fd0');
  // Back shelf of little pots.
  ctx.fillStyle = '#7a5a3f';
  ctx.fillRect(30, 262, 540, 9);
  const shelfColours = ['#c96f4a', '#2e9d8f', '#e0aa3e', '#c94f5e', '#7a6fd0', '#7fb069'];
  for (let i = 0; i < 9; i++) {
    paintPottedPlant(ctx, 62 + i * 60, 262, 0.62, shelfColours[i % shelfColours.length], 60 + i);
  }
  // Big monstera on the left; one leaf may be missing.
  paintMonstera(ctx, 84, 356, has('monstera-leaf'));
  paintMonstera(ctx, 540, 366, false);
  // Branch with a bird that may have flown.
  ctx.strokeStyle = '#5f4630';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(120, 196); ctx.quadraticCurveTo(190, 168, 262, 178);
  ctx.stroke();
  for (const [lx, ly] of [[150, 176], [205, 164], [246, 170]]) {
    paintLeaf(ctx, lx, ly, 17, -0.7, '#5d9c6e');
    paintLeaf(ctx, lx + 12, ly + 8, 14, 0.6, '#74b584');
  }
  if (!has('branch-bird')) paintBird(ctx, 188, 152, 0.95, '#4a9db5', '#2e7d9d');
  paintBird(ctx, 492, 268, 0.7, '#e8a13a', '#c97e26', { flip: true });
  // Fountain in the middle; its arc of water may be gone.
  paintFountain(ctx, 362, 392, !has('fountain-arc'));
  // Flower beds and the one big bloom.
  paintFlowerBed(ctx, 36, 452, 210, 71);
  paintFlowerBed(ctx, 404, 458, 176, 72);
  paintBigFlower(ctx, 118, 302, has('big-flower') ? '#ffd166' : '#ff8fa3');
  paintBigFlower(ctx, 470, 330, '#c3a6ff');
  paintBigFlower(ctx, 222, 348, '#ff9f68');
  // Stone path.
  ctx.fillStyle = '#d8c9a3';
  ctx.beginPath();
  ctx.moveTo(268, 500); ctx.lineTo(318, 410); ctx.lineTo(352, 410); ctx.lineTo(420, 500);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(140,118,80,0.4)';
  for (const [x, y, w] of [[312, 432, 34], [300, 458, 48], [292, 486, 62]]) {
    ctx.beginPath(); ctx.ellipse(x + w / 2, y, w / 2, 7, 0, 0, Math.PI * 2); ctx.fill();
  }
  // Foreground pots; one stripe may change, and the watering can may vanish.
  paintPottedPlant(ctx, 252, 470, 1, has('pot-stripe') ? '#2e9d8f' : '#c94f5e', 81, true);
  paintPottedPlant(ctx, 150, 478, 0.85, '#e0aa3e', 82);
  paintPottedPlant(ctx, 452, 476, 0.9, '#7a6fd0', 83);
  if (!has('watering-can')) paintWateringCan(ctx, 502, 424);
  if (has('butterfly')) paintButterfly(ctx, 458, 138, 1.05, '#ff9f68');
  paintButterfly(ctx, 168, 96, 0.8, '#8be9d8');
  paintCat(ctx, 330, 452, 0.85, '#8a5a3b', { eyes: true, collar: true });
  paintSignBoard(ctx, 30, 386, 52, 42, '#3a5e56', 'heart', '#ffd9e2');
  void time;
}

function paintWallClock(ctx, x, y, differentTime) {
  ctx.save();
  ctx.fillStyle = '#3a5e56';
  ctx.beginPath(); ctx.arc(x, y, 33, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fdf6e0';
  ctx.beginPath(); ctx.arc(x, y, 27, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3a5e56';
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * 21.5, y + Math.sin(a) * 21.5, i % 3 === 0 ? 2.6 : 1.5, 0, Math.PI * 2);
    ctx.fill();
  }
  const hourAngle = differentTime ? Math.PI * 0.72 : -Math.PI * 0.28;
  const minuteAngle = differentTime ? -Math.PI * 0.5 : Math.PI * 0.34;
  ctx.strokeStyle = '#2b2440';
  ctx.lineCap = 'round';
  ctx.lineWidth = 4.4;
  ctx.beginPath(); ctx.moveTo(x, y);
  ctx.lineTo(x + Math.cos(hourAngle) * 14, y + Math.sin(hourAngle) * 14); ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x, y);
  ctx.lineTo(x + Math.cos(minuteAngle) * 20, y + Math.sin(minuteAngle) * 20); ctx.stroke();
  ctx.fillStyle = '#c94f5e';
  ctx.beginPath(); ctx.arc(x, y, 3.4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function paintLeaf(ctx, x, y, size, angle, colour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(size * 0.75, -size * 0.62, size * 1.7, 0);
  ctx.quadraticCurveTo(size * 0.75, size * 0.62, 0, 0);
  ctx.fill();
  ctx.strokeStyle = 'rgba(30,70,45,0.5)';
  ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(2, 0); ctx.lineTo(size * 1.6, 0); ctx.stroke();
  ctx.restore();
}

function paintMonstera(ctx, x, baseY, missingLeaf) {
  ctx.save();
  ctx.strokeStyle = '#3f7a52';
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  const leaves = [
    [-38, -128, 30, -2.5], [6, -152, 34, -1.65], [42, -118, 28, -0.55],
    [-52, -78, 26, -2.9], [50, -66, 24, -0.2], [0, -96, 30, -1.5],
  ];
  leaves.forEach(([dx, dy, size, angle], index) => {
    if (missingLeaf && index === 0) return;
    ctx.beginPath();
    ctx.moveTo(x, baseY - 26);
    ctx.quadraticCurveTo(x + dx * 0.5, baseY + dy * 0.55, x + dx, baseY + dy);
    ctx.stroke();
    paintLeaf(ctx, x + dx, baseY + dy, size, angle, index % 2 ? '#4d9c66' : '#3c8a58');
  });
  ctx.fillStyle = '#b85c38';
  ctx.beginPath();
  ctx.moveTo(x - 30, baseY - 30); ctx.lineTo(x + 30, baseY - 30);
  ctx.lineTo(x + 23, baseY + 16); ctx.lineTo(x - 23, baseY + 16);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#9c4a2c';
  ctx.fillRect(x - 33, baseY - 38, 66, 11);
  ctx.restore();
}

function paintHangingPlant(ctx, x, y, potColour) {
  ctx.save();
  ctx.strokeStyle = 'rgba(58,94,86,0.8)';
  ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(x, y - 74); ctx.lineTo(x - 18, y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - 74); ctx.lineTo(x + 18, y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - 74); ctx.lineTo(x, y); ctx.stroke();
  ctx.fillStyle = potColour;
  ctx.beginPath();
  ctx.moveTo(x - 21, y); ctx.lineTo(x + 21, y);
  ctx.lineTo(x + 15, y + 26); ctx.lineTo(x - 15, y + 26);
  ctx.closePath(); ctx.fill();
  ctx.fillRect(x - 23, y - 6, 46, 8);
  for (let i = 0; i < 7; i++) {
    const angle = -Math.PI / 2 + (i - 3) * 0.42;
    paintLeaf(ctx, x, y - 4, 17, angle, i % 2 ? '#5d9c6e' : '#74b584');
  }
  ctx.strokeStyle = '#4d9c66';
  ctx.lineWidth = 2.6;
  for (const dx of [-16, 0, 16]) {
    ctx.beginPath();
    ctx.moveTo(x + dx, y + 20);
    ctx.quadraticCurveTo(x + dx + 6, y + 44, x + dx - 3, y + 62);
    ctx.stroke();
    paintLeaf(ctx, x + dx - 3, y + 58, 9, 1.2, '#74b584');
  }
  ctx.restore();
}

function paintPottedPlant(ctx, x, baseY, scale, potColour, seed, striped = false) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(scale, scale);
  const random = seededRandom(seed);
  for (let i = 0; i < 8; i++) {
    const angle = -Math.PI / 2 + (i - 3.5) * 0.34 + random() * 0.12;
    paintLeaf(ctx, 0, -34, 21 + random() * 9, angle, i % 2 ? '#5d9c6e' : '#3c8a58');
  }
  ctx.fillStyle = potColour;
  ctx.beginPath();
  ctx.moveTo(-24, -36); ctx.lineTo(24, -36); ctx.lineTo(18, 0); ctx.lineTo(-18, 0);
  ctx.closePath(); ctx.fill();
  ctx.fillRect(-27, -44, 54, 10);
  if (striped) {
    ctx.fillStyle = '#fdf3da';
    ctx.fillRect(-21.5, -22, 43, 7);
  }
  ctx.restore();
}

function paintFountain(ctx, x, baseY, withArc) {
  ctx.save();
  ctx.fillStyle = '#9db8ad';
  ctx.beginPath();
  ctx.ellipse(x, baseY, 66, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7fa89a';
  ctx.beginPath();
  ctx.ellipse(x, baseY - 5, 58, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#a8d8ea';
  ctx.beginPath();
  ctx.ellipse(x, baseY - 7, 52, 10.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8aa89c';
  ctx.fillRect(x - 7, baseY - 62, 14, 56);
  ctx.beginPath();
  ctx.ellipse(x, baseY - 62, 30, 8.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#a8d8ea';
  ctx.beginPath();
  ctx.ellipse(x, baseY - 65, 25, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8aa89c';
  ctx.beginPath(); ctx.arc(x, baseY - 78, 8, 0, Math.PI * 2); ctx.fill();
  if (withArc) {
    ctx.strokeStyle = 'rgba(110,190,225,0.9)';
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(x, baseY - 84);
      ctx.quadraticCurveTo(x + side * 34, baseY - 112, x + side * 46, baseY - 14);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, baseY - 84);
      ctx.quadraticCurveTo(x + side * 20, baseY - 104, x + side * 26, baseY - 66);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(168,216,234,0.95)';
    for (const [dx, dy] of [[-46, -12], [46, -12], [-26, -64], [26, -64], [0, -92]]) {
      ctx.beginPath(); ctx.arc(x + dx, baseY + dy, 3.2, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}

function paintFlowerBed(ctx, x, y, width, seed) {
  ctx.save();
  ctx.fillStyle = '#5d8a52';
  roundedRectPath(ctx, x, y, width, 40, 16);
  ctx.fill();
  const random = seededRandom(seed);
  const colours = ['#ff8fa3', '#ffd166', '#c3a6ff', '#ff9f68', '#fdf3da'];
  for (let i = 0; i < 34; i++) {
    const fx = x + 12 + random() * (width - 24);
    const fy = y + 8 + random() * 26;
    ctx.fillStyle = colours[i % colours.length];
    for (let petal = 0; petal < 5; petal++) {
      const a = (petal * Math.PI * 2) / 5;
      ctx.beginPath();
      ctx.arc(fx + Math.cos(a) * 4, fy + Math.sin(a) * 4, 3.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#f4a259';
    ctx.beginPath(); ctx.arc(fx, fy, 2.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function paintBigFlower(ctx, x, y, petalColour) {
  ctx.save();
  ctx.strokeStyle = '#3c8a58';
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y + 74);
  ctx.quadraticCurveTo(x + 8, y + 36, x, y + 8);
  ctx.stroke();
  paintLeaf(ctx, x + 2, y + 52, 18, 0.25, '#5d9c6e');
  paintLeaf(ctx, x, y + 64, 15, Math.PI - 0.3, '#74b584');
  ctx.fillStyle = petalColour;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI * 2) / 8;
    ctx.beginPath();
    ctx.ellipse(x + Math.cos(a) * 17, y + Math.sin(a) * 17, 13, 8.5, a, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#8a5a2b';
  ctx.beginPath(); ctx.arc(x, y, 10.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#a8743a';
  for (const [dx, dy] of [[-4, -3], [4, -4], [0, 4], [-5, 4], [5, 3]]) {
    ctx.beginPath(); ctx.arc(x + dx, y + dy, 2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function paintWateringCan(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = '#2e9d8f';
  roundedRectPath(ctx, x - 24, y - 6, 46, 36, 8);
  ctx.fill();
  ctx.fillStyle = '#238276';
  ctx.fillRect(x - 24, y + 16, 46, 6);
  ctx.strokeStyle = '#238276';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 22, y + 4);
  ctx.quadraticCurveTo(x - 46, y - 8, x - 52, y - 24);
  ctx.stroke();
  ctx.fillStyle = '#238276';
  ctx.beginPath();
  ctx.ellipse(x - 54, y - 26, 9, 5.5, -0.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2e9d8f';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x + 2, y - 8, 17, Math.PI, 0);
  ctx.stroke();
  paintGlyph(ctx, 'star', x - 1, y + 10, 8, '#fdf3da');
  ctx.restore();
}

function paintRooftopMoonFestival(ctx, has, time) {
  paintVerticalGradient(ctx, 0, 0, 600, 500, [
    [0, '#101736'], [0.5, '#232a5e'], [0.82, '#3a3470'], [1, '#2a2450'],
  ]);
  paintStars(ctx, 303, 150, 300);
  paintMoon(ctx, 300, 78, 47, { sleepyFace: true, extraCrater: has('moon-crater') });
  paintCloud(ctx, 96, 150, 0.75, 'rgba(80,90,160,0.5)');
  paintCloud(ctx, 512, 168, 0.85, 'rgba(80,90,160,0.45)');
  // Fireworks; one star of the right burst may be out.
  paintFirework(ctx, 508, 96, '#ff8fa3', has('firework-star'));
  paintFirework(ctx, 84, 64, '#8be9d8', false);
  // Kite with a bowed tail; the bows may be gone.
  paintKite(ctx, 118, 104, !has('kite-bows'));
  // Far rooftops.
  paintBuilding(ctx, -24, 420, 150, 170, '#2c3266', '#1c2148', 91, { flatRoof: true });
  paintBuilding(ctx, 452, 420, 170, 185, '#2c3266', '#1c2148', 92, {});
  // Chimney with curling smoke that may have stopped.
  ctx.fillStyle = '#4a3a63';
  ctx.fillRect(196, 206, 34, 66);
  ctx.fillStyle = '#5d4a75';
  ctx.fillRect(190, 198, 46, 12);
  if (!has('chimney-smoke')) {
    ctx.save();
    ctx.strokeStyle = 'rgba(220,222,245,0.75)';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(214, 192);
    ctx.bezierCurveTo(196, 168, 232, 156, 218, 130);
    ctx.bezierCurveTo(208, 110, 232, 102, 228, 84);
    ctx.stroke();
    ctx.restore();
  }
  // Antenna with its warning light, red or green.
  ctx.strokeStyle = '#c9c4e8';
  ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(332, 252); ctx.lineTo(332, 140); ctx.stroke();
  for (const [y, half] of [[162, 30], [186, 24], [210, 18]]) {
    ctx.beginPath(); ctx.moveTo(332 - half, y); ctx.lineTo(332 + half, y); ctx.stroke();
  }
  const antennaColour = has('antenna-light') ? '#57e68a' : '#ff4757';
  const antennaGlow = ctx.createRadialGradient(332, 148, 1, 332, 148, 20);
  antennaGlow.addColorStop(0, antennaColour);
  antennaGlow.addColorStop(1, 'rgba(255,71,87,0)');
  ctx.fillStyle = antennaGlow;
  ctx.beginPath(); ctx.arc(332, 148, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = antennaColour;
  ctx.beginPath(); ctx.arc(332, 148, 5.4, 0, Math.PI * 2); ctx.fill();
  // Laundry line between rooftops; one shirt may change colour.
  paintLaundryLine(ctx, 356, 222, 540, 206, has('laundry-shirt'));
  paintBunting(ctx, 24, 252, 300, 226, 40, ['#ff6b81', '#ffd166', '#4ecdc4', '#c3a6ff'], 4, has('banner-glyph') ? 'heart' : 'star');
  paintLanternString(ctx, 300, 226, 586, 262, 42, 8, LANTERN_COLOURS, { radius: 12 });
  // Near rooftops with dormers, curtains and the festival banner.
  paintRooftopHouse(ctx, 18, 500, 210, 168, '#3d3468', '#262050', 93, has('window-curtain') ? '#9b6dd6' : '#ffd166');
  paintRooftopHouse(ctx, 238, 500, 196, 138, '#463a70', '#2a2354', 94, '#ff8fa3');
  paintRooftopHouse(ctx, 444, 500, 178, 178, '#3d3468', '#262050', 95, '#8be9d8');
  paintSignBoard(ctx, 356, 330, 54, 44, '#33254d', has('banner-glyph') ? 'heart' : 'moon', '#ffd166');
  // Telescope on the left roof, swung to a new star or not.
  paintTelescope(ctx, 98, 356, has('telescope'));
  // Rooftop cat and pigeons along the ridge.
  if (!has('rooftop-cat')) paintCat(ctx, 278, 330, 0.9, '#14102c', { eyes: true, collar: true });
  paintPigeon(ctx, 486, 304);
  if (!has('roof-pigeon')) paintPigeon(ctx, 522, 302);
  paintPigeon(ctx, 556, 306);
  paintCat(ctx, 560, 452, 0.82, '#191430', { eyes: true, flip: true });
  paintPerson(ctx, 196, 438, 0.95, '#b84a5e', '#ffd166', { armUp: true, scarf: '#4ecdc4' });
  paintPerson(ctx, 330, 446, 0.9, '#2e7d74', '#e63950', { bag: '#ffd166' });
  paintLantern(ctx, 140, 420, 13, '#ff6b81');
  paintLantern(ctx, 470, 428, 13, '#ffb84d');
  void time;
}

function paintFirework(ctx, x, y, colour, missingStar) {
  ctx.save();
  ctx.strokeStyle = colour;
  ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    if (missingStar && i === 2) continue;
    const a = (i * Math.PI * 2) / 12 + 0.2;
    const inner = 12;
    const outer = 34 + (i % 3) * 7;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * inner, y + Math.sin(a) * inner);
    ctx.lineTo(x + Math.cos(a) * outer, y + Math.sin(a) * outer);
    ctx.stroke();
    ctx.fillStyle = '#fff7dd';
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * (outer + 5), y + Math.sin(a) * (outer + 5), 2.8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#fff7dd';
  ctx.beginPath(); ctx.arc(x, y, 4.4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function paintKite(ctx, x, y, withBows) {
  ctx.save();
  ctx.strokeStyle = 'rgba(230,230,250,0.65)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(x, y + 34);
  ctx.quadraticCurveTo(x + 60, y + 110, x + 118, y + 168);
  ctx.stroke();
  ctx.fillStyle = '#e63950';
  ctx.beginPath();
  ctx.moveTo(x, y - 42); ctx.lineTo(x + 34, y); ctx.lineTo(x, y + 46); ctx.lineTo(x - 34, y);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd166';
  ctx.beginPath();
  ctx.moveTo(x, y - 42); ctx.lineTo(x + 34, y); ctx.lineTo(x, y);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#4ecdc4';
  ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x, y + 46); ctx.lineTo(x - 34, y);
  ctx.closePath(); ctx.fill();
  paintGlyph(ctx, 'star', x, y - 4, 10, '#fff7dd');
  // Tail with bows that may have been snipped away.
  ctx.strokeStyle = 'rgba(230,230,250,0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y + 46);
  ctx.quadraticCurveTo(x - 26, y + 96, x + 6, y + 140);
  ctx.stroke();
  if (withBows) {
    const bowColours = ['#ffd166', '#4ecdc4', '#ff8fa3', '#c3a6ff'];
    [[-12, 76], [-8, 102], [0, 126]].forEach(([dx, dy], index) => {
      ctx.fillStyle = bowColours[index % bowColours.length];
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(x + dx, y + dy);
        ctx.lineTo(x + dx + side * 15, y + dy - 8);
        ctx.lineTo(x + dx + side * 15, y + dy + 8);
        ctx.closePath(); ctx.fill();
      }
    });
  }
  ctx.restore();
}

function paintLaundryLine(ctx, x1, y1, x2, y2, shirtChanged) {
  ctx.save();
  ctx.strokeStyle = 'rgba(230,230,250,0.8)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 26, x2, y2);
  ctx.stroke();
  const garments = [
    { t: 0.14, colour: '#fdf3da', kind: 'sheet' },
    { t: 0.38, colour: shirtChanged ? '#57b8e6' : '#ff8fa3', kind: 'shirt' },
    { t: 0.62, colour: '#ffd166', kind: 'shirt' },
    { t: 0.85, colour: '#8be9d8', kind: 'sheet' },
  ];
  for (const garment of garments) {
    const t = garment.t;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + 26) + t * t * y2;
    ctx.fillStyle = garment.colour;
    if (garment.kind === 'shirt') {
      ctx.beginPath();
      ctx.moveTo(x - 17, y + 4); ctx.lineTo(x - 7, y - 3); ctx.lineTo(x + 7, y - 3);
      ctx.lineTo(x + 17, y + 4); ctx.lineTo(x + 12, y + 14); ctx.lineTo(x + 10, y + 10);
      ctx.lineTo(x + 10, y + 34); ctx.lineTo(x - 10, y + 34); ctx.lineTo(x - 10, y + 10);
      ctx.lineTo(x - 12, y + 14);
      ctx.closePath(); ctx.fill();
      paintGlyph(ctx, 'star', x, y + 18, 6, '#fff7dd');
    } else {
      roundedRectPath(ctx, x - 16, y, 32, 40, 3);
      ctx.fill();
      ctx.fillStyle = 'rgba(90,80,140,0.25)';
      ctx.fillRect(x - 16, y + 12, 32, 4);
      ctx.fillRect(x - 16, y + 26, 32, 4);
    }
    ctx.fillStyle = '#f4a259';
    ctx.fillRect(x - 12, y - 6, 4, 8);
    ctx.fillRect(x + 8, y - 6, 4, 8);
  }
  ctx.restore();
}

function paintRooftopHouse(ctx, x, baseY, width, height, wall, roof, seed, curtainColour) {
  ctx.save();
  ctx.fillStyle = wall;
  ctx.fillRect(x, baseY - height, width, height);
  ctx.fillStyle = roof;
  ctx.beginPath();
  ctx.moveTo(x - 10, baseY - height + 6);
  ctx.lineTo(x + width / 2, baseY - height - 44);
  ctx.lineTo(x + width + 10, baseY - height + 6);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,220,180,0.2)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 4; i++) {
    const t = i / 4;
    ctx.beginPath();
    ctx.moveTo(x - 10 + (width / 2 + 10) * t, baseY - height + 6 - 50 * t);
    ctx.lineTo(x + width + 10 - (width / 2 + 10) * t, baseY - height + 6 - 50 * t);
    ctx.stroke();
  }
  const random = seededRandom(seed);
  const columns = Math.max(2, Math.floor(width / 52));
  for (let row = 0; row < 2; row++) {
    for (let column = 0; column < columns; column++) {
      const wx = x + 18 + column * ((width - 36) / Math.max(1, columns - 0.4));
      const wy = baseY - height + 34 + row * 62;
      const isCurtainWindow = row === 0 && column === 1;
      paintWindow(ctx, wx, wy, 26, 36, random() > 0.25, '#241d42',
        isCurtainWindow ? curtainColour : (random() > 0.5 ? '#7a5a8e' : null));
    }
  }
  ctx.restore();
}

function paintTelescope(ctx, x, y, swung) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(swung ? -0.18 : -0.62);
  ctx.fillStyle = '#c9a24d';
  roundedRectPath(ctx, -8, -46, 17, 62, 6);
  ctx.fill();
  ctx.fillStyle = '#8a6d2b';
  ctx.fillRect(-11, -52, 23, 12);
  ctx.fillStyle = '#57b8e6';
  ctx.beginPath(); ctx.ellipse(0.5, -52, 8, 3.6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#6e5620';
  ctx.fillRect(-6, 14, 13, 10);
  ctx.restore();
  ctx.save();
  ctx.strokeStyle = '#4a3a2b';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (const dx of [-26, 0, 26]) {
    ctx.beginPath();
    ctx.moveTo(x, y + 14);
    ctx.lineTo(x + dx, y + 58);
    ctx.stroke();
  }
  ctx.fillStyle = '#33254d';
  ctx.beginPath(); ctx.arc(x, y + 12, 8, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function paintPigeon(ctx, x, y) {
  ctx.save();
  ctx.fillStyle = '#9aa3c7';
  ctx.beginPath();
  ctx.ellipse(x, y, 14, 9.5, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7c86b0';
  ctx.beginPath();
  ctx.ellipse(x - 2, y - 1, 9, 5.5, -0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5d9c8a';
  ctx.beginPath(); ctx.arc(x + 13, y - 8, 6.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f4a259';
  ctx.beginPath();
  ctx.moveTo(x + 18, y - 9); ctx.lineTo(x + 25, y - 6.5); ctx.lineTo(x + 18, y - 4.5);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#7c86b0';
  ctx.lineWidth = 4.4;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 12, y + 3); ctx.lineTo(x - 24, y + 8); ctx.stroke();
  ctx.strokeStyle = '#e07a5f';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x - 2, y + 9); ctx.lineTo(x - 2, y + 15); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 5, y + 8); ctx.lineTo(x + 5, y + 15); ctx.stroke();
  ctx.restore();
}
