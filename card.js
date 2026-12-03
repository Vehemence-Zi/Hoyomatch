/* =========================================
   HoyoMatch result card (used by results.js)
   Draws your result on a <canvas> so it can be downloaded as a PNG:
   your Path/Element, your matched character's portrait and profile,
   and why that character fits you.
   ========================================= */
window.HoyoCard = (function () {
  const W = 1080;
  const TOP = 120;      // header strip
  const BLOCK = 1480;   // one game's result
  const BOTTOM = 90;    // footer strip
  const PAD = 70;

  const THEMES = {
    starrail: { bg1: '#090A22', bg2: '#1D1352', glow: 'rgba(120, 90, 255, 0.5)', main: '#7FE9FF',
                head: '800 {s}px "Segoe UI", Roboto, sans-serif', kicker: 'YOUR PATH', game: 'HONKAI: STAR RAIL', panel: 'rgba(6, 8, 26, 0.72)' },
    genshin:  { bg1: '#140F08', bg2: '#3B2A10', glow: 'rgba(232, 194, 82, 0.38)', main: '#E8C252',
                head: '700 {s}px Cinzel, Georgia, serif', kicker: 'YOUR ELEMENT', game: 'GENSHIN IMPACT', panel: 'rgba(16, 12, 6, 0.72)' }
  };
  const ACCENTS = {
    destruction: '#FF5A5A', hunt: '#4FE3A8', erudition: '#6FB7FF', harmony: '#FFB547', nihility: '#B57CFF',
    preservation: '#5FA8FF', abundance: '#7BE07B', remembrance: '#8FD7FF', elation: '#FF6FD8',
    pyro: '#FF6A45', hydro: '#3FA9FF', anemo: '#5FE0C0', electro: '#B57CFF', dendro: '#9AD94A', cryo: '#9EE6FF', geo: '#F2B33D', multi: '#E8C252'
  };

  // ---------- small drawing helpers ----------
  function head(t, size) { return t.head.replace('{s}', size); }
  function body(size, weight, italic) { return (italic ? 'italic ' : '') + (weight || 400) + ' ' + size + 'px "Segoe UI", Roboto, sans-serif'; }

  function loadImage(src, cross) {
    return new Promise(function (resolve) {
      if (!src) { resolve(null); return; }
      const img = new Image();
      if (cross) img.crossOrigin = 'anonymous';
      img.onload = function () { resolve(img); };
      img.onerror = function () { resolve(null); };
      img.src = src;
    });
  }

  function wrap(ctx, text, maxWidth, maxLines) {
    const words = String(text).split(' ');
    const lines = [];
    let line = '';
    words.forEach(function (w) {
      const test = line ? line + ' ' + w : w;
      if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = w; }
      else line = test;
    });
    if (line) lines.push(line);
    if (maxLines && lines.length > maxLines) {
      const cut = lines.slice(0, maxLines);
      let last = cut[maxLines - 1];
      while (ctx.measureText(last + '…').width > maxWidth && last.includes(' ')) last = last.replace(/\s+\S*$/, '');
      cut[maxLines - 1] = last.replace(/[,.;:]$/, '') + '…';
      return cut;
    }
    return lines;
  }

  function text(ctx, str, x, y, font, color, align) {
    ctx.font = font; ctx.fillStyle = color; ctx.textAlign = align || 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillText(str, x, y);
  }

  function paragraph(ctx, str, x, y, maxWidth, lineHeight, font, color, maxLines) {
    ctx.font = font;
    const lines = wrap(ctx, str, maxWidth, maxLines);
    lines.forEach(function (l, i) { text(ctx, l, x, y + i * lineHeight, font, color); });
    return y + lines.length * lineHeight;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  function cutPanel(ctx, x, y, w, h, c) {
    ctx.beginPath();
    ctx.moveTo(x + c, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + h - c);
    ctx.lineTo(x + w - c, y + h); ctx.lineTo(x, y + h); ctx.lineTo(x, y + c); ctx.closePath();
  }

  function panelPath(ctx, game, x, y, w, h) {
    if (game === 'starrail') cutPanel(ctx, x, y, w, h, 22);
    else roundRect(ctx, x, y, w, h, 24);
  }

  function rng(seed) {
    return function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  }

  function kicker(ctx, str, x, y, color) {
    ctx.save();
    ctx.font = body(21, 800);
    if (ctx.letterSpacing !== undefined) ctx.letterSpacing = '3px';
    text(ctx, str, x, y, body(21, 800), color);
    ctx.restore();
  }

  // ---------- pieces of the card ----------
  function background(ctx, game, x, y, w, h, accent) {
    const t = THEMES[game];
    const g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, t.bg1); g.addColorStop(1, t.bg2);
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    [[0.85, 0.12, t.glow, 0.75], [0.1, 0.55, accent + '55', 0.6]].forEach(function (glow) {
      const r = ctx.createRadialGradient(x + w * glow[0], y + h * glow[1], 0, x + w * glow[0], y + h * glow[1], w * glow[3]);
      r.addColorStop(0, glow[2]); r.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = r; ctx.fillRect(x, y, w, h);
    });
    const rand = rng(game === 'starrail' ? 7 : 11);
    const count = game === 'starrail' ? 170 : 55;
    for (let i = 0; i < count; i++) {
      ctx.fillStyle = game === 'starrail' ? 'rgba(255,255,255,' + (0.15 + rand() * 0.6) + ')' : 'rgba(232,194,82,' + (0.12 + rand() * 0.4) + ')';
      ctx.beginPath(); ctx.arc(x + rand() * w, y + rand() * h, rand() * (game === 'starrail' ? 1.8 : 2.6) + 0.3, 0, Math.PI * 2); ctx.fill();
    }
    if (game === 'starrail') {
      // faint orbit arcs
      ctx.save(); ctx.strokeStyle = 'rgba(127, 233, 255, 0.12)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(x + w * 0.78, y + h * 0.2, 420, 150, -0.35, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(x + w * 0.78, y + h * 0.2, 300, 100, -0.35, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
  }

  function frame(ctx, game, x, y, w, h) {
    const t = THEMES[game];
    ctx.save();
    ctx.strokeStyle = t.main; ctx.lineWidth = 2; ctx.globalAlpha = 0.55;
    panelPath(ctx, game, x, y, w, h); ctx.stroke();
    if (game === 'genshin') {
      ctx.globalAlpha = 0.22; roundRect(ctx, x + 12, y + 12, w - 24, h - 24, 18); ctx.stroke();
      ctx.globalAlpha = 0.9; ctx.fillStyle = t.main;
      [[x + w / 2, y], [x + w / 2, y + h], [x, y + h / 2], [x + w, y + h / 2]].forEach(function (p) {
        ctx.beginPath(); ctx.moveTo(p[0], p[1] - 10); ctx.lineTo(p[0] + 10, p[1]); ctx.lineTo(p[0], p[1] + 10); ctx.lineTo(p[0] - 10, p[1]); ctx.closePath(); ctx.fill();
      });
    } else {
      ctx.globalAlpha = 0.9; ctx.fillStyle = t.main;
      ctx.fillRect(x + 40, y - 2, 120, 4); ctx.fillRect(x + w - 160, y + h - 2, 120, 4);
    }
    ctx.restore();
  }

  function sigil(ctx, game, img, accent, cx, cy, r) {
    ctx.save();
    ctx.beginPath();
    if (game === 'starrail') {
      for (let i = 0; i < 6; i++) {
        const a = Math.PI / 3 * i - Math.PI / 2;
        ctx[i ? 'lineTo' : 'moveTo'](cx + r * Math.cos(a), cy + r * Math.sin(a));
      }
      ctx.closePath();
    } else {
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
    }
    ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = accent; ctx.stroke();
    if (game === 'genshin') {
      ctx.globalAlpha = 0.45; ctx.lineWidth = 2; ctx.strokeStyle = THEMES.genshin.main;
      ctx.beginPath(); ctx.arc(cx, cy, r + 10, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;
    }
    if (img) { const s = r * 1.2; ctx.drawImage(img, cx - s / 2, cy - s / 2, s, s); }
    ctx.restore();
  }

  function portrait(ctx, game, img, c, accent, cx, cy, r) {
    ctx.save();
    // glow + rings
    const glow = ctx.createRadialGradient(cx, cy, r * 0.6, cx, cy, r * 1.45);
    glow.addColorStop(0, accent + '66'); glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx, cy, r * 1.45, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = accent; ctx.globalAlpha = 0.35; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, r + 22, 0, Math.PI * 2); ctx.stroke();
    if (game === 'starrail') {
      ctx.setLineDash([6, 10]); ctx.beginPath(); ctx.arc(cx, cy, r + 40, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    }
    ctx.globalAlpha = 1;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = '#0B0E1C'; ctx.fill();
    ctx.lineWidth = 6; ctx.strokeStyle = accent; ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r - 3, 0, Math.PI * 2); ctx.clip();
    if (img) ctx.drawImage(img, cx - r, cy - r, r * 2, r * 2);
    else text(ctx, c.mono, cx, cy + r * 0.25, body(Math.round(r * 0.7), 900), accent, 'center');
    ctx.restore();
    ctx.restore();
  }

  function chips(ctx, list, x, y, maxX, color, filled) {
    ctx.font = body(22, 700);
    let cx = x, cy = y;
    list.forEach(function (t) {
      const w = ctx.measureText(t).width + 30;
      if (cx + w > maxX) { cx = x; cy += 48; }
      ctx.save();
      roundRect(ctx, cx, cy, w, 38, 8);
      if (filled) { ctx.fillStyle = color; ctx.fill(); }
      else { ctx.globalAlpha = 0.18; ctx.fillStyle = color; ctx.fill(); ctx.globalAlpha = 0.8; ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.stroke(); }
      ctx.restore();
      text(ctx, t, cx + 15, cy + 26, body(22, 700), filled ? '#0A0A14' : color);
      cx += w + 10;
    });
    return cy + 38;
  }

  // ---------- how the user and the character relate ----------
  function leanings(meta, axes, count) {
    return meta.axes.slice()
      .filter(function (k) { return Math.abs(axes[k]) >= 1; })
      .sort(function (a, b) { return Math.abs(axes[b]) - Math.abs(axes[a]); })
      .slice(0, count)
      .map(function (k) { return meta.axisLabels[k][axes[k] >= 0 ? 1 : 0]; });
  }

  function sharedLine(meta, user, char, name) {
    const shared = [], differ = [];
    meta.axes.forEach(function (k) {
      const u = user[k] || 0, c = char[k] || 0;
      if (Math.abs(u) >= 2 && Math.abs(c) >= 1) {
        if (Math.sign(u) === Math.sign(c)) shared.push({ k: k, w: Math.abs(u) * Math.abs(c), label: meta.axisLabels[k][u > 0 ? 1 : 0] });
        else differ.push({ k: k, w: Math.abs(u) * Math.abs(c), you: meta.axisLabels[k][u > 0 ? 1 : 0], them: meta.axisLabels[k][c > 0 ? 1 : 0] });
      }
    });
    shared.sort(function (a, b) { return b.w - a.w; });
    differ.sort(function (a, b) { return b.w - a.w; });
    const s = shared.slice(0, 3).map(function (x) { return x.label.toLowerCase(); });
    let line;
    if (s.length >= 2) line = 'You and ' + name + ' are both ' + s.slice(0, -1).join(', ') + ' and ' + s[s.length - 1] + '.';
    else if (s.length === 1) line = 'You and ' + name + ' share the same ' + s[0] + ' streak.';
    else line = 'You and ' + name + ' see the world from the same angle.';
    if (differ.length) line += ' Where you differ: you lean ' + differ[0].you.toLowerCase() + ', while ' + name + ' leans ' + differ[0].them.toLowerCase() + '.';
    return line;
  }

  // ---------- one game's block ----------
  function block(ctx, r, assets, meta, x, y, w, h) {
    const game = r.game, t = THEMES[game];
    const accent = ACCENTS[r.group.key] || t.main;
    const arch = meta.archetypes[r.group.key];
    const top = r.ranked[0];
    const L = x + PAD, R = x + w - PAD, inner = R - L;

    background(ctx, game, x, y, w, h, accent);
    if (assets.emblem) {
      ctx.save(); ctx.globalAlpha = 0.07;
      ctx.drawImage(assets.emblem, x + w - 600, y + 30, 640, 640);
      ctx.restore();
    }
    frame(ctx, game, x + 30, y + 26, w - 60, h - 52);

    // --- Path / Element
    kicker(ctx, t.game + '  //  ' + t.kicker, L, y + 100, t.main);
    sigil(ctx, game, assets.icon, accent, L + 62, y + 196, 62);
    text(ctx, r.group.name, L + 150, y + 192, head(t, 66), '#FFFFFF');
    text(ctx, arch.title, L + 152, y + 240, head(t, 34), accent);
    paragraph(ctx, arch.desc, L, y + 320, inner, 36, body(25), '#C9D2E0', 2);

    if (!top) return;
    const c = top.c;
    const pct = Math.round((top.sim + 1) * 50);

    // --- Character panel
    const py = y + 400, ph = 420;
    ctx.save();
    panelPath(ctx, game, L, py, inner, ph);
    ctx.fillStyle = t.panel; ctx.fill();
    ctx.strokeStyle = accent; ctx.globalAlpha = 0.6; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();

    portrait(ctx, game, assets.portrait, c, accent, L + 200, py + ph / 2, 150);

    const tx = L + 410, tw = R - 30 - tx;
    kicker(ctx, 'YOUR CHARACTER MATCH', tx, py + 70, t.main);
    ctx.font = head(t, 58);
    const nameLines = wrap(ctx, c.name, tw, 2);
    nameLines.forEach(function (l, i) { text(ctx, l, tx, py + 138 + i * 62, head(t, 58), '#FFFFFF'); });
    let ny = py + 138 + (nameLines.length - 1) * 62 + 48;
    text(ctx, '★'.repeat(c.rarity), tx, ny, body(26, 700), '#E8C252');
    ctx.font = body(26, 700);
    text(ctx, c.type, tx + ctx.measureText('★'.repeat(c.rarity)).width + 16, ny, body(24, 700), accent);
    ny = paragraph(ctx, c.affiliation, tx, ny + 40, tw, 32, body(23), '#AEB8C8', 2);
    // match badge
    const badge = pct + '% MATCH';
    ctx.font = body(26, 900);
    const bw = ctx.measureText(badge).width + 44;
    ctx.save(); roundRect(ctx, tx, ny + 10, bw, 52, 26); ctx.fillStyle = accent; ctx.fill(); ctx.restore();
    text(ctx, badge, tx + 22, ny + 46, body(26, 900), '#0A0A14');

    // --- Why you match
    let wy = py + ph + 70;
    kicker(ctx, 'YOU & ' + c.name.toUpperCase(), L, wy, t.main);
    ctx.save(); ctx.fillStyle = accent; ctx.fillRect(L, wy + 22, 4, 128); ctx.restore();
    const quote = 'You might be ' + c.name + ' if ' + c.match;
    wy = paragraph(ctx, quote, L + 26, wy + 60, inner - 26, 40, body(30, 600, true), '#FFFFFF', 3);
    wy = paragraph(ctx, sharedLine(meta, r.axes, c.axes || {}, c.name), L + 26, wy + 14, inner - 26, 34, body(24), accent, 2);

    // --- Personality
    wy += 40;
    kicker(ctx, 'PERSONALITY', L, wy, t.main);
    wy = paragraph(ctx, c.personality, L, wy + 42, inner, 34, body(24), '#C9D2E0', 3);

    // --- Traits: theirs and yours
    const ty = y + h - 190;
    const half = L + inner / 2 + 10;
    kicker(ctx, 'THEIR TRAITS', L, ty, t.main);
    chips(ctx, c.traits.slice(0, 4), L, ty + 22, half - 20, accent, false);
    kicker(ctx, 'YOUR TRAITS', half, ty, t.main);
    const mine = leanings(meta, r.axes, 3);
    chips(ctx, mine.length ? mine : ['Balanced'], half, ty + 22, R, accent, true);
  }

  function header(ctx, H) {
    const g = ctx.createLinearGradient(0, 0, W, 0);
    g.addColorStop(0, '#060812'); g.addColorStop(1, '#0E1124');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, TOP);
    text(ctx, 'HOYO', PAD, 76, body(40, 900), '#FFFFFF');
    ctx.font = body(40, 900);
    text(ctx, 'MATCH', PAD + ctx.measureText('HOYO').width, 76, body(40, 900), '#00E5FF');
    text(ctx, 'RESONANCE RESULT', W - PAD, 72, body(20, 700), '#8D98AB', 'right');
    const line = ctx.createLinearGradient(0, 0, W, 0);
    line.addColorStop(0, '#00E5FF'); line.addColorStop(1, '#E8C252');
    ctx.fillStyle = line; ctx.fillRect(0, TOP - 3, W, 3);
    // footer
    ctx.fillStyle = '#060812'; ctx.fillRect(0, H - BOTTOM, W, BOTTOM);
    ctx.fillStyle = line; ctx.fillRect(0, H - BOTTOM, W, 2);
    const date = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
    text(ctx, 'Find your own match at HoyoMatch  •  ' + date, W / 2, H - 36, body(22, 600), '#9AA6B8', 'center');
  }

  function draw(canvas, results, assets, meta) {
    const H = TOP + BLOCK * results.length + BOTTOM;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, W, H);
    results.forEach(function (r, i) { block(ctx, r, assets[i], meta, 0, TOP + i * BLOCK, W, BLOCK); });
    if (results.length === 2) {
      const cy = TOP + BLOCK;
      ctx.save();
      ctx.fillStyle = '#060812'; ctx.beginPath(); ctx.arc(W / 2, cy, 40, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 3; const g = ctx.createLinearGradient(W / 2 - 40, 0, W / 2 + 40, 0);
      g.addColorStop(0, '#00E5FF'); g.addColorStop(1, '#E8C252'); ctx.strokeStyle = g; ctx.stroke();
      text(ctx, '+', W / 2, cy + 16, body(46, 300), '#FFFFFF', 'center');
      ctx.restore();
    }
    header(ctx, H);
  }

  // Each picture also exists as images/embed/<name>.js, which stores it as text.
  // Loading it that way keeps the canvas "clean", so the card can be saved
  // even when the site is opened straight from a file on your computer.
  function loadEmbedded(name, fallbackSrc) {
    return new Promise(function (resolve) {
      const store = window.HOYO_IMG || {};
      if (store[name]) { resolve(store[name]); return; }
      const s = document.createElement('script');
      s.src = 'images/embed/' + name + '.js';
      s.onload = function () { resolve((window.HOYO_IMG || {})[name] || fallbackSrc); };
      s.onerror = function () { resolve(fallbackSrc); };
      document.head.appendChild(s);
    }).then(function (src) { return loadImage(src); });
  }

  function loadAssets(results, withImages) {
    return Promise.all(results.map(function (r) {
      if (!withImages) return Promise.resolve({});
      const top = r.ranked[0];
      return Promise.all([
        loadEmbedded('icon-' + r.group.key, 'images/icons/' + r.group.key + '.png'),
        loadEmbedded('emblem-' + r.game, 'images/quiz-emblem-' + r.game + '.png'),
        top ? loadEmbedded(r.game + '-' + top.id, 'images/characters/' + r.game + '/' + top.id + '.png') : Promise.resolve(null)
      ]).then(function (a) { return { icon: a[0], emblem: a[1], portrait: a[2] }; });
    }));
  }

  function canExport(canvas) {
    try { canvas.toDataURL('image/png'); return true; } catch (e) { return false; }
  }

  function render(canvas, button, status, results, meta) {
    const ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    return ready.then(function () { return loadAssets(results, true); }).then(function (assets) {
      draw(canvas, results, assets, meta);
      if (!canExport(canvas)) {
        return loadAssets(results, false).then(function (plain) {
          draw(canvas, results, plain, meta);
          if (status) status.textContent = 'Some pictures could not be added to the download.';
        });
      }
    }).then(function () {
      button.disabled = false;
      button.addEventListener('click', function () {
        canvas.toBlob(function (blob) {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = 'hoyomatch-' + results.map(function (r) { return r.ranked[0] ? r.ranked[0].id : r.group.key; }).join('-') + '.png';
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
        }, 'image/png');
      });
    });
  }

  return { render: render };
})();
