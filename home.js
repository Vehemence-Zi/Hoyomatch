/* =========================================
   HoyoMatch home page: Character Spotlight
   Shows one random Star Rail and one random Genshin character.
   ========================================= */
(function () {
  const grid = document.getElementById('spot-grid');
  if (!grid) return;
  const all = window.HOYO_CHARACTERS || {};
  const GAMES = [
    { key: 'starrail', page: 'starrail.html', theme: 'theme-starrail', label: 'Honkai: Star Rail' },
    { key: 'genshin', page: 'genshin.html', theme: 'theme-genshin', label: 'Genshin Impact' }
  ];

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function spotlight() {
    grid.textContent = '';
    GAMES.forEach(function (g) {
      const chars = all[g.key] || {};
      const ids = Object.keys(chars);
      if (!ids.length) return;
      const id = ids[Math.floor(Math.random() * ids.length)];
      const c = chars[id];

      const card = el('article', 'spot-card ' + g.theme + ' ' + c.group);
      const pic = el('div', 'spot-pic');
      const img = el('img');
      img.src = 'images/characters/' + g.key + '/' + id + '.png';
      img.alt = 'Portrait of ' + c.name;
      img.addEventListener('error', function () { pic.textContent = c.mono; pic.classList.add('no-image'); });
      pic.appendChild(img);

      const body = el('div', 'spot-body');
      body.append(
        el('p', 'spot-kicker', g.label + ' // ' + c.groupName),
        el('h3', 'spot-name', c.name),
        el('p', 'spot-meta', '★'.repeat(c.rarity) + '  ' + c.type + ' • ' + c.affiliation)
      );
      const traits = el('ul', 'cp-traits');
      c.traits.forEach(function (t) { traits.appendChild(el('li', '', t)); });
      body.appendChild(traits);
      const match = el('p', 'spot-match');
      match.append(el('strong', '', 'You might be ' + c.name + ' if '), document.createTextNode(c.match));
      body.appendChild(match);
      const link = el('a', 'btn-outline btn-small', 'Read Profile');
      link.href = g.page + '#char=' + id;
      body.appendChild(link);

      card.append(pic, body);
      grid.appendChild(card);
    });
  }

  document.getElementById('spot-shuffle').addEventListener('click', spotlight);
  spotlight();
})();
