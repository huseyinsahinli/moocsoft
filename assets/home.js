// Moocsoft homepage enhancements. No storage, cookies or network requests:
// everything a visitor types stays in this page and is gone on reload.
(() => {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  /* Reveal sections as they scroll into view. */
  const revealed = [...document.querySelectorAll('[data-reveal]')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    revealed.forEach(element => observer.observe(element));
  } else {
    revealed.forEach(element => element.classList.add('is-in'));
  }

  /* Gentle 3D tilt of the hero artwork on precise pointers. */
  const stage = document.querySelector('[data-stage]');
  if (stage && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const hero = stage.closest('.home-hero');
    const inner = stage.firstElementChild;
    let frame = 0;
    hero.addEventListener('pointermove', event => {
      if (reduceMotion.matches) return;
      const box = hero.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        inner.style.setProperty('--px', x.toFixed(3));
        inner.style.setProperty('--py', y.toFixed(3));
      });
    });
    hero.addEventListener('pointerleave', () => {
      inner.style.setProperty('--px', '0');
      inner.style.setProperty('--py', '0');
    });
  }

  /* Timed riddle round. Riddles come from the static list, which stays the no-JS version. */
  const card = document.querySelector('[data-riddle]');
  const list = document.querySelector('[data-riddle-list]');
  if (card && list) {
    const riddles = [...list.querySelectorAll('li')].map(item => ({
      answer: Number(item.dataset.answer),
      question: item.querySelector('.riddle-q').innerHTML,
      text: [...item.querySelectorAll('.riddle-q span')].map(span => span.textContent).join(', '),
      hint: item.querySelector('.riddle-hint').textContent,
      why: item.querySelector('.riddle-why').innerHTML,
    }));
    const $ = selector => card.querySelector(selector);
    const board = $('[data-riddle-board]');
    const form = $('[data-riddle-form]');
    const input = form.elements.answer;
    const hintButton = $('[data-riddle-hint]');
    const submitButton = form.querySelector('[type="submit"]');
    const feedback = $('[data-riddle-feedback]');
    const label = $('[data-riddle-label]');
    const bars = [...$('[data-riddle-progress]').children];
    const timer = $('[data-riddle-timer]');
    const timerBar = timer.querySelector('.bar');
    const seconds = $('[data-riddle-seconds]');
    const clockToggle = $('[data-riddle-clock]');
    const next = $('[data-riddle-next]');
    const end = $('[data-riddle-end]');
    const confetti = $('[data-riddle-confetti]');
    const LIMIT = 10;
    const CIRCLE = 2 * Math.PI * 20;
    const finePointer = matchMedia('(pointer: fine)').matches;
    let index = 0, startedAt = 0, frame = 0, clockOn = true, answered = false;
    let results = [];

    card.hidden = false;
    timerBar.style.strokeDasharray = CIRCLE.toFixed(2);

    const setControls = enabled => {
      input.disabled = !enabled;
      hintButton.disabled = !enabled;
      submitButton.disabled = !enabled;
    };
    const say = (html, tone = '') => {
      feedback.className = 'riddle-feedback' + (tone ? ' is-' + tone : '');
      feedback.innerHTML = html;
    };
    const drawTimer = remaining => {
      const ratio = Math.max(remaining, 0) / LIMIT;
      timerBar.style.strokeDashoffset = (CIRCLE * (1 - ratio)).toFixed(2);
      seconds.textContent = clockOn ? String(Math.ceil(Math.max(remaining, 0))) : '∞';
      timer.classList.toggle('is-low', clockOn && remaining <= 3);
    };
    const stopClock = () => cancelAnimationFrame(frame);
    const tick = () => {
      const remaining = LIMIT - (performance.now() - startedAt) / 1000;
      drawTimer(remaining);
      if (remaining <= 0) return timeUp();
      frame = requestAnimationFrame(tick);
    };
    const paintProgress = () => bars.forEach((bar, i) => {
      bar.className = results[i] ? (results[i].solved ? 'is-done' : 'is-miss') : (i === index ? 'is-current' : '');
    });

    function show(i) {
      index = i;
      answered = false;
      card.classList.remove('is-idle', 'is-answered', 'is-correct', 'is-wrong');
      board.innerHTML = `<p class="sr-only">Riddle ${i + 1} of ${riddles.length}: ${riddles[i].text}</p><p class="riddle-q" aria-hidden="true">${riddles[i].question}</p>`;
      label.textContent = `Riddle ${i + 1} of ${riddles.length}`;
      input.value = '';
      setControls(true);
      say('');
      paintProgress();
      startedAt = performance.now();
      stopClock();
      drawTimer(LIMIT);
      if (clockOn) frame = requestAnimationFrame(tick);
      if (finePointer) input.focus({ preventScroll: true });
    }

    function settle(solved) {
      answered = true;
      stopClock();
      setControls(false);
      results[index] = { solved, time: (performance.now() - startedAt) / 1000 };
      paintProgress();
      card.classList.add('is-answered');
      next.textContent = index === riddles.length - 1 ? 'See your score →' : 'Next riddle →';
      next.focus({ preventScroll: true });
    }

    function timeUp() {
      if (answered) return;
      drawTimer(0);
      settle(false);
      say(`<strong>Time’s up.</strong> ${riddles[index].why}`, 'bad');
    }

    function burst() {
      if (reduceMotion.matches) return;
      const colors = ['#ff9878', '#76dfb4', '#f4efe6', '#c96a43'];
      confetti.innerHTML = Array.from({ length: 28 }, (_, i) => {
        const angle = (i / 28) * Math.PI * 2;
        const distance = 120 + Math.random() * 140;
        return `<i style="background:${colors[i % colors.length]};--x:${Math.cos(angle) * distance}px;--y:${Math.sin(angle) * distance - 40}px;--rot:${Math.random() * 540}deg"></i>`;
      }).join('');
      setTimeout(() => { confetti.innerHTML = ''; }, 1100);
    }

    function finish() {
      stopClock();
      const solved = results.filter(result => result.solved);
      const fastest = solved.length ? Math.min(...solved.map(result => result.time)) : 0;
      board.innerHTML = `<div class="riddle-done"><strong>${solved.length} / ${riddles.length}</strong><span>${solved.length === riddles.length ? 'A perfect round. ' : ''}${solved.length ? `Fastest answer: ${fastest.toFixed(1)} s.` : 'These were tough. Try the hints next time.'}</span></div>`;
      label.textContent = 'Round complete';
      card.classList.remove('is-answered', 'is-correct', 'is-wrong');
      card.classList.add('is-idle', 'is-finished');
      say('');
      end.hidden = false;
      setControls(false);
      drawTimer(clockOn ? 0 : LIMIT);
      if (solved.length >= 3) burst();
      end.querySelector('.install-link').focus({ preventScroll: true });
    }

    function start() {
      results = [];
      card.classList.remove('is-finished');
      end.hidden = true;
      show(0);
    }

    $('[data-riddle-start]').addEventListener('click', start);
    $('[data-riddle-again]').addEventListener('click', start);
    next.addEventListener('click', () => (index === riddles.length - 1 ? finish() : show(index + 1)));

    form.addEventListener('submit', event => {
      event.preventDefault();
      if (answered || input.disabled) return;
      const value = input.value.trim();
      if (!/^-?\d+$/.test(value)) {
        say('Type a whole number, then press <strong>Reply</strong>.');
        return;
      }
      if (Number(value) === riddles[index].answer) {
        card.classList.add('is-correct');
        settle(true);
        const time = results[index].time;
        burst();
        say(clockOn
          ? `<strong>Correct, in ${time.toFixed(1)} s.</strong> In a live battle, the ${Math.max(LIMIT - time, 0).toFixed(1)} s you had left would become your damage.`
          : `<strong>Correct.</strong> ${riddles[index].why}`, 'good');
      } else {
        card.classList.remove('is-wrong');
        void card.offsetWidth;
        card.classList.add('is-wrong');
        say(`<strong>${value} isn’t it.</strong> Try again${clockOn ? ' before the clock runs out' : ''}.`, 'bad');
        input.select();
      }
    });

    hintButton.addEventListener('click', () => say(`<strong>Hint:</strong> ${riddles[index].hint.replace(/^Hint:\s*/, '')}`));

    $('[data-riddle-keypad]').addEventListener('click', event => {
      const key = event.target.closest('button')?.dataset.key;
      if (!key || input.disabled) return;
      if (key === 'back') input.value = input.value.slice(0, -1);
      else if (key === 'clear') input.value = '';
      else if (input.value.length < 6) input.value += key;
    });

    clockToggle.addEventListener('click', () => {
      clockOn = !clockOn;
      clockToggle.setAttribute('aria-pressed', String(clockOn));
      clockToggle.textContent = clockOn ? 'Clock on' : 'Clock off';
      timer.classList.toggle('is-off', !clockOn);
      label.textContent = card.classList.contains('is-idle') && !results.length
        ? `5 riddles · ${clockOn ? '10 seconds each' : 'no time limit'}`
        : label.textContent;
      if (answered || card.classList.contains('is-idle')) { drawTimer(LIMIT); return; }
      stopClock();
      if (clockOn) { startedAt = performance.now(); drawTimer(LIMIT); frame = requestAnimationFrame(tick); }
      else drawTimer(LIMIT);
    });
  }

  /* Frugal goal planner: an on-page example, not a bank transfer or app import. */
  const planner = document.querySelector('[data-planner]');
  if (planner) {
    const field = name => planner.querySelector(`input[name="${name}"]`);
    const out = name => planner.querySelector(`[data-out="${name}"]`);
    const goal = field('goal'), saved = field('saved'), weeks = field('weeks');
    const ring = planner.querySelector('[data-ring]');
    const CIRCLE = 2 * Math.PI * 52;
    const whole = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
    const cents = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 });
    const update = () => {
      const target = Number(goal.value);
      saved.max = String(target);
      const have = Math.min(Number(saved.value), target);
      const span = Number(weeks.value);
      const remainingCents = Math.max(target - have, 0) * 100;
      const weeklyCents = Math.ceil(remainingCents / span);
      const percent = target ? have / target : 0;
      out('goal').textContent = whole.format(target);
      out('saved').textContent = whole.format(have);
      out('weeks').textContent = String(span);
      out('weekly').textContent = weeklyCents % 100 ? cents.format(weeklyCents / 100) : whole.format(weeklyCents / 100);
      ring.style.strokeDashoffset = (CIRCLE * (1 - percent)).toFixed(2);
      out('sentence').innerHTML = remainingCents === 0
        ? `Goal reached. Record the win in Frugal.<small>You are 100% of the way there.</small>`
        : `Set aside ${cents.format(weeklyCents / 100)} a week for ${span} week${span === 1 ? '' : 's'} to close the ${whole.format(remainingCents / 100)} gap.<small>You are ${Math.floor(percent * 100)}% of the way there${weeklyCents * span > remainingCents ? '; rounding up to the cent covers the full gap' : ''}.</small>`;
    };
    planner.addEventListener('input', update);
    update();
  }
})();
