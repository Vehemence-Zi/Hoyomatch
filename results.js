/* =========================================
   HoyoMatch results page
   Reads the quiz totals from the URL, e.g.
   results.html?sr=hunt&srsc=3.12.0...&srax=4_-2_1_3_0_5
   then finds your closest characters and builds the result panels.
   ========================================= */
(function () {
  const meta = window.HOYO_META;
  const params = new URLSearchParams(location.search);
  const root = document.getElementById('results-root');
  const GAMES = {
    starrail: { prefix: 'sr', title: 'Honkai: Star Rail', groupWord: 'Path', page: 'starrail.html', theme: 'theme-starrail' },
    genshin:  { prefix: 'gi', title: 'Genshin Impact',   groupWord: 'Element', page: 'genshin.html', theme: 'theme-genshin' }
  };

  // ---------- small helpers for building HTML safely ----------
  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  // In-game icon with the drawn symbol as a backup (same markup as the profile pages)
  function sym(key, small) {
    const span = el('span', 'sym');
    const img = el('img', 'sym-img');
    img.alt = '';
    img.src = 'images/icons/' + (small ? 'small/' : '') + key + '.png';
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
  function portrait(game, id, c) {
    const box = el('div', 'res-portrait');
    const mono = el('span', 'res-mono', c.mono);
    const img = el('img');
    img.alt = 'Portrait of ' + c.name;
    img.referrerPolicy = 'no-referrer';
    const fallback = [c.icon, c.icon2].filter(Boolean);
    img.src = 'images/characters/' + game + '/' + id + '.png';
    img.addEventListener('load', function () { box.classList.toggle('is-icon', img.naturalWidth <= 400); });
    // Your own file first, then the wiki icon link, then the monogram
    img.addEventListener('error', function () {
      if (fallback.length) { box.classList.add('is-icon'); img.src = fallback.shift(); }
      else { box.classList.add('no-image'); img.remove(); }
    });
    box.append(mono, img);
    return box;
  }

  function cosine(a, b) {
    let dot = 0, na = 0, nb = 0;
    meta.axes.forEach(function (k) {
      dot += (a[k] || 0) * (b[k] || 0);
      na += (a[k] || 0) ** 2;
      nb += (b[k] || 0) ** 2;
    });
    return na && nb ? dot / Math.sqrt(na * nb) : 0;
  }

  // quiz.js scales every axis to -10..10
  function axisMax() {
    const max = {};
    meta.axes.forEach(function (k) { max[k] = 10; });
    return max;
  }

  function readGame(game) {
    const p = GAMES[game].prefix;
    const groupKey = params.get(p);
    const groups = meta.groups[game];
    const group = groups.find(function (g) { return g.key === groupKey; });
    if (!group) return null;
    const scoreList = (params.get(p + 'sc') || '').split('.').map(Number);
    const axList = (params.get(p + 'ax') || '').split('_').map(Number);
    const scores = groups.map(function (g, i) { return { group: g, points: scoreList[i] || 0 }; });
    const axes = {};
    meta.axes.forEach(function (k, i) { axes[k] = axList[i] || 0; });

    // Rank every character in your group by how close their personality is to yours
    const all = window.HOYO_CHARACTERS[game] || {};
    const ranked = Object.keys(all)
      .filter(function (id) { return all[id].group === group.accent; })
      .map(function (id) { return { id: id, c: all[id], sim: cosine(axes, all[id].axes) }; })
      .sort(function (a, b) { return b.sim - a.sim || b.c.rarity - a.c.rarity; });

    // Closest character from any group in this game (a fun "wildcard")
    const wildcard = Object.keys(all)
      .filter(function (id) { return all[id].group !== group.accent; })
      .map(function (id) { return { id: id, c: all[id], sim: cosine(axes, all[id].axes) }; })
      .sort(function (a, b) { return b.sim - a.sim; })[0];

    return { game: game, group: group, scores: scores, axes: axes, ranked: ranked, wildcard: wildcard };
  }

  function percent(sim) {
    // cosine runs from -1 to 1; show it as 0-100%
    return Math.round((sim + 1) * 50);
  }

  // ---------- one result section ----------
  function renderGame(r) {
    const info = GAMES[r.game];
    const arch = meta.archetypes[r.group.key];
    const section = el('section', 'result-section ' + info.theme + ' ' + r.group.accent);
    section.setAttribute('aria-labelledby', 'res-' + r.game);

    // Archetype banner
    const banner = el('div', 'result-banner');
    const bigSym = el('div', 'result-sigil');
    bigSym.appendChild(sym(r.group.key));
    const text = el('div', 'result-banner-text');
    text.append(
      el('p', 'result-kicker', info.title + ' // Your ' + info.groupWord),
      Object.assign(el('h2', 'result-title', r.group.name), { id: 'res-' + r.game }),
      el('p', 'result-arch', arch.title),
      el('p', 'result-desc', arch.desc)
    );
    const lists = el('div', 'arch-lists');
    [['Strengths', arch.strengths], ['Watch Out For', arch.watch]].forEach(function (pair) {
      const box = el('div');
      box.appendChild(el('h3', '', pair[0]));
      const ul = el('ul');
      pair[1].forEach(function (s) { ul.appendChild(el('li', '', s)); });
      box.appendChild(ul);
      lists.appendChild(box);
    });
    text.appendChild(lists);
    banner.append(bigSym, text);
    section.appendChild(banner);

    // Main character match
    const top = r.ranked[0];
    if (top) {
      const card = el('article', 'match-card');
      card.appendChild(portrait(r.game, top.id, top.c));
      const body = el('div', 'match-body');
      body.append(
        el('p', 'result-kicker', 'Your Character Match • ' + percent(top.sim) + '% personality match'),
        el('h3', 'match-name', top.c.name),
        el('p', 'match-meta', '★'.repeat(top.c.rarity) + '  ' + top.c.type + ' • ' + top.c.affiliation)
      );
      const traits = el('ul', 'cp-traits');
      top.c.traits.forEach(function (t) { traits.appendChild(el('li', '', t)); });
      body.append(traits, el('p', 'match-pers', top.c.personality));
      const why = el('p', 'cp-match');
      why.append(el('strong', '', 'You might be ' + top.c.name + ' if '), document.createTextNode(top.c.match));
      body.appendChild(why);
      const link = el('a', 'btn-outline', 'Read Full Profile');
      link.href = info.page + '#char=' + top.id;
      body.appendChild(link);
      card.appendChild(body);
      section.appendChild(card);
    }

    // Runners-up and wildcard
    const more = el('div', 'runner-wrap');
    more.appendChild(el('h3', 'section-subhead', 'Also Close to You'));
    const ul = el('ul', 'runner-list');
    const extras = r.ranked.slice(1, 3).map(function (x) { return { x: x, note: 'Same ' + info.groupWord }; });
    if (r.wildcard) extras.push({ x: r.wildcard, note: 'Wildcard: ' + r.wildcard.c.groupName });
    extras.forEach(function (item) {
      const li = el('li');
      const a = el('a', 'runner-card ' + item.x.c.group);
      a.href = info.page + '#char=' + item.x.id;
      const icon = el('span', 'runner-sym');
      icon.appendChild(sym(item.x.c.groupIcon, true));
      const txt = el('span', 'runner-text');
      txt.append(el('strong', '', item.x.c.name), el('span', '', item.note + ' • ' + percent(item.x.sim) + '%'));
      a.append(icon, txt);
      li.appendChild(a);
      ul.appendChild(li);
    });
    more.appendChild(ul);
    section.appendChild(more);

    // Score table + personality bars
    const grid = el('div', 'result-data');

    const tableBox = el('div', 'table-wrap');
    const table = el('table', 'data-table data-table-compact');
    table.appendChild(el('caption', '', 'How well you fit every ' + info.groupWord + ' (percent of the points it could have earned)'));
    const thead = el('thead');
    const hr = el('tr');
    [info.groupWord, 'Fit'].forEach(function (h) {
      const th = el('th', '', h); th.scope = 'col'; hr.appendChild(th);
    });
    thead.appendChild(hr);
    const tbody = el('tbody');
    r.scores.slice().sort(function (a, b) { return b.points - a.points; }).forEach(function (s) {
      const tr = el('tr', s.group.key === r.group.key ? 'is-winner ' + s.group.accent : s.group.accent);
      const th = el('th');
      th.scope = 'row';
      const cell = el('span', 'cell-sym');
      cell.append(sym(s.group.key, true), document.createTextNode(s.group.name));
      th.appendChild(cell);
      const fit = el('td');
      const m = el('meter');
      m.min = 0; m.max = 100; m.value = s.points;
      m.textContent = s.points + '%';
      fit.append(m, el('span', 'meter-num', s.points + '%'));
      tr.append(th, fit);
      tbody.appendChild(tr);
    });
    table.append(thead, tbody);
    tableBox.appendChild(table);

    const axisBox = el('div', 'axis-panel');
    axisBox.appendChild(el('h3', 'section-subhead', 'Your Personality Axes'));
    axisBox.appendChild(axisList(r.axes, axisMax()));

    grid.append(tableBox, axisBox);
    section.appendChild(grid);
    return section;
  }

  // Shared by the results page: one row per axis with a meter
  function axisList(axes, max) {
    const list = el('dl', 'axis-list');
    meta.axes.forEach(function (k) {
      const labels = meta.axisLabels[k];
      const v = axes[k];
      const lean = v > 0 ? labels[1] : v < 0 ? labels[0] : 'Balanced';
      const dt = el('dt');
      dt.append(el('span', '', labels[0]), el('span', 'axis-lean', lean), el('span', '', labels[1]));
      const dd = el('dd');
      const m = el('meter', 'axis-meter');
      m.min = -max[k]; m.max = max[k]; m.value = v;
      m.textContent = lean;
      m.setAttribute('aria-label', labels[0] + ' to ' + labels[1] + ': ' + lean);
      dd.appendChild(m);
      list.append(dt, dd);
    });
    return list;
  }

  // ---------- cross-game panel for "Both Worlds" ----------
  function renderPair(sr, gi) {
    const section = el('section', 'info-panel pair-panel');
    section.setAttribute('aria-labelledby', 'pair-title');
    section.appendChild(Object.assign(el('h2', 'section-headline', 'Your Cross-World Pair'), { id: 'pair-title' }));
    const row = el('div', 'pair-row');
    [[sr, 'theme-starrail'], [gi, 'theme-genshin']].forEach(function (pair) {
      const r = pair[0];
      const top = r.ranked[0];
      const box = el('div', 'pair-side ' + pair[1] + ' ' + r.group.accent);
      const s = el('span', 'pair-sym');
      s.appendChild(sym(r.group.key));
      box.append(s, el('strong', '', r.group.name), el('span', '', top ? top.c.name : ''));
      row.appendChild(box);
    });
    const link = el('span', 'pair-link', '+');
    link.setAttribute('aria-hidden', 'true');
    row.insertBefore(link, row.lastChild);
    section.appendChild(row);

    const expected = meta.pairs[sr.group.key];
    const msg = expected === gi.group.key
      ? 'A perfect resonance! ' + sr.group.name + ' and ' + gi.group.name + ' share the same core values, so your answers were consistent across both worlds.'
      : 'Your Path usually pairs with ' + meta.groups.genshin.find(function (g) { return g.key === expected; }).name +
        ', but Teyvat drew out a different side of you. That mix of ' + meta.archetypes[sr.group.key].title.replace(/^The /, '') +
        ' and ' + meta.archetypes[gi.group.key].title.replace(/^The /, '') + ' makes you hard to predict.';
    section.appendChild(el('p', '', msg));
    const more = el('p', 'muted');
    const a = el('a', '', 'See how every Path and Element compares');
    a.href = 'compare.html';
    more.appendChild(a);
    section.appendChild(more);
    return section;
  }

  // ---------- build the page ----------
  const sr = readGame('starrail');
  const gi = readGame('genshin');
  if (!sr && !gi) {
    document.getElementById('results-empty').hidden = false;
    document.getElementById('share-btn').hidden = true;
    document.getElementById('card-jump').hidden = true;
    document.getElementById('results-intro').textContent = "You haven't taken a quiz yet.";
    return;
  }

  const intro = document.getElementById('results-intro');
  if (sr && gi) intro.textContent = 'You walk the ' + sr.group.name.replace(/^The /, '') + ' Path and the ' + gi.group.name + ' element chose you.';
  else if (sr) intro.textContent = 'Your answers point to the ' + sr.group.name.replace(/^The /, '') + '.';
  else intro.textContent = 'Your answers point to ' + gi.group.name + '.';

  if (sr && gi) root.appendChild(renderPair(sr, gi));
  if (sr) root.appendChild(renderGame(sr));
  if (gi) root.appendChild(renderGame(gi));

  // Offer the other quiz when only one was taken
  if (!(sr && gi)) {
    const other = sr ? 'genshin' : 'starrail';
    const box = el('section', 'info-panel next-quiz');
    box.appendChild(el('h2', 'section-headline', 'Try the Other World'));
    box.appendChild(el('p', '', 'Want to know your ' + GAMES[other].groupWord + ' too? Your current result will stay on this page.'));
    const a = el('a', 'btn-tactical', 'Take the ' + GAMES[other].title + ' Quiz');
    const keep = new URLSearchParams();
    const p = sr ? 'sr' : 'gi';
    [p, p + 'sc', p + 'ax'].forEach(function (k) { if (params.get(k)) keep.set(k, params.get(k)); });
    keep.set('mode', 'both');
    // Genshin keeps Star Rail answers automatically; for the reverse we send people to the Star Rail quiz with Genshin answers kept
    a.href = 'quiz-' + other + '.html?' + keep.toString();
    box.appendChild(a);
    root.appendChild(box);
  }

  // Downloadable result card
  const cardPanel = document.getElementById('card-panel');
  if (cardPanel && window.HoyoCard) {
    cardPanel.hidden = false;
    // Put the card right after the results so it's easy to find
    root.after(cardPanel);
    window.HoyoCard.render(
      document.getElementById('result-card'),
      document.getElementById('card-download'),
      document.getElementById('card-status'),
      [sr, gi].filter(Boolean),
      meta
    );
  }

  // Copy link button
  const shareBtn = document.getElementById('share-btn');
  const status = document.getElementById('share-status');
  shareBtn.addEventListener('click', function () {
    const url = location.href;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(function () {
        status.textContent = 'Link copied! Anyone with it will see these results.';
      }, function () { status.textContent = url; });
    } else {
      status.textContent = url;
    }
  });
})();
