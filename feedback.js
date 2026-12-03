/* =========================================
   HoyoMatch feedback form (feedback.html)
   Checks the required fields, then shows a summary of what was entered.
   Nothing is sent anywhere: there is no server behind this demo form.
   ========================================= */
(function () {
  const form = document.getElementById('feedback-form');
  const thanks = document.getElementById('feedback-thanks');
  const summary = document.getElementById('thanks-summary');
  const thanksText = document.getElementById('thanks-text');

  function showError(id, show) {
    document.getElementById(id).hidden = !show;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const name = form.elements.name;
    const email = form.elements.email;
    const accuracy = form.querySelector('input[name="accuracy"]:checked');

    const nameOk = name.value.trim() !== '';
    const emailOk = email.value.trim() === '' || email.validity.valid;
    showError('fb-name-error', !nameOk);
    showError('fb-email-error', !emailOk);
    showError('fb-accuracy-error', !accuracy);
    name.setAttribute('aria-invalid', String(!nameOk));
    email.setAttribute('aria-invalid', String(!emailOk));

    if (!nameOk) { name.focus(); return; }
    if (!emailOk) { email.focus(); return; }
    if (!accuracy) { form.querySelector('input[name="accuracy"]').focus(); return; }

    const improve = Array.from(form.querySelectorAll('input[name="improve"]:checked')).map(function (c) { return c.value; });
    const rows = [
      ['Name', name.value.trim()],
      ['Email', email.value.trim() || 'Not given'],
      ['Quiz taken', form.elements.game.value],
      ['Favorite character', form.elements.favorite.value.trim() || 'Not given'],
      ['Accuracy', accuracy.value + ' / 5'],
      ['Improve', improve.length ? improve.join(', ') : 'Nothing selected'],
      ['Comments', form.elements.comments.value.trim() || 'None']
    ];
    summary.textContent = '';
    rows.forEach(function (r) {
      const dt = document.createElement('dt');
      dt.textContent = r[0];
      const dd = document.createElement('dd');
      dd.textContent = r[1];
      summary.append(dt, dd);
    });
    thanksText.textContent = 'Thanks, ' + name.value.trim() + '! Your log has been recorded. Here is what you sent:';

    form.hidden = true;
    thanks.hidden = false;
    thanks.focus();
  });

  form.addEventListener('reset', function () {
    ['fb-name-error', 'fb-email-error', 'fb-accuracy-error'].forEach(function (id) { showError(id, false); });
  });

  document.getElementById('feedback-again').addEventListener('click', function () {
    form.reset();
    thanks.hidden = true;
    form.hidden = false;
    form.elements.name.focus();
  });
})();
