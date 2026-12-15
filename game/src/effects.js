// Short-lived celebration and feedback effects: sparkle bursts where a
// difference was found, a fading cross where a click missed, confetti for
// a cleared scene, and the screen shake that sells a wrong guess. Effects
// live in screen coordinates and age with the frame clock.

const SPARKLE_COLOURS = ['#ffd166', '#ff8fa3', '#8be9d8', '#fff3d6', '#c3a6ff'];
const CONFETTI_COLOURS = ['#ffd166', '#ff6b81', '#4ecdc4', '#a78bfa', '#f9f871', '#ff9f68'];

export function createEffects() {
  return { sparkles: [], crosses: [], confetti: [], shakeUntil: 0, shakeStrength: 0 };
}

export function burstSparklesAt(effects, x, y, now, count = 22) {
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + (i % 5) * 0.13;
    const speed = 55 + (i % 7) * 22;
    effects.sparkles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 34,
      born: now,
      life: 0.75,
      size: 2.4 + (i % 4),
      colour: SPARKLE_COLOURS[i % SPARKLE_COLOURS.length],
    });
  }
}

export function markWrongCross(effects, x, y, now) {
  effects.crosses.push({ x, y, born: now, life: 0.85 });
  effects.shakeUntil = now + 0.32;
  effects.shakeStrength = 7;
}

export function launchConfetti(effects, width, now, count = 130) {
  for (let i = 0; i < count; i++) {
    effects.confetti.push({
      x: (i * 97.31) % width,
      y: -24 - (i % 11) * 26,
      vx: ((i * 37) % 61) - 30,
      vy: 92 + (i % 9) * 17,
      spin: (i % 13) * 0.55,
      born: now,
      life: 3.4,
      size: 6 + (i % 5) * 2,
      colour: CONFETTI_COLOURS[i % CONFETTI_COLOURS.length],
    });
  }
}

export function seedFrozenConfetti(effects, width, height, now) {
  // A still arrangement for staged screenshots: confetti mid-fall, fixed.
  for (let i = 0; i < 90; i++) {
    effects.confetti.push({
      x: (i * 137.5) % width,
      y: (i * 89.7) % (height * 0.72),
      vx: 0, vy: 0, spin: (i % 9) * 0.7,
      born: now - 0.4, life: 99,
      size: 6 + (i % 5) * 2,
      colour: CONFETTI_COLOURS[i % CONFETTI_COLOURS.length],
    });
  }
}

export function currentShakeOffset(effects, now) {
  if (now >= effects.shakeUntil) return { x: 0, y: 0 };
  const remaining = (effects.shakeUntil - now) / 0.32;
  const wobble = Math.sin(now * 95) * effects.shakeStrength * remaining;
  return { x: wobble, y: wobble * 0.45 };
}

export function drawEffects(ctx, effects, now, deltaSeconds) {
  effects.sparkles = effects.sparkles.filter((s) => now - s.born < s.life);
  for (const s of effects.sparkles) {
    const age = now - s.born;
    s.x += s.vx * deltaSeconds;
    s.y += s.vy * deltaSeconds;
    s.vy += 190 * deltaSeconds;
    const fade = 1 - age / s.life;
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.fillStyle = s.colour;
    ctx.translate(s.x, s.y);
    ctx.rotate(age * 5);
    ctx.fillRect(-s.size / 2, -s.size / 2, s.size, s.size * 0.42);
    ctx.fillRect(-s.size * 0.21, -s.size / 2, s.size * 0.42, s.size);
    ctx.restore();
  }

  effects.crosses = effects.crosses.filter((c) => now - c.born < c.life);
  for (const c of effects.crosses) {
    const age = now - c.born;
    const grow = 1 + age * 0.7;
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - age / c.life);
    ctx.strokeStyle = '#ff4757';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    const r = 13 * grow;
    ctx.beginPath();
    ctx.moveTo(c.x - r, c.y - r); ctx.lineTo(c.x + r, c.y + r);
    ctx.moveTo(c.x + r, c.y - r); ctx.lineTo(c.x - r, c.y + r);
    ctx.stroke();
    ctx.restore();
  }

  effects.confetti = effects.confetti.filter((p) => now - p.born < p.life);
  for (const p of effects.confetti) {
    if (p.vy !== 0) {
      p.x += (p.vx + Math.sin(now * 3 + p.spin) * 26) * deltaSeconds;
      p.y += p.vy * deltaSeconds;
      p.spin += deltaSeconds * 4;
    }
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.spin);
    ctx.fillStyle = p.colour;
    if (p.size % 3 === 0) {
      ctx.beginPath();
      ctx.arc(0, 0, p.size / 2.6, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    }
    ctx.restore();
  }
}
