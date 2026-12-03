/* =========================================
   HoyoMatch quiz (quiz-starrail.html and quiz-genshin.html)
   - Picks 12 random questions from the pool in hoyo-data.js
     (making sure every Path/Element can show up) and shuffles the answers
   - Shows one question at a time with Back / Next
   - Scores each Path/Element as a percentage of the most it could have earned
   - Sends the results to results.html in the URL (so results can be shared)
   ========================================= */
(function () {
  const form = document.getElementById('quiz-form');
  if (!form) return;

  const game = form.dataset.game;                    // "starrail" or "genshin"
  const prefix = game === 'starrail' ? 'sr' : 'gi';  // short name used in the URL
  const meta = window.HOYO_META;
  const pool = window.HOYO_QUIZ[game];
  const length = Math.min(window.HOYO_QUIZ.length || 12, pool.length);
  const groupKeys = meta.groups[game].map(function (g) { return g.key; });
  const container = document.getElementById('quiz-steps');
  const backBtn = document.getElementById('quiz-back');
  const nextBtn = document.getElementById('quiz-next');
  const submitBtn = document.getElementById('quiz-submit');
  const progress = document.getElementById('quiz-progress');
  const count = document.getElementById('quiz-count');
  const params = new URLSearchParams(location.search);
  const bothMode = params.get('mode') === 'both';
  let current = 0;

  // ---------- 1. pick the questions ----------
  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // Try a few random draws and keep the first one where every group appears at least once
  function pickQuestions() {
    let best = null, bestCover = -1;
    for (let attempt = 0; attempt < 60; attempt++) {
      const draw = shuffle(pool).slice(0, length);
      const seen = new Set();
      draw.forEach(function (q) { q.answers.forEach(function (a) { Object.keys(a.g).forEach(function (g) { seen.add(g); }); }); });
      if (seen.size > bestCover) { best = draw; bestCover = seen.size; }
      if (seen.size === groupKeys.length) break;
    }
    return best.map(function (q) { return { q: q.q, answers: shuffle(q.answers) }; });
  }
  const questions = pickQuestions();

  // ---------- 2. build the form ----------
  questions.forEach(function (question, i) {
    const fs = document.createElement('fieldset');
    fs.className = 'quiz-q';
    const legend = document.createElement('legend');
    const num = document.createElement('span');
    num.className = 'q-num';
    num.textContent = String(i + 1).padStart(2, '0');
    const text = document.createElement('span');
    text.className = 'q-text';
    text.textContent = question.q;
    legend.append(num, text);
    const opts = document.createElement('div');
    opts.className = 'quiz-options';
    question.answers.forEach(function (answer, j) {
      const label = document.createElement('label');
      label.className = 'quiz-option';
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'q' + i;
      input.value = j;
      input.required = true;
      const span = document.createElement('span');
      span.className = 'quiz-option-text';
      span.textContent = answer.t;
      label.append(input, span);
      opts.appendChild(label);
    });
    fs.append(legend, opts);
    container.appendChild(fs);
  });
  const steps = Array.from(container.querySelectorAll('.quiz-q'));

  // "Both Worlds" mode: show a note and change the button text
  if (bothMode) {
    const note = document.getElementById('quiz-mode-note');
    if (note) {
      note.hidden = false;
      if (game === 'genshin') note.textContent = 'Part 2 of 2: your Star Rail answers are saved. Finish this one to see both results.';
    }
    if (game === 'starrail' && params.get('gi')) {
      if (note) note.textContent = 'Part 2 of 2: your Genshin answers are saved. Finish this one to see both results.';
    } else if (game === 'starrail') {
      submitBtn.textContent = 'Continue to Genshin';
    }
  }

  // ---------- 3. one question at a time ----------
  function answered(i) {
    return steps[i].querySelector('input:checked') !== null;
  }

  function show(i) {
    current = i;
    steps.forEach(function (step, n) { step.hidden = n !== i; });
    const done = steps.filter(function (s, n) { return answered(n); }).length;
    progress.value = done;
    progress.textContent = done + ' of ' + steps.length;
    count.textContent = 'Question ' + (i + 1) + ' of ' + steps.length;
    backBtn.disabled = i === 0;
    const last = i === steps.length - 1;
    nextBtn.hidden = last;
    submitBtn.hidden = !last;
    nextBtn.disabled = !answered(i);
    submitBtn.disabled = !answered(i);
  }

  function focusStep() {
    const first = steps[current].querySelector('input:checked') || steps[current].querySelector('input');
    if (first) first.focus();
  }

  // Picking an answer moves on automatically after a short pause
  form.addEventListener('change', function (event) {
    if (event.target.type !== 'radio') return;
    const i = current;
    show(i);
    if (i < steps.length - 1) {
      setTimeout(function () {
        if (current === i) { show(i + 1); focusStep(); }
      }, 350);
    }
  });

  backBtn.addEventListener('click', function () {
    if (current > 0) { show(current - 1); focusStep(); }
  });
  nextBtn.addEventListener('click', function () {
    if (answered(current) && current < steps.length - 1) { show(current + 1); focusStep(); }
  });

  // ---------- 4. scoring ----------
  function cosine(a, b) {
    let dot = 0, na = 0, nb = 0;
    meta.axes.forEach(function (k) {
      dot += (a[k] || 0) * (b[k] || 0);
      na += (a[k] || 0) ** 2;
      nb += (b[k] || 0) ** 2;
    });
    return na && nb ? dot / Math.sqrt(na * nb) : 0;
  }

  // Average personality of every character in a group (used to break ties)
  function groupAverage(groupKey) {
    const chars = Object.values(window.HOYO_CHARACTERS[game] || {}).filter(function (c) {
      return c.group.split('-')[1] === groupKey;
    });
    const avg = {};
    meta.axes.forEach(function (k) {
      avg[k] = chars.reduce(function (sum, c) { return sum + (c.axes[k] || 0); }, 0) / (chars.length || 1);
    });
    return avg;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const firstMissing = steps.findIndex(function (s, n) { return !answered(n); });
    if (firstMissing !== -1) { show(firstMissing); focusStep(); return; }

    const points = {}, possible = {};
    groupKeys.forEach(function (g) { points[g] = 0; possible[g] = 0; });
    const axes = {}, axisMax = {};
    meta.axes.forEach(function (k) { axes[k] = 0; axisMax[k] = 0; });

    questions.forEach(function (question, i) {
      // the most each group / axis could have gained from this question
      groupKeys.forEach(function (g) {
        possible[g] += Math.max.apply(null, question.answers.map(function (a) { return a.g[g] || 0; }));
      });
      meta.axes.forEach(function (k) {
        axisMax[k] += Math.max.apply(null, question.answers.map(function (a) { return Math.abs(a.a[k] || 0); }));
      });
      const answer = question.answers[Number(steps[i].querySelector('input:checked').value)];
      Object.keys(answer.g).forEach(function (g) { points[g] += answer.g[g]; });
      Object.keys(answer.a).forEach(function (k) { axes[k] += answer.a[k]; });
    });

    // Score = % of the points each group could have earned in this set of questions
    const score = {};
    groupKeys.forEach(function (g) {
      score[g] = possible[g] ? Math.round(points[g] / possible[g] * 100) : 0;
    });
    // Axes scaled to -10..10 so they mean the same thing no matter which questions came up
    const scaled = {};
    meta.axes.forEach(function (k) {
      scaled[k] = axisMax[k] ? Math.round(axes[k] / axisMax[k] * 10) : 0;
    });

    // Highest score wins; ties go to more raw points, then to the closest personality
    const best = Math.max.apply(null, groupKeys.map(function (g) { return score[g]; }));
    let tied = groupKeys.filter(function (g) { return score[g] === best; });
    const mostPoints = Math.max.apply(null, tied.map(function (g) { return points[g]; }));
    tied = tied.filter(function (g) { return points[g] === mostPoints; });
    let winner = tied[0];
    if (tied.length > 1) {
      let bestSim = -2;
      tied.forEach(function (g) {
        const sim = cosine(scaled, groupAverage(g));
        if (sim > bestSim) { bestSim = sim; winner = g; }
      });
    }

    // Keep the other game's answers if they came with us (Both Worlds mode)
    const other = prefix === 'sr' ? 'gi' : 'sr';
    const out = new URLSearchParams();
    [other, other + 'sc', other + 'ax'].forEach(function (k) { if (params.get(k)) out.set(k, params.get(k)); });
    out.set(prefix, winner);
    out.set(prefix + 'sc', groupKeys.map(function (g) { return score[g]; }).join('.'));
    out.set(prefix + 'ax', meta.axes.map(function (k) { return scaled[k]; }).join('_'));

    if (bothMode && game === 'starrail' && !params.get('gi')) {
      out.set('mode', 'both');
      location.href = 'quiz-genshin.html?' + out.toString();
    } else {
      location.href = 'results.html?' + out.toString();
    }
  });

  show(0);
})();
