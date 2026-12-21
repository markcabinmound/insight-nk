// InSight, демо-сайт. Простой скрипт без сборки.
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };

  // ---------- Данные студии (источники: услуги во ВКонтакте, 2ГИС, таблички) ----------
  var STEPS = [
    { tab: '6–7 лет', name: 'Starters', title: 'Starters для дошкольников', who: 'С 6–7 лет, обучение с нуля',
      desc: 'Самые первые шаги: буквы, звуки и чтение простых слов. Каждый урок построен как путешествие. Много песен, движения и творческих заданий.',
      mins: '45 мин', price: '625 ₽', form: 'Дошкольник, 6–7 лет' },
    { tab: '1–2 класс', name: 'Ступень 1', title: 'Ступень 1, курс Kid’s Box 1', who: '1–2 класс, 7–8 лет',
      desc: 'Основы языка и уверенное чтение: все звуки алфавита, открытый и закрытый слог, сочетания букв. Игры, песни, новые слова и нейрогимнастика.',
      after: 'После курса можно сдать международный тест в формате кембриджских экзаменов.',
      mins: '60 мин', price: '625 ₽', form: 'Школьник, 1–2 класс' },
    { tab: '2–3 класс', name: 'Ступень 2', title: 'Ступень 2, курс Kid’s Box 2', who: '2–3 класс, 8–9 лет, после первой ступени',
      desc: 'Читаем сложные сочетания букв и небольшие рассказы, разбираем простые времена. Развиваем чтение, аудирование, говорение и письмо. Сложные темы объясняем простым языком.',
      after: 'После курса можно сдать международный тест в формате кембриджских экзаменов.',
      mins: '60 мин', price: '625 ₽', form: 'Школьник, 2–3 класс' },
    { tab: '3–4 класс', name: 'Ступень 3', title: 'Ступень 3, курс Kid’s Box 3', who: '3–4 класс, 9–10 лет',
      desc: 'Чтение на весёлых комиксах, темы по возрасту, много новых слов. Больше слушаем и говорим: курс построен на коммуникативной методике.',
      after: 'После курса можно сдать международный тест в формате кембриджских экзаменов.',
      mins: '60 мин', price: '625 ₽', form: 'Школьник, 3–4 класс' },
    { tab: '11–12 лет', name: 'Teens', title: 'Teens, курс Go Getter 2', who: 'Подростки 11–12 лет',
      desc: 'Комиксы, видеоистории с ровесниками, культура англоговорящих стран и творческие проекты. Помогаем раскрепоститься и начать говорить.',
      mins: '60 мин', price: '625 ₽', form: 'Подросток, 11–12 лет' },
    { tab: 'Взрослые', name: 'Adults', title: 'Adults English', who: 'Взрослые, с любого уровня',
      desc: 'База для повседневной жизни, путешествий и общения за границей. Разбираем язык на живой речи, без нудных таблиц. Говорить начинаете с первого занятия.',
      mins: '', price: '800 ₽', form: 'Взрослый' }
  ];
  var WHO_SCHOOL = ['Дошкольник, подготовка к школе', '1–4 класс', '5–9 класс', '10–11 класс', 'Подготовка к ОГЭ', 'Подготовка к ЕГЭ'];
  var PHONE_ENG = '79196313126', PHONE_SCHOOL_TXT = '8 917 257-36-06', PHONE_SCHOOL = '+79172573606';

  var state = { step: 1, quiz: null };

  // ---------- Ступени ----------
  function renderStair() {
    var stair = $('stair');
    stair.innerHTML = '';
    STEPS.forEach(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 's' + i;
      b.style.setProperty('--i', i);
      b.setAttribute('role', 'tab');
      b.id = 'tab-' + i;
      b.setAttribute('aria-controls', 'stepcard');
      b.innerHTML = '<b></b><span></span>';
      b.firstChild.textContent = s.tab;
      b.lastChild.textContent = s.name;
      b.addEventListener('click', function () { selectStep(i); });
      stair.appendChild(b);
    });
    stair.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var n = (state.step + (e.key === 'ArrowRight' ? 1 : STEPS.length - 1)) % STEPS.length;
      selectStep(n);
      $('tab-' + n).focus();
      e.preventDefault();
    });
  }

  function selectStep(i) {
    state.step = i;
    var s = STEPS[i];
    Array.prototype.forEach.call($('stair').children, function (b, k) {
      b.setAttribute('aria-selected', k === i ? 'true' : 'false');
      b.tabIndex = k === i ? 0 : -1;
    });
    var card = $('stepcard');
    card.className = 'stepcard s' + i;
    card.setAttribute('aria-labelledby', 'tab-' + i);
    card.innerHTML = '';
    var left = el('div'), side = el('div', 'stepcard__side');
    left.appendChild(el('h3', '', s.title));
    left.appendChild(el('p', 'stepcard__who', s.who));
    var d = el('p', 'stepcard__desc', s.desc); d.style.marginTop = '14px';
    left.appendChild(d);
    if (s.after) left.appendChild(el('p', 'stepcard__after', s.after));
    var nums = el('div', 'stepcard__nums');
    nums.appendChild(num(s.price, 'за занятие'));
    if (s.mins) nums.appendChild(num(s.mins, 'длится урок'));
    var books = el('img', 'books');
    books.src = 'img/books.webp';
    books.alt = '';
    side.appendChild(books);
    side.appendChild(nums);
    var btn = el('a', 'btn btn--primary', 'Записаться на эту ступень');
    btn.href = '#zapis';
    btn.addEventListener('click', function () { setDir('eng'); $('f-who').value = s.form; });
    side.appendChild(btn);
    card.appendChild(left); card.appendChild(side);
  }
  function num(big, small) { var d = el('div'); d.appendChild(el('b', '', big)); d.appendChild(el('span', '', small)); return d; }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  // ---------- Форма ----------
  function fillWho() {
    var sel = $('f-who'), keep = sel.value;
    var list = $('f-dir-school').checked ? WHO_SCHOOL : STEPS.map(function (s) { return s.form; });
    sel.innerHTML = '';
    list.forEach(function (t) { var o = el('option', '', t); o.value = t; sel.appendChild(o); });
    if (list.indexOf(keep) > -1) sel.value = keep;
  }
  function setDir(dir) {
    $('sent').hidden = true;
    $('form').hidden = false;
    $('f-dir-eng').checked = dir !== 'school';
    $('f-dir-school').checked = dir === 'school';
    fillWho();
  }
  function digits(s) { return (s || '').replace(/\D/g, ''); }
  function prettyPhone(s) {
    var d = digits(s);
    if (d.length === 10) d = '7' + d;
    if (d.length !== 11 || !/^[78]/.test(d)) return null;
    d = '7' + d.slice(1);
    return '+7 ' + d.slice(1, 4) + ' ' + d.slice(4, 7) + '-' + d.slice(7, 9) + '-' + d.slice(9);
  }
  function setErr(input, errId, bad) {
    $(errId).hidden = !bad;
    if (input.type !== 'checkbox') input.setAttribute('aria-invalid', bad ? 'true' : 'false');
    return bad;
  }
  var lastMsg = '';
  function onSubmit(e) {
    e.preventDefault();
    var name = $('f-name').value.trim(), phone = prettyPhone($('f-phone').value);
    var bad = [
      setErr($('f-name'), 'e-name', !name) && $('f-name'),
      setErr($('f-phone'), 'e-phone', !phone) && $('f-phone'),
      setErr($('f-agree'), 'e-agree', !$('f-agree').checked) && $('f-agree')
    ].filter(Boolean);
    if (bad.length) { bad[0].focus(); return; }
    var school = $('f-dir-school').checked, note = $('f-note').value.trim();
    lastMsg = 'Здравствуйте! Хочу записаться в InSight.\n' +
      'Направление: ' + (school ? 'школьные предметы' : 'английский') + '\n' +
      'Имя: ' + name + '\nТелефон: ' + phone + '\nКого записываем: ' + $('f-who').value +
      (note ? '\nКомментарий: ' + note : '');
    $('sent-text').textContent = lastMsg;
    var wa = $('sent-wa');
    if (school) {
      $('sent-lead').textContent = 'Позвоните в кабинет B25 или скопируйте текст и отправьте его в удобный мессенджер.';
      wa.textContent = 'Позвонить ' + PHONE_SCHOOL_TXT;
      wa.href = 'tel:' + PHONE_SCHOOL;
    } else {
      $('sent-lead').textContent = 'Осталось отправить её в WhatsApp студии. Текст уже подставлен, останется нажать «Отправить».';
      wa.textContent = 'Отправить в WhatsApp';
      wa.href = 'https://wa.me/' + PHONE_ENG + '?text=' + encodeURIComponent(lastMsg);
    }
    $('form').hidden = true;
    $('sent').hidden = false;
    $('sent').focus();
  }
  function copyMsg() {
    var btn = $('sent-copy');
    var done = function () { btn.textContent = 'Скопировано'; setTimeout(function () { btn.textContent = 'Скопировать текст'; }, 1800); };
    try {
      navigator.clipboard.writeText(lastMsg).then(done, selectPre);
    } catch (err) { selectPre(); }
    function selectPre() {
      var r = document.createRange(); r.selectNodeContents($('sent-text'));
      var s = getSelection(); s.removeAllRanges(); s.addRange(r);
      btn.textContent = 'Текст выделен, скопируйте его';
    }
  }

  // ---------- Тест уровня ----------
  var TRACKS = {
    kids: { label: 'Школьник, 1–4 класс', hint: '9 вопросов. Можно проходить вместе с ребёнком', q: [
      ['Как по-английски «кошка»?', ['cat', 'cap', 'car'], 0],
      ['This is ___ apple.', ['a', 'an', 'two'], 1],
      ['В каком слове первый звук «ш»?', ['chip', 'ship', 'sip'], 1],
      ['She ___ a little brother.', ['have got', 'has got', 'is got'], 1],
      ['There ___ two books on the desk.', ['is', 'are', 'am'], 1],
      ['I ___ like milk.', ['don’t', 'doesn’t', 'isn’t'], 0],
      ['Yesterday we ___ to the park.', ['go', 'goes', 'went'], 2],
      ['A horse is ___ than a dog.', ['big', 'bigger', 'biggest'], 1],
      ['___ you swim when you were five?', ['Can', 'Could', 'Do'], 1]
    ] },
    teens: { label: 'Подросток, 5–8 класс', hint: '10 вопросов', q: [
      ['My sister ___ in Kazan.', ['live', 'lives', 'living'], 1],
      ['___ you like pizza?', ['Do', 'Does', 'Are'], 0],
      ['Look! It ___.', ['rains', 'is raining', 'rain'], 1],
      ['We ___ at home last night.', ['was', 'were', 'are'], 1],
      ['There isn’t ___ milk in the fridge.', ['some', 'any', 'a'], 1],
      ['I ___ my homework yesterday.', ['did', 'do', 'done'], 0],
      ['This film is ___ than that one.', ['more interesting', 'interestinger', 'most interesting'], 0],
      ['I have ___ been to London.', ['never', 'ever', 'yet'], 0],
      ['If it rains, we ___ at home.', ['stay', 'will stay', 'stayed'], 1],
      ['She ___ TV when I called.', ['watched', 'was watching', 'watches'], 1]
    ] },
    adults: { label: 'Взрослый', hint: '10 вопросов', q: [
      ['I ___ from Nizhnekamsk.', ['am', 'is', 'are'], 0],
      ['Where ___ she work?', ['do', 'does', 'is'], 1],
      ['I ___ coffee every morning.', ['drink', 'drinks', 'drinking'], 0],
      ['We ___ to Turkey last summer.', ['go', 'went', 'gone'], 1],
      ['How ___ does the ticket cost?', ['many', 'much', 'long'], 1],
      ['I’m ___ for my passport.', ['looking', 'look', 'looked'], 0],
      ['Have you ever ___ sushi?', ['eat', 'ate', 'eaten'], 2],
      ['You ___ show your ticket at the gate.', ['must', 'can to', 'are'], 0],
      ['If I ___ more time, I would travel more.', ['have', 'had', 'will have'], 1],
      ['The hotel ___ in 2019.', ['built', 'was built', 'is building'], 1]
    ] }
  };

  function verdict(track, score) {
    if (track === 'kids') {
      if (score <= 2) return { step: 1, text: 'Начинаем с чтения и первых фраз. Если ребёнок ещё не ходит в школу, подойдёт Starters.' };
      if (score <= 5) return { step: 2, text: 'Основы уже есть. Дальше простые времена, рассказы и больше разговора.' };
      if (score <= 7) return { step: 3, text: 'Хорошая база. Пора читать комиксы и говорить длиннее.' };
      return { step: 3, text: 'Отличный результат. Начать можно с третьей ступени, а после знакомства преподаватель скажет, не подойдёт ли группа постарше.' };
    }
    if (track === 'teens') {
      if (score <= 3) return { step: 4, text: 'Сначала закроем пробелы в основах, потом пойдём по курсу. Так бывает часто, это быстро исправляется.' };
      if (score <= 7) return { step: 4, text: 'Уровень подходит для курса Go Getter 2: проекты, видео и много разговора.' };
      return { step: 4, text: 'Результат выше программы курса. Напишите нам, подберём группу или индивидуальные занятия.' };
    }
    if (score <= 3) return { step: 5, text: 'Начальный уровень. Начнём с базы для поездок и повседневных ситуаций.' };
    if (score <= 7) return { step: 5, text: 'База есть. Будем разговаривать и приводить грамматику в систему.' };
    return { step: 5, text: 'Уверенная база. Упор сделаем на живую речь и снятие барьера.' };
  }

  function openQuiz() {
    var d = $('quiz');
    if (!state.quiz) state.quiz = { track: null, i: 0, ans: [] };
    drawQuiz();
    if (!d.open) { try { d.showModal(); } catch (e) { d.setAttribute('open', ''); } }
  }
  function closeQuiz() {
    var d = $('quiz');
    if (d.open) d.close();
    if (location.hash === '#test') { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
  }
  function drawQuiz() {
    var q = state.quiz, body = $('quiz-body');
    body.innerHTML = '';
    $('back').hidden = !!(!q.track || q.i >= TRACKS[q.track].q.length);
    $('quiz-title').textContent = q.track ? TRACKS[q.track].label : 'Тест уровня английского';
    if (!q.track) {
      body.appendChild(el('h2', '', 'Кто проходит тест?'));
      body.appendChild(el('p', 'quiz__lead', 'Выберите группу. Начнём с простых вопросов и постепенно перейдём к сложным.'));
      var opts = el('div', 'quiz__opts');
      Object.keys(TRACKS).forEach(function (k) {
        var b = el('button'); b.type = 'button';
        b.appendChild(document.createTextNode(TRACKS[k].label));
        b.appendChild(el('small', '', TRACKS[k].hint));
        b.addEventListener('click', function () { q.track = k; q.i = 0; q.ans = []; drawQuiz(); });
        opts.appendChild(b);
      });
      body.appendChild(opts);
      body.appendChild(noteP('Дошкольникам тест не нужен: они начинают с курса Starters.'));
      return;
    }
    var T = TRACKS[q.track];
    if (q.i >= T.q.length) { drawResult(T); return; }
    var item = T.q[q.i];
    var prog = el('div', 'quiz__prog');
    T.q.forEach(function (_, k) { var i = el('i'); if (k <= q.i) i.className = 'on'; prog.appendChild(i); });
    body.appendChild(prog);
    body.appendChild(el('p', 'quiz__num', 'Вопрос ' + (q.i + 1) + ' из ' + T.q.length));
    var h = el('p', 'quiz__q', item[0]); h.lang = /[а-я]/i.test(item[0]) ? 'ru' : 'en';
    body.appendChild(h);
    if (item[0].indexOf('___') > -1) body.appendChild(el('p', 'quiz__hint', 'Выберите слово вместо пропуска'));
    var o = el('div', 'quiz__opts answers');
    item[1].forEach(function (text, k) {
      var b = el('button', '', text); b.type = 'button'; b.lang = 'en';
      b.setAttribute('aria-pressed', String(q.ans[q.i] === k));
      b.addEventListener('click', function () { q.ans[q.i] = k; q.i++; drawQuiz(); });
      o.appendChild(b);
    });
    body.appendChild(o);
    body.scrollTop = 0;
    h.tabIndex = -1;
    h.focus({preventScroll:true});
  }
  function noteP(t) { var p = el('p', 'quiz__note', t); p.style.marginTop = '18px'; return p; }
  function drawResult(T) {
    var q = state.quiz, body = $('quiz-body');
    var score = T.q.reduce(function (n, item, k) { return n + (q.ans[k] === item[2] ? 1 : 0); }, 0);
    var v = verdict(q.track, score), s = STEPS[v.step];
    var box = el('div', 'quiz__res');
    box.appendChild(el('p', 'quiz__num', 'Результат: ' + score + ' из ' + T.q.length));
    box.appendChild(el('h2', '', 'Вам подойдёт'));
    var badge = el('div', 'quiz__badge s' + v.step);
    badge.appendChild(document.createTextNode(s.title));
    badge.appendChild(el('small', '', s.who));
    box.appendChild(badge);
    box.appendChild(el('p', '', v.text));
    var foot = el('div', 'quiz__foot');
    var go = el('a', 'btn btn--primary btn--big', 'Записаться с этим результатом');
    go.href = '#zapis';
    go.addEventListener('click', function () {
      setDir('eng');
      $('f-who').value = q.track === 'adults' ? 'Взрослый' : s.form;
      $('f-note').value = 'Тест уровня: ' + score + ' из ' + T.q.length + ' (' + T.label.toLowerCase() + '). Рекомендация: ' + s.name + '.';
      selectStep(v.step);
      var d = $('quiz'); if (d.open) d.close();
    });
    var again = el('button', 'linkbtn', 'Пройти ещё раз'); again.type = 'button';
    again.addEventListener('click', function () { state.quiz = { track: null, i: 0, ans: [] }; drawQuiz(); });
    foot.appendChild(go); foot.appendChild(again);
    box.appendChild(foot);
    box.appendChild(el('p', 'quiz__note', 'Тест ориентировочный. Точную группу преподаватель подберёт после знакомства.'));
    body.appendChild(box);
  }

  // ---------- Пазл с наклейками в кабинете родителя ----------
  function piecePath(x, y, w, h, e, r) {
    var n = r * 0.72, d = 'M' + x + ' ' + y;
    function arc(dx, dy, s) { return 'a' + r + ' ' + r + ' 0 1 ' + s + ' ' + dx + ' ' + dy; }
    if (e[0]) d += 'H' + (x + w / 2 - n) + arc(2 * n, 0, e[0] > 0 ? 1 : 0);
    d += 'H' + (x + w);
    if (e[1]) d += 'V' + (y + h / 2 - n) + arc(0, 2 * n, e[1] > 0 ? 1 : 0);
    d += 'V' + (y + h);
    if (e[2]) d += 'H' + (x + w / 2 + n) + arc(-2 * n, 0, e[2] > 0 ? 1 : 0);
    d += 'H' + x;
    if (e[3]) d += 'V' + (y + h / 2 + n) + arc(0, -2 * n, e[3] > 0 ? 1 : 0);
    return d + 'Z';
  }
  function drawBoard() {
    var svg = $('board'), NS = 'http://www.w3.org/2000/svg', cols = 5, rows = 4, S = 100, got = 14;
    var H = function (r, c) { return (r + c) % 2 ? 1 : -1; }, V = function (r, c) { return (r + c) % 2 ? -1 : 1; };
    var on = [], off = [];
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
      var e = [r ? -V(r - 1, c) : 0, c < cols - 1 ? H(r, c) : 0, r < rows - 1 ? V(r, c) : 0, c ? -H(r, c - 1) : 0];
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('d', piecePath(10 + c * S, 10 + r * S, S, S, e, 15));
      var idx = r * cols + c;
      if (idx < got) { p.setAttribute('fill', 'url(#reward)'); on.push(p); }
      else { p.setAttribute('class', 'off'); off.push(p); }
    }
    off.concat(on).forEach(function (p) { svg.appendChild(p); });
  }

  // Кабинет показывает один учебный месяц на примере вымышленной ученицы.
  var siteTitle = document.title;
  function showScreen(hash) {
    var tabs = document.querySelectorAll('.tabs a');
    var active = Array.from(tabs).find(function (a) { return a.hash === '#' + hash; });
    if (!active) return false;
    var screen = hash.split('/')[1] || 'home';
    if ($('inbox').open) $('inbox').close();
    tabs.forEach(function (a) {
      if (a === active) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.querySelectorAll('[data-screen]').forEach(function (page) {
      page.hidden = page.dataset.screen !== screen;
    });
    document.title = active.textContent.trim() + ' · Кабинет родителя InSight';
    return true;
  }

  function setupCabinet() {
    var storageKey = 'insight.demo.dec26';
    var tasks = Array.from($('homework').querySelectorAll('input'));
    var demo = {};
    try { demo = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch (e) {}
    function save() {
      try { localStorage.setItem(storageKey, JSON.stringify(demo)); } catch (e) {}
    }
    function renderDemo() {
      var count = 0;
      tasks.forEach(function (input, i) {
        input.checked = !!(demo.checks && demo.checks[i]);
        if (input.checked) count++;
      });
      var left = tasks.length - count;
      $('remaining').textContent = ['Всё готово', 'Ещё 1 задание', 'Ещё 2 задания', 'Ещё 3 задания'][left];
      $('task-fill').style.width = (count / tasks.length * 100) + '%';
      $('done').textContent = left ? 'Выполнено ' + count + ' из ' + tasks.length : 'Все задания выполнены!';
      $('notifications').classList.toggle('unread', !demo.read);
      $('notifications').setAttribute('aria-label', demo.read ? 'Уведомления' : 'Новые уведомления');
    }
    $('homework').addEventListener('change', function () {
      demo.checks = tasks.map(function (input) { return input.checked; });
      $('reset-status').textContent = '';
      save();
      renderDemo();
    });
    renderDemo();
    $('notifications').onclick = function () {
      demo.read = true;
      save();
      renderDemo();
      $('inbox').showModal();
    };
    $('inbox-close').onclick = function () { $('inbox').close(); };
    $('inbox').onclick = function (e) {
      if (e.target.closest('a')) $('inbox').close();
    };
    // В декабре 2026 года первый день месяца — вторник.
    var topics = {1:'Моя семья',3:'Мой дом',8:'В школе',10:'Домашние животные',
      15:'В зоопарке',17:'Читаем рассказ о животных',22:'Животные · Has it got…?',
      24:'Описываем животных',29:'Зимние каникулы'};
    var dates = Object.keys(topics).map(Number);
    var selected;
    function pickDay(day) {
      selected = day;
      Array.from($('days').children).forEach(function (b, i) {
        b.setAttribute('aria-pressed', String(day === i + 1));
      });
      var weekday = ['Понедельник','Вторник','Среда','Четверг','Пятница','Суббота','Воскресенье'][day % 7];
      $('lesson-day').textContent = weekday + ', ' + day + ' декабря';
      $('lesson-info').hidden = !topics[day];
      $('free-day').hidden = !!topics[day];
      $('topic').textContent = topics[day] || '';
      $('next-date').textContent = day < 29 ? 'Следующее занятие' : 'К уроку 22 декабря';
    }
    for (var day = 1; day <= 31; day++) {
      var button = el('button', topics[day] ? 'has-lesson' : '', day);
      button.setAttribute('aria-label', day + ' декабря' + (topics[day] ? ', занятие' : ''));
      $('days').appendChild(button);
    }
    $('days').onclick = function (e) {
      if (e.target.matches('button')) pickDay(Number(e.target.textContent));
    };
    $('next-date').onclick = function () {
      pickDay(dates.find(function (n) { return n > selected; }) || 22);
    };
    document.querySelectorAll('.ticket, #inbox a[href="#kabinet/schedule"]').forEach(function (a) {
      a.onclick = function () { pickDay(22); };
    });
    pickDay(22);

    var words = [['tiger','тигр'],['lion','лев'],['elephant','слон'],['giraffe','жираф'],['monkey','обезьяна']];
    var word = 0, flipped = false;
    function showWord(delta) {
      word = (word + delta + words.length) % words.length;
      flipped = delta === 0 ? !flipped : false;
      var term = el('b', '', words[word][flipped ? 1 : 0]);
      term.lang = flipped ? 'ru' : 'en';
      $('flash').replaceChildren(term, el('small', '', flipped ? 'Показать слово' : 'Показать перевод'));
      $('word-number').textContent = (word + 1) + ' из ' + words.length;
    }
    $('flash').onclick = function () { showWord(0); };
    $('word-prev').onclick = function () { showWord(-1); };
    $('word-next').onclick = function () { showWord(1); };
    showWord(words.length);
    $('reset-demo').onclick = function () {
      demo = {};
      save();
      renderDemo();
      pickDay(22);
      word = 0;
      showWord(words.length);
      $('reset-status').textContent = 'Демо вернулось к началу.';
    };
    document.querySelectorAll('.tabs a').forEach(function (a) {
      a.addEventListener('click', function () { if (location.hash === a.hash) window.scrollTo(0, 0); });
    });
  }

  // ---------- Переходы ----------
  function route() {
    var h = location.hash.slice(1);
    if (h !== 'test' && $('quiz').open) closeQuiz();
    var cab = showScreen(h);
    if (!cab) document.title = siteTitle;
    var was = !$('cab').hidden;
    $('cab').hidden = !cab;
    $('site').hidden = cab;
    if (cab) {
      window.scrollTo(0, 0);
      var heading = $('cab').querySelector('[data-screen]:not([hidden]) h1');
      heading.tabIndex = -1;
      heading.focus({preventScroll:true});
      return;
    }
    if (h === 'test') { openQuiz(); return; }
    if (was) { var t = h && $(h); if (t) t.scrollIntoView(); else window.scrollTo(0, 0); }
  }

  function start(saved) {
    var toggle = $('toggle');
    function showMenu(open) {
      toggle.setAttribute('aria-expanded', String(open));
      $('menu').classList.toggle('expanded', open);
    }
    toggle.addEventListener('click', function () {
      showMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('click', function (e) {
      if (!toggle.contains(e.target)) showMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        showMenu(false);
        toggle.focus();
      }
    });
    setupCabinet();
    renderStair();
    fillWho();
    drawBoard();
    saved = saved || {};
    selectStep(typeof saved.step === 'number' && STEPS[saved.step] ? saved.step : 1);
    if (saved.form) {
      setDir(saved.form.dir);
      ['name', 'phone', 'who', 'note'].forEach(function (k) { if (saved.form[k]) $('f-' + k).value = saved.form[k]; });
      $('f-agree').checked = !!saved.form.agree;
    }
    if (saved.quiz && saved.quiz.track && TRACKS[saved.quiz.track]) state.quiz = saved.quiz;

    $('f-dir-eng').addEventListener('change', fillWho);
    $('f-dir-school').addEventListener('change', fillWho);
    $('form').addEventListener('submit', onSubmit);
    $('sent-copy').addEventListener('click', copyMsg);
    $('sent-back').addEventListener('click', function () { $('sent').hidden = true; $('form').hidden = false; $('f-name').focus(); });
    ['f-name', 'f-phone'].forEach(function (id) {
      $(id).addEventListener('input', function () { if ($(id).getAttribute('aria-invalid') === 'true') setErr($(id), 'e-' + id.slice(2), false); });
    });
    $('f-agree').addEventListener('change', function () { if ($('f-agree').checked) $('e-agree').hidden = true; });

    document.querySelectorAll('a[href="#test"]').forEach(function (a) {
      a.addEventListener('click', function () { if (location.hash === '#test') openQuiz(); });
    });
    document.querySelectorAll('a[data-dir="school"]').forEach(function (a) {
      a.addEventListener('click', function () { setDir('school'); });
    });
    $('back').addEventListener('click', function () {
      var q = state.quiz;
      if (q.i > 0) q.i--;
      else state.quiz = { track: null, i: 0, ans: [] };
      drawQuiz();
    });
    $('quiz-close').addEventListener('click', closeQuiz);
    $('quiz').addEventListener('close', closeQuiz);
    $('quiz').addEventListener('click', function (e) { if (e.target === $('quiz')) closeQuiz(); });

    var gal = $('gallery');
    var viewer = $('viewer'), photos = gal.querySelectorAll('img'), current = 0;
    function showPhoto(index) {
      current = (index + photos.length) % photos.length;
      $('photo').src = photos[current].src;
      $('photo').alt = photos[current].alt;
      $('counter').textContent = (current + 1) + ' из ' + photos.length;
    }
    photos.forEach(function (photo, index) {
      photo.parentElement.addEventListener('click', function () {
        showPhoto(index);
        viewer.showModal();
      });
    });
    $('previous').onclick = function () { showPhoto(current - 1); };
    $('following').onclick = function () { showPhoto(current + 1); };
    $('viewer-close').onclick = function () { viewer.close(); };
    viewer.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') showPhoto(current - 1);
      if (e.key === 'ArrowRight') showPhoto(current + 1);
    });
    viewer.onclick = function (e) { if (e.target === viewer) viewer.close(); };
    function galMove(dir) { var f = gal.querySelector('figure'); gal.scrollBy({ left: dir * (f.offsetWidth + 14), behavior: 'auto' }); }
    $('galPrev').addEventListener('click', function () { galMove(-1); });
    $('galNext').addEventListener('click', function () { galMove(1); });
    gal.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { galMove(1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { galMove(-1); e.preventDefault(); }
    });

    window.addEventListener('hashchange', route);
    route();
  }

  // Сохраняем введённое, если страницу перезагрузит новая версия
  var hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) {
    hot.snapshot(function () {
      return {
        step: state.step,
        quiz: state.quiz,
        form: {
          dir: $('f-dir-school').checked ? 'school' : 'eng',
          name: $('f-name').value, phone: $('f-phone').value,
          who: $('f-who').value, note: $('f-note').value, agree: $('f-agree').checked
        }
      };
    });
  }
  if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || {});
})();
