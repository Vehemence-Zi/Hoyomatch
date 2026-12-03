/* =========================================
   HoyoMatch comments (feedback.html)
   Loads the giscus comment box, which stores comments in the
   site's GitHub Discussions. Visitors sign in with GitHub to post.
   ========================================= */
(function () {
  const box = document.getElementById('comments-box');
  const loading = document.getElementById('comments-loading');
  const cfg = window.HOYO_COMMENTS || {};
  const ready = cfg.repo && cfg.repoId && cfg.categoryId &&
    cfg.repo.indexOf('YOUR-') === -1 && cfg.repoId.indexOf('PASTE') === -1 && cfg.categoryId.indexOf('PASTE') === -1;

  if (!ready) {
    loading.textContent = 'The comment section has not been connected yet. The site owner needs to fill in comments-config.js.';
    return;
  }

  const s = document.createElement('script');
  s.src = 'https://giscus.app/client.js';
  s.async = true;
  s.crossOrigin = 'anonymous';
  const settings = {
    'data-repo': cfg.repo,
    'data-repo-id': cfg.repoId,
    'data-category': cfg.category || 'Announcements',
    'data-category-id': cfg.categoryId,
    'data-mapping': 'specific',          // one shared thread for the whole site
    'data-term': 'HoyoMatch Comments',
    'data-strict': '1',
    'data-reactions-enabled': '1',
    'data-emit-metadata': '0',
    'data-input-position': 'top',
    'data-theme': 'transparent_dark',
    'data-lang': 'en',
    'data-loading': 'lazy'
  };
  Object.keys(settings).forEach(function (k) { s.setAttribute(k, settings[k]); });
  s.addEventListener('load', function () { loading.remove(); });
  s.addEventListener('error', function () {
    loading.textContent = 'Comments could not load. Check your internet connection and try again.';
  });
  box.appendChild(s);
})();
