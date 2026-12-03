// Shared script for starrail.html and genshin.html
// 1) Opens the Path / Element dossier pop-up
// 2) Opens a character's profile pop-up when their card is clicked
// 3) Filters the character roster as you type in the search box

(function () {
  const game = document.body.dataset.game; // "starrail" or "genshin"

  // ---------- SYMBOLS ----------
  // Each symbol spot holds an <img> (official icon from images/icons/) and a fallback <svg>.
  // If the image loads, show it; if the file is missing, keep the fallback symbol.
  function watchSymbol(img) {
    const box = img.parentElement;
    img.addEventListener('load', function () { box.classList.add('img-ok'); });
    img.addEventListener('error', function () { box.classList.remove('img-ok'); });
    if (img.complete && img.naturalWidth > 0) box.classList.add('img-ok');
  }
  document.querySelectorAll('.sym-img').forEach(watchSymbol);

  // Point one of the pop-up symbol spots at a new Path / Element
  function setSymbol(id, key, small) {
    const box = document.getElementById(id);
    box.classList.remove('img-ok');
    box.querySelector('use').setAttribute('href', '#i-' + key);
    box.querySelector('img').src = 'images/icons/' + (small ? 'small/' : '') + key + '.png';
  }

  function setText(id, text) {
    document.getElementById(id).textContent = text;
  }

  // Shared pop-up behavior: close buttons, click outside to close, return focus
  function setUpDialog(dialog) {
    dialog.querySelectorAll('[data-close]').forEach(function (button) {
      button.addEventListener('click', function () {
        dialog.close();
      });
    });

    // A click on the dark backdrop lands on the <dialog> itself, not the box inside it
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });

    // Send keyboard focus back to whatever opened the pop-up
    dialog.addEventListener('close', function () {
      if (dialog.opener) dialog.opener.focus();
    });
  }

  // ---------- 1. PATH / ELEMENT DOSSIER ----------
  const dossierData = JSON.parse(document.getElementById('dossier-data').textContent);
  const dossier = document.getElementById('dossier');
  setUpDialog(dossier);

  document.querySelectorAll('[data-dossier]').forEach(function (button) {
    button.addEventListener('click', function () {
      const d = dossierData[button.dataset.dossier];
      if (!d) return;

      // The accent class (e.g. "path-hunt") sets --accent, so the pop-up takes that color
      dossier.className = 'dossier ' + d.accent;
      setSymbol('dossier-sigil', d.icon);
      setText('dossier-tag', d.tag);
      setText('dossier-title', d.title);
      setText('dossier-motto', d.motto);
      setText('dossier-f1-label', d.f1Label);
      setText('dossier-f1-name', d.f1Name);
      setText('dossier-f1-role', d.f1Role);
      setText('dossier-notable-label', d.notableLabel);
      setText('dossier-body', d.body);

      const list = document.getElementById('dossier-notable');
      list.innerHTML = '';
      d.notable.forEach(function (name) {
        const li = document.createElement('li');
        li.textContent = name;
        list.appendChild(li);
      });

      dossier.opener = button;
      dossier.showModal(); // built-in: traps focus and closes on Escape
    });
  });

  // ---------- 2. CHARACTER PROFILE ----------
  // Profile text lives in characters-starrail.js / characters-genshin.js
  const characters = (window.HOYO_CHARACTERS || {})[game] || {};
  const profile = document.getElementById('char-profile');
  const img = document.getElementById('cp-img');
  const portraitBox = profile.querySelector('.cp-portrait');
  const PENDING = 'This part of the profile is still being written.';
  setUpDialog(profile);

  // If a portrait file is missing, show the big monogram instead of a broken image
  // Order: your own file in images/characters/ first, then the wiki icon link, then the monogram
  img.addEventListener('error', function () {
    const queue = (img.dataset.fallback || '').split(' ').filter(Boolean);
    if (queue.length) {
      img.dataset.fallback = queue.slice(1).join(' ');
      portraitBox.classList.add('is-icon');
      img.src = queue[0];
    } else {
      portraitBox.classList.add('no-image');
    }
  });
  img.addEventListener('load', function () {
    portraitBox.classList.remove('no-image');
    // small square pictures are round icons: show them as a circle instead of stretching them
    portraitBox.classList.toggle('is-icon', img.naturalWidth <= 400);
  });

  document.querySelectorAll('[data-char]').forEach(function (card) {
    card.addEventListener('click', function () {
      const c = characters[card.dataset.char];
      if (!c) return;

      profile.className = 'char-profile ' + c.group;
      setText('cp-tag', c.tag);
      setText('cp-name', c.name);
      setText('cp-rarity', '★'.repeat(c.rarity) + '  ' + c.rarity + '-star');
      document.getElementById('cp-rarity').className = 'cp-rarity rarity-' + c.rarity;
      setText('cp-aff', c.affiliation || 'Unknown');
      setText('cp-type', c.type);
      setText('cp-pers', c.personality || PENDING);
      setText('cp-lore', c.lore || PENDING);
      setText('cp-mono', c.mono);
      setText('cp-match', c.match ? 'You might be ' + c.name + ' if ' + c.match : PENDING);
      setSymbol('cp-sigil', c.groupIcon, true);
      setSymbol('cp-sigil-big', c.typeIcon);

      // Personality trait chips
      const traits = document.getElementById('cp-traits');
      traits.innerHTML = '';
      (c.traits || []).forEach(function (t) {
        const li = document.createElement('li');
        li.textContent = t;
        traits.appendChild(li);
      });

      portraitBox.classList.remove('no-image', 'is-icon');
      img.alt = 'Portrait of ' + c.name;
      img.dataset.fallback = [c.icon, c.icon2].filter(Boolean).join(' ');
      img.src = 'images/characters/' + game + '/' + card.dataset.char + '.png';

      profile.querySelector('.cp-text').scrollTop = 0; // always start at the top
      profile.opener = card;
      profile.showModal();
    });
  });

  // Links like starrail.html#char=kafka (used by the quiz results) open that profile straight away
  const linked = location.hash.match(/^#char=([a-z0-9-]+)$/);
  if (linked) {
    const card = document.querySelector('[data-char="' + linked[1] + '"]');
    if (card) {
      card.scrollIntoView({ block: 'center' });
      card.click();
    }
  }

  // ---------- 3. ROSTER SEARCH ----------
  const input = document.getElementById('roster-search');
  const status = document.getElementById('roster-status');
  const groups = document.querySelectorAll('.roster-group');

  // Remember each group's full count so it can show "3 / 15" while searching
  groups.forEach(function (group) {
    const count = group.querySelector('.roster-count');
    count.dataset.total = count.textContent;
  });

  input.addEventListener('input', function () {
    const query = input.value.trim().toLowerCase();
    let total = 0;

    groups.forEach(function (group) {
      let shown = 0;
      group.querySelectorAll('li[data-search]').forEach(function (item) {
        const match = item.dataset.search.includes(query);
        item.hidden = !match;
        if (match) shown++;
      });
      group.hidden = shown === 0; // hide a whole Path / Element if nothing in it matches
      const count = group.querySelector('.roster-count');
      count.textContent = query === '' ? count.dataset.total : shown + ' / ' + count.dataset.total;
      total += shown;
    });

    if (query === '') {
      status.textContent = total + ' characters';
    } else if (total === 0) {
      status.textContent = 'No characters match "' + input.value.trim() + '"';
    } else {
      status.textContent = total + (total === 1 ? ' match' : ' matches') + ' for "' + input.value.trim() + '"';
    }
  });
})();
