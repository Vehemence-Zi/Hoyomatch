/* =========================================
   HoyoMatch shared helpers for the extra pages
   - Shows the in-game icon once it loads (the drawn symbol stays as a backup)
   - Closes the "More" menu when you click elsewhere or press Escape
   ========================================= */
(function () {
  document.querySelectorAll('.sym').forEach(function (span) {
    const img = span.querySelector('.sym-img');
    if (!img) return;
    if (img.complete && img.naturalWidth > 0) span.classList.add('img-ok');
    img.addEventListener('load', function () { span.classList.add('img-ok'); });
  });

  // Character icons on the roster cards: only show them once they have loaded,
  // otherwise the monogram (initials) stays visible
  function iconFailed(img) {
    // order: your own file in images/characters/, then the wiki image, then the wiki's backup link
    const queue = (img.dataset.fallback || '').split(' ').filter(Boolean);
    if (queue.length) { img.dataset.fallback = queue.slice(1).join(' '); img.src = queue[0]; }
    else img.remove();
  }
  document.querySelectorAll('.char-icon').forEach(function (img) {
    const box = img.parentElement;
    img.addEventListener('load', function () { box.classList.add('icon-ok'); });
    img.addEventListener('error', function () { iconFailed(img); });
    if (img.complete) {
      if (img.naturalWidth > 0) box.classList.add('icon-ok');
      else if (img.getAttribute('src')) iconFailed(img);   // it already failed before this script ran
    }
  });

  const more = document.querySelector('.nav-more details');
  if (more) {
    document.addEventListener('click', function (event) {
      if (more.open && !more.contains(event.target)) more.open = false;
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && more.open) {
        more.open = false;
        more.querySelector('summary').focus();
      }
    });
  }
})();
