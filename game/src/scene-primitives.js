// Shared brushwork for the twin scenes: seeded randomness so both panels
// agree star for star, plus the little inhabitants every scene reuses —
// lanterns, cats, shoppers, boats, stalls, birds and bunting. Each helper
// draws in scene coordinates (600 by 500) and takes its colours as data.

export function seededRandom(seed) {
  let state = seed >>> 0;
  return function nextRandom() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function roundedRectPath(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.arcTo(x + width, y, x + width, y + r, r);
  ctx.lineTo(x + width, y + height - r);
  ctx.arcTo(x + width, y + height, x + width - r, y + height, r);
  ctx.lineTo(x + r, y + height);
  ctx.arcTo(x, y + height, x, y + height - r, r);
  ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}

export function paintVerticalGradient(ctx, x, y, width, height, stops) {
  const gradient = ctx.createLinearGradient(x, y, x, y + height);
  for (const [offset, colour] of stops) gradient.addColorStop(offset, colour);
  ctx.fillStyle = gradient;
  ctx.fillRect(x, y, width, height);
}

export function paintStars(ctx, seed, count, maxY, colour = '#fff7dd') {
  const random = seededRandom(seed);
  ctx.save();
  for (let i = 0; i < count; i++) {
    const x = random() * 600;
    const y = random() * maxY;
    const size = 0.8 + random() * 1.9;
    ctx.globalAlpha = 0.35 + random() * 0.65;
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
    if (size > 2.1) {
      ctx.fillRect(x - size * 2.4, y - 0.6, size * 4.8, 1.2);
      ctx.fillRect(x - 0.6, y - size * 2.4, 1.2, size * 4.8);
    }
  }
  ctx.restore();
}

export function paintMoon(ctx, x, y, radius, options = {}) {
  ctx.save();
  const glow = ctx.createRadialGradient(x, y, radius * 0.4, x, y, radius * 2.6);
  glow.addColorStop(0, 'rgba(255,240,190,0.5)');
  glow.addColorStop(1, 'rgba(255,240,190,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, radius * 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = options.colour || '#f7e7b4';
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(214,188,120,0.55)';
  const craters = [[-0.35, -0.2, 0.16], [0.3, 0.34, 0.12], [0.42, -0.38, 0.09]];
  if (options.extraCrater) craters.push([-0.05, 0.08, 0.2]);
  for (const [dx, dy, dr] of craters) {
    ctx.beginPath();
    ctx.arc(x + dx * radius, y + dy * radius, dr * radius, 0, Math.PI * 2);
    ctx.fill();
  }
  if (options.sleepyFace) {
    ctx.strokeStyle = '#8a6d3b';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(x + side * radius * 0.34, y - radius * 0.08, radius * 0.13, Math.PI * 0.15, Math.PI * 0.85);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(x, y + radius * 0.3, radius * 0.16, Math.PI * 0.2, Math.PI * 0.8);
    ctx.stroke();
  }
  ctx.restore();
}

export function paintCloud(ctx, x, y, scale, colour) {
  ctx.save();
  ctx.fillStyle = colour;
  for (const [dx, dy, r] of [[0, 0, 26], [30, 4, 20], [-30, 6, 18], [8, -10, 19]]) {
    ctx.beginPath();
    ctx.ellipse(x + dx * scale, y + dy * scale, r * scale * 1.35, r * scale * 0.62, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function paintLantern(ctx, x, y, radius, colour, lit = true) {
  ctx.save();
  if (lit) {
    const glow = ctx.createRadialGradient(x, y, 2, x, y, radius * 2.7);
    glow.addColorStop(0, 'rgba(255,205,110,0.55)');
    glow.addColorStop(1, 'rgba(255,205,110,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, radius * 2.7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = lit ? colour : '#4a4e69';
  ctx.beginPath();
  ctx.ellipse(x, y, radius * 0.82, radius, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(70,30,20,0.45)';
  ctx.lineWidth = 1.4;
  for (const t of [-0.55, -0.28, 0, 0.28, 0.55]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(t) * radius * 0.82 + 1.5, radius, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#5b3a29';
  ctx.fillRect(x - radius * 0.34, y - radius - 3, radius * 0.68, 5);
  ctx.fillRect(x - radius * 0.34, y + radius - 2, radius * 0.68, 5);
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y + radius + 3);
  ctx.lineTo(x, y + radius + 11);
  ctx.stroke();
  ctx.restore();
}

export function paintLanternString(ctx, x1, y1, x2, y2, sag, count, colours, options = {}) {
  ctx.save();
  ctx.strokeStyle = 'rgba(30,24,48,0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  for (let i = 0; i < count; i++) {
    if (i === options.skipIndex) continue;
    const t = count === 1 ? 0.5 : i / (count - 1);
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    const colour = i === options.recolourIndex ? options.recolour : colours[i % colours.length];
    ctx.strokeStyle = 'rgba(30,24,48,0.8)';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y + 7);
    ctx.stroke();
    paintLantern(ctx, x, y + 7 + (options.radius || 13), options.radius || 13, colour, i !== options.darkIndex);
  }
  ctx.restore();
}

export function paintBunting(ctx, x1, y1, x2, y2, sag, colours, glyphIndex = -1, glyph = 'star') {
  ctx.save();
  ctx.strokeStyle = 'rgba(40,30,60,0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  const count = 9;
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    ctx.fillStyle = colours[i % colours.length];
    ctx.beginPath();
    ctx.moveTo(x - 13, y);
    ctx.lineTo(x + 13, y);
    ctx.lineTo(x, y + 26);
    ctx.closePath();
    ctx.fill();
    if (i === glyphIndex) paintGlyph(ctx, glyph, x, y + 9, 7, '#fff7dd');
  }
  ctx.restore();
}

export function paintGlyph(ctx, glyph, x, y, size, colour) {
  ctx.save();
  ctx.fillStyle = colour;
  ctx.strokeStyle = colour;
  if (glyph === 'star') {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const angle = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 === 0 ? size : size * 0.45;
      const px = x + Math.cos(angle) * r;
      const py = y + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  } else if (glyph === 'moon') {
    // A crescent drawn as one path, so it never erases what is beneath.
    ctx.beginPath();
    ctx.arc(x, y, size, Math.PI * 0.32, Math.PI * 1.68, false);
    ctx.quadraticCurveTo(x + size * 0.72, y, x + Math.cos(Math.PI * 0.32) * size, y + Math.sin(Math.PI * 0.32) * size);
    ctx.closePath();
    ctx.fill();
  } else if (glyph === 'fish') {
    ctx.beginPath();
    ctx.ellipse(x - size * 0.15, y, size * 0.95, size * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x + size * 0.7, y);
    ctx.lineTo(x + size * 1.25, y - size * 0.55);
    ctx.lineTo(x + size * 1.25, y + size * 0.55);
    ctx.closePath();
    ctx.fill();
  } else if (glyph === 'heart') {
    ctx.beginPath();
    ctx.moveTo(x, y + size * 0.85);
    ctx.bezierCurveTo(x - size * 1.3, y, x - size * 0.7, y - size, x, y - size * 0.35);
    ctx.bezierCurveTo(x + size * 0.7, y - size, x + size * 1.3, y, x, y + size * 0.85);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.arc(x, y, size * 0.7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function paintCat(ctx, x, y, scale, colour, options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale((options.flip ? -1 : 1) * scale, scale);
  ctx.fillStyle = colour;
  // Tail curling up behind the body.
  ctx.strokeStyle = colour;
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-14, 2);
  ctx.quadraticCurveTo(-26, -8, -20, options.tailDown ? 6 : -24);
  ctx.stroke();
  // Sitting body, haunch and chest.
  ctx.beginPath();
  ctx.ellipse(0, 0, 15, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(-8, 12, 12, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  // Head with ears.
  ctx.beginPath();
  ctx.arc(4, -20, 11, 0, Math.PI * 2);
  ctx.fill();
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(4 + side * 9, -27);
    ctx.lineTo(4 + side * 11, -38);
    ctx.lineTo(4 + side * 2, -30);
    ctx.closePath();
    ctx.fill();
  }
  // Front paws.
  ctx.fillRect(2, 6, 5, 13);
  ctx.fillRect(9, 6, 5, 13);
  if (options.eyes) {
    ctx.fillStyle = '#ffd166';
    ctx.beginPath(); ctx.arc(0, -21, 1.9, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(8, -21, 1.9, 0, Math.PI * 2); ctx.fill();
  }
  if (options.collar) {
    ctx.strokeStyle = '#ff6b81';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.arc(4, -13, 9, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
  }
  ctx.restore();
}

export function paintPerson(ctx, x, y, scale, coat, hatColour, options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  // Legs and shoes.
  ctx.fillStyle = options.trousers || '#2e3350';
  ctx.fillRect(-8, 26, 6.5, 24);
  ctx.fillRect(2, 26, 6.5, 24);
  ctx.fillStyle = '#1d1f33';
  ctx.fillRect(-10, 48, 10, 4.5);
  ctx.fillRect(1, 48, 10, 4.5);
  // Coat with a belt line.
  ctx.fillStyle = coat;
  roundedRectPath(ctx, -13, -8, 26, 38, 8);
  ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.fillRect(-13, 14, 26, 4);
  // Arms, one carrying a shopping bag.
  ctx.strokeStyle = coat;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-11, -2); ctx.lineTo(-19, 20); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(11, -2); ctx.lineTo(19, options.armUp ? -14 : 20); ctx.stroke();
  if (options.bag) {
    ctx.fillStyle = options.bag;
    roundedRectPath(ctx, 13, 18, 15, 18, 3);
    ctx.fill();
    ctx.strokeStyle = '#5b3a29';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(20.5, 18, 5, Math.PI, 0); ctx.stroke();
  }
  // Head and hat.
  ctx.fillStyle = options.skin || '#f2c29b';
  ctx.beginPath();
  ctx.arc(0, -19, 10.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = hatColour;
  if (options.hatStyle === 'cap') {
    ctx.beginPath();
    ctx.arc(0, -22, 11, Math.PI, 0);
    ctx.fill();
    ctx.fillRect(4, -24, 15, 4);
  } else if (options.hatStyle === 'pointy') {
    ctx.beginPath();
    ctx.moveTo(-12, -24); ctx.lineTo(2, -46); ctx.lineTo(12, -24);
    ctx.closePath(); ctx.fill();
    ctx.fillRect(-15, -26, 30, 4.5);
  } else {
    ctx.fillRect(-15, -27, 30, 4.5);
    roundedRectPath(ctx, -9, -40, 18, 14, 4);
    ctx.fill();
  }
  if (options.scarf) {
    ctx.fillStyle = options.scarf;
    roundedRectPath(ctx, -9, -11, 18, 7, 3);
    ctx.fill();
    ctx.fillRect(4, -6, 6, 15);
  }
  ctx.restore();
}

export function paintWindow(ctx, x, y, width, height, lit, frameColour = '#2b2440', curtain = null) {
  ctx.save();
  ctx.fillStyle = frameColour;
  ctx.fillRect(x - 2.5, y - 2.5, width + 5, height + 5);
  ctx.fillStyle = lit ? '#ffd98a' : '#39406e';
  ctx.fillRect(x, y, width, height);
  if (curtain) {
    ctx.fillStyle = curtain;
    ctx.fillRect(x, y, width * 0.34, height);
    ctx.fillRect(x + width * 0.66, y, width * 0.34, height);
  }
  ctx.strokeStyle = frameColour;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + width / 2, y); ctx.lineTo(x + width / 2, y + height);
  ctx.moveTo(x, y + height / 2); ctx.lineTo(x + width, y + height / 2);
  ctx.stroke();
  ctx.restore();
}

export function paintBuilding(ctx, x, baseY, width, height, wall, roof, seed, options = {}) {
  ctx.save();
  ctx.fillStyle = wall;
  ctx.fillRect(x, baseY - height, width, height);
  ctx.fillStyle = 'rgba(255,255,255,0.07)';
  ctx.fillRect(x, baseY - height, width * 0.16, height);
  // Roof: pitched or flat with a parapet.
  ctx.fillStyle = roof;
  if (options.flatRoof) {
    ctx.fillRect(x - 4, baseY - height - 8, width + 8, 10);
  } else {
    ctx.beginPath();
    ctx.moveTo(x - 7, baseY - height + 2);
    ctx.lineTo(x + width / 2, baseY - height - (options.roofHeight || 30));
    ctx.lineTo(x + width + 7, baseY - height + 2);
    ctx.closePath();
    ctx.fill();
  }
  const random = seededRandom(seed);
  const columns = Math.max(1, Math.floor(width / 34));
  const rows = Math.max(1, Math.floor(height / 46));
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const wx = x + 10 + column * ((width - 20) / Math.max(1, columns - 0.35));
      const wy = baseY - height + 16 + row * 44;
      if (wy + 26 > baseY - 6) continue;
      paintWindow(ctx, wx, wy, 17, 24, random() > 0.42);
    }
  }
  if (options.door) {
    ctx.fillStyle = options.door;
    roundedRectPath(ctx, x + width / 2 - 13, baseY - 44, 26, 44, 10);
    ctx.fill();
    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    ctx.arc(x + width / 2 + 7, baseY - 22, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function paintTree(ctx, x, baseY, scale, leafColours, seed) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#4a3226';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(3, -42, -2, -78); ctx.stroke();
  ctx.lineWidth = 5.5;
  ctx.beginPath(); ctx.moveTo(-1, -52); ctx.quadraticCurveTo(-24, -70, -34, -92); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -62); ctx.quadraticCurveTo(24, -76, 34, -98); ctx.stroke();
  const random = seededRandom(seed);
  for (let i = 0; i < 26; i++) {
    const angle = random() * Math.PI * 2;
    const distance = random() * 42;
    const lx = Math.cos(angle) * distance;
    const ly = -104 + Math.sin(angle) * distance * 0.62;
    ctx.fillStyle = leafColours[i % leafColours.length];
    ctx.beginPath();
    ctx.arc(lx, ly, 13 + random() * 13, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function paintBird(ctx, x, y, scale, body, wing, options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale((options.flip ? -1 : 1) * scale, scale);
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.ellipse(0, 0, 15, 10, -0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(13, -8, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f4a259';
  ctx.beginPath();
  ctx.moveTo(19, -9); ctx.lineTo(28, -6); ctx.lineTo(19, -3.5);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = wing;
  ctx.beginPath();
  ctx.ellipse(-2, -1, 10, 6, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = body;
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-13, 3); ctx.lineTo(-25, 9); ctx.stroke();
  ctx.fillStyle = '#1d1f33';
  ctx.beginPath(); ctx.arc(15, -10, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a6d3b';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-2, 9); ctx.lineTo(-2, 15); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(5, 8); ctx.lineTo(5, 15); ctx.stroke();
  ctx.restore();
}

export function paintButterfly(ctx, x, y, scale, wingColour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = wingColour;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(side * 11, -7, 12, 8, side * -0.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(side * 9, 6, 9, 6.5, side * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#fff3d6';
  for (const [dx, dy] of [[-13, -9], [13, -9], [-9, 6], [9, 6]]) {
    ctx.beginPath(); ctx.arc(dx, dy, 2.6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#2e3350';
  ctx.beginPath();
  ctx.ellipse(0, 0, 3.2, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2e3350';
  ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(0, -10); ctx.quadraticCurveTo(-7, -18, -11, -19); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -10); ctx.quadraticCurveTo(7, -18, 11, -19); ctx.stroke();
  ctx.restore();
}

export function paintSignBoard(ctx, x, y, width, height, board, glyph, glyphColour) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  roundedRectPath(ctx, x + 3, y + 4, width, height, 7);
  ctx.fill();
  ctx.fillStyle = board;
  roundedRectPath(ctx, x, y, width, height, 7);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,243,214,0.75)';
  ctx.lineWidth = 2.4;
  roundedRectPath(ctx, x + 4, y + 4, width - 8, height - 8, 5);
  ctx.stroke();
  paintGlyph(ctx, glyph, x + width / 2, y + height / 2, Math.min(width, height) * 0.27, glyphColour);
  ctx.restore();
}

export function paintReflectionStreaks(ctx, seed, x, y, width, height, colours) {
  const random = seededRandom(seed);
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < 70; i++) {
    const sx = x + random() * width;
    const sy = y + random() * height;
    const length = 9 + random() * 34;
    ctx.strokeStyle = colours[i % colours.length];
    ctx.globalAlpha = 0.16 + random() * 0.4;
    ctx.lineWidth = 2 + random() * 2.4;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + length, sy);
    ctx.stroke();
  }
  ctx.restore();
}
