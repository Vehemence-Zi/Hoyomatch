/* =========================================
   HoyoMatch Team Builder (team.html)
   Pick up to four characters from either game and see the team's
   combined personality, shared traits and a one-line team verdict.
   ========================================= */
(function () {
  const meta = window.HOYO_META;
  const chars = window.HOYO_CHARACTERS || {};
  const selects = Array.from(document.querySelectorAll('.team-slot select'));
  const form = document.getElementById('team-form');
  const empty = document.getElementById('team-empty');
  const report = document.getElementById('team-report');
  const verdict = document.getElementById('team-verdict');
  const members = document.getElementById('team-members');
  const axesBox = document.getElementById('team-axes');
  const traitsBox = document.getElementById('team-traits');

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function sym(key) {
    const span = el('span', 'sym');
    const img = el('img', 'sym-img');
    img.alt = '';
    img.src = 'images/icons/small/' + key + '.png';
    img.addEventListener('load', function () { span.classList.add('img-ok'); });
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS(svgNS, 'use');
    use.setAttribute('href', '#i-' + key);
    svg.appendChild(use);
    span.append(img, svg);
    return span;
  }

  // "starrail:march-7th" -> { game, id, c }
  function lookup(value) {
    if (!value) return null;
    const parts = value.split(':');
    const c = (chars[parts[0]] || {})[parts[1]];
    return c ? { game: parts[0], id: parts[1], c: c } : null;
  }

  // One sentence describing the team, based on its strongest leanings
  const PHRASES = {
    energy:  ['a patient, steady squad that waits for the right moment', 'a reckless strike team that charges in first'],
    social:  ['a quiet crew of lone wolves who work best apart', 'a loud, tight-knit group that never stops talking'],
    playful: ['an all-business unit that takes the mission seriously', 'a chaotic party that turns every fight into a game'],
    heart:   ['a cool-headed team that puts results before feelings', 'a protective family that would die for each other'],
    mind:    ['a gut-instinct team that improvises everything', 'a think tank that has a plan for every plan'],
    drive:   ['a laid-back group happy to go with the flow', 'a relentless squad that will not stop until they win']
  };

  function update() {
    const picked = selects.map(function (s) { return lookup(s.value); }).filter(Boolean);
    members.textContent = '';
    axesBox.textContent = '';
    traitsBox.textContent = '';

    if (picked.length < 2) {
      empty.hidden = false;
      report.hidden = true;
      return;
    }
    empty.hidden = true;
    report.hidden = false;

    // Members
    picked.forEach(function (p) {
      const li = el('li', 'team-member ' + p.c.group);
      const a = el('a');
      a.href = p.game + '.html#char=' + p.id;
      const s = el('span', 'runner-sym');
      s.appendChild(sym(p.c.groupIcon));
      const t = el('span', 'runner-text');
      t.append(el('strong', '', p.c.name), el('span', '', p.c.groupName + ' • ' + p.c.type));
      a.append(s, t);
      li.appendChild(a);
      members.appendChild(li);
    });

    // Average axes (each character's traits add up to roughly -6..6 per axis)
    const avg = {};
    meta.axes.forEach(function (k) {
      avg[k] = picked.reduce(function (sum, p) { return sum + (p.c.axes[k] || 0); }, 0) / picked.length;
    });
    const limit = Math.max(3, Math.max.apply(null, meta.axes.map(function (k) { return Math.abs(avg[k]); })));
    meta.axes.forEach(function (k) {
      const labels = meta.axisLabels[k];
      const v = avg[k];
      const lean = v > 0.4 ? labels[1] : v < -0.4 ? labels[0] : 'Balanced';
      const dt = el('dt');
      dt.append(el('span', '', labels[0]), el('span', 'axis-lean', lean), el('span', '', labels[1]));
      const dd = el('dd');
      const m = el('meter', 'axis-meter');
      m.min = -limit; m.max = limit; m.value = v;
      m.textContent = lean;
      m.setAttribute('aria-label', labels[0] + ' to ' + labels[1] + ': ' + lean);
      dd.appendChild(m);
      axesBox.append(dt, dd);
    });

    // Traits, most common first
    const counts = {};
    picked.forEach(function (p) {
      p.c.traits.forEach(function (t) { counts[t] = (counts[t] || 0) + 1; });
    });
    Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a] || a.localeCompare(b); }).forEach(function (t) {
      const li = el('li', counts[t] > 1 ? 'is-shared' : '', counts[t] > 1 ? t + ' ×' + counts[t] : t);
      traitsBox.appendChild(li);
    });

    // Verdict: the two strongest leanings
    const strongest = meta.axes.slice().sort(function (a, b) { return Math.abs(avg[b]) - Math.abs(avg[a]); });
    const first = PHRASES[strongest[0]][avg[strongest[0]] >= 0 ? 1 : 0];
    const second = PHRASES[strongest[1]][avg[strongest[1]] >= 0 ? 1 : 0];
    const games = new Set(picked.map(function (p) { return p.game; }));
    const crossover = games.size > 1 ? ' A true crossover: the Astral Express just made a stop in Teyvat.' : '';
    const groupsUsed = new Set(picked.map(function (p) { return p.c.group; }));
    const variety = groupsUsed.size === 1 ? ' Everyone shares the same ' + (picked[0].game === 'starrail' ? 'Path' : 'Element') + ', so expect very few arguments.' : '';
    verdict.textContent = 'This is ' + first + ', and also ' + second.replace(/^an? /, function (m) { return m; }) + '.' + variety + crossover;
  }

  selects.forEach(function (s) { s.addEventListener('change', update); });
  form.addEventListener('reset', function () { setTimeout(update, 0); });

  document.getElementById('team-random').addEventListener('click', function () {
    const pool = Array.from(selects[0].options).map(function (o) { return o.value; }).filter(Boolean);
    const chosen = [];
    while (chosen.length < selects.length && chosen.length < pool.length) {
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (chosen.indexOf(pick) === -1) chosen.push(pick);
    }
    selects.forEach(function (s, i) { s.value = chosen[i]; });
    update();
  });

  // Let other pages link here with a character already chosen: team.html?add=starrail:kafka
  const add = new URLSearchParams(location.search).get('add');
  if (add && lookup(add)) selects[0].value = add;
  update();
})();
