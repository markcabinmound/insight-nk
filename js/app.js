'use strict';

const $ = id => document.getElementById(id);
const menu = $('menu');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  $('nav').classList.toggle('open', open);
}
menu.onclick = () => toggleMenu(!$('nav').classList.contains('open'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('nav').classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

const gallery = [
  ['mural', 'Пазлы на стене класса InSight'],
  ['class-blue', 'Парты и стеллаж с учебниками'],
  ['class-logo', 'Класс с голубой и жёлтой стенами'],
  ['lounge', 'Зона ожидания с диваном'],
  ['arrows', 'Цветные указатели в студии'],
  ['logo-wall', 'Логотип InSight у входа']
];
let photo = 0;
function movePhoto(delta) {
  photo = (photo + delta + gallery.length) % gallery.length;
  $('photo').src = 'img/' + gallery[photo][0] + '.webp';
  $('photo').alt = gallery[photo][1];
  $('counter').textContent = (photo + 1) + ' / ' + gallery.length;
}
$('prev').onclick = () => movePhoto(-1);
$('next').onclick = () => movePhoto(1);

const dialog = $('booking');
const form = $('request');
const {parent: person, phone} = form.elements;
const choice = {age:'', level:'', dates:0, time:''};
const headings = ['Запись на пробный урок', 'Когда вам удобно?', 'Ваши контакты', 'Проверьте заявку'];
let step = 0;
function showStep(index) {
  step = index;
  $('progress').textContent = step === 3 ? 'Заявка на пробный урок' : 'Шаг ' + (step + 1) + ' из 3';
  $('back').hidden = !step;
  $('book-title').textContent = headings[step];
  [...form.querySelectorAll('.part')].forEach((part,i) => part.hidden = i !== step);
  $('forward').hidden = step === 3;
  $('forward').firstElementChild.textContent = ['Выбрать время','Далее','Проверить заявку'][step] || '';
  $('error').textContent = '';
  $('copy').textContent = 'Скопировать заявку';
  if (step === 1) renderMonth();
  if (step === 2) $('selection').textContent = summary();
  if (step === 3) {
    $('message').textContent = 'Здравствуйте! Хочу записать ребёнка на пробный урок английского в InSight.\n\n' +
      summary() + '\n\n' + person.value.trim() + ', ' + phone.value.trim() + '\nПодскажите, получится ли прийти в это время?';
    $('send').href = 'https://wa.me/79196313126?text=' + encodeURIComponent($('message').textContent);
  } else {
    $('send').removeAttribute('href');
    $('message').textContent = '';
  }
  $('book-title').focus({preventScroll:true});
  dialog.scrollTop = 0;
}
function option(id, value, label = value) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.setAttribute('aria-pressed', String(choice[id] === value));
  button.onclick = () => {
    choice[id] = value;
    if (id === 'age') $('other').hidden = value !== 'Другой возраст';
    $(id).querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    $('error').textContent = '';
  };
  $(id).append(button);
  return button;
}
['6–7 лет','7–10 лет','11–12 лет','Другой возраст'].forEach(value => option('age',value));
['Начинаем с нуля','Знаем отдельные слова','Уже читаем и говорим','Нужна помощь с оценкой уровня'].forEach(value => option('level',value));
['Утром','Днём','Вечером'].forEach(value => option('time',value));

// Calendar values use UTC midnight as a date key, with "today" in Nizhnekamsk.
function today() {
  const local = new Date(Date.now() + 3 * 3600000);
  return Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate());
}
const day = 86400000;
function monthStart(offset) {
  const base = new Date(today() + day);
  return Date.UTC(base.getUTCFullYear(), base.getUTCMonth() + offset, 1);
}
function formatDate(value, options) {
  return new Date(value).toLocaleDateString('ru-RU', {timeZone:'UTC', ...options});
}
const longDate = value => formatDate(value, {day:'numeric', month:'long', year:'numeric'});
let offset = 0;
function renderMonth() {
  const start = monthStart(offset);
  const end = monthStart(offset + 1);
  $('earlier').disabled = offset === 0;
  $('later').disabled = offset === 2;
  $('month').textContent = formatDate(start, {month:'long'}) + ' ' + new Date(start).getUTCFullYear();
  $('dates').replaceChildren();
  for (const name of ['Пн','Вт','Ср','Чт','Пт','Сб','Вс']) {
    const span = document.createElement('span');
    span.textContent = name;
    $('dates').append(span);
  }
  const first = (new Date(start).getUTCDay()+6)%7;
  for (let date=start; date<end; date+=day) {
    const button = option('dates',date,new Date(date).getUTCDate());
    button.setAttribute('aria-label',longDate(date));
    button.disabled = date <= today();
    if (date === start) button.style.gridColumnStart = first + 1;
  }
}
function changeMonth(delta) {
  offset += delta;
  choice.dates = 0;
  renderMonth();
}
$('earlier').onclick = () => changeMonth(-1);
$('later').onclick = () => changeMonth(1);
function summary() {
  const age = $('other').hidden ? choice.age : 'Возраст — ' + form.elements.ageYears.value.trim() + ' г.';
  return age + ' · ' + choice.level + '\nУдобно ' + longDate(choice.dates) + ' ' + choice.time.toLowerCase();
}
function fail(message, field) {
  $('error').textContent = message;
  if (field) field.focus();
  $('error').scrollIntoView({block:'nearest'});
}
form.oninput = () => $('error').textContent = '';
form.onsubmit = event => {
  event.preventDefault();
  if (step === 0) {
    if (!choice.age) return fail('Выберите возраст ребёнка.');
    if (!$('other').hidden && !/^[1-9]\d?$/.test(form.elements.ageYears.value.trim())) {
      return fail('Укажите возраст в годах.', form.elements.ageYears);
    }
    if (!choice.level) return fail('Укажите, занимался ли ребёнок английским.');
  }
  if (step === 1 || step === 2) {
    if (choice.dates <= today()) {
      if (step === 2) showStep(1);
      return fail('Выберите будущую дату.');
    }
    if (!choice.time) return fail('Выберите удобное время.');
  }
  if (step === 2) {
    if (!/\p{L}/u.test(person.value)) return fail('Напишите ваше имя.',person);
    const digits = phone.value.replace(/\D/g,'');
    if (!/^\+?[\d\s()-]+$/.test(phone.value.trim()) || !/^(?:7|8)?[3489]\d{9}$/.test(digits)) {
      return fail('Проверьте номер. Например, +7 900 123-45-67.',phone);
    }
    const n = digits.slice(-10);
    phone.value = '+7 ' + n.slice(0,3) + ' ' + n.slice(3,6) + '-' + n.slice(6,8) + '-' + n.slice(8);
  }
  if (step < 3) showStep(step+1);
};
$('back').onclick = () => showStep(step-1);
$('change').onclick = () => showStep(0);
$('copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('message').textContent);
    $('copy').textContent = 'Заявка скопирована';
  } catch {
    const selection = window.getSelection();
    selection.selectAllChildren($('message'));
    fail('Текст выделен. Скопируйте его через меню устройства.');
  }
};
function openBooking(group) {
  if (group) {
    [...$('age').children].find(button => button.textContent === group)?.click();
  }
  if (choice.dates <= today()) {
    choice.dates = 0;
    offset = 0;
  }
  dialog.showModal();
  showStep(0);
}
document.querySelectorAll('a[href="#zapis"]').forEach(link => {
  link.onclick = event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    history.pushState({booking:true}, '', '#zapis');
    openBooking(link.dataset.group);
  };
});
$('close').onclick = () => dialog.close();
dialog.onclick = event => {
  if (event.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
};
dialog.onclose = () => {
  if (location.hash !== '#zapis') return;
  if (history.state?.booking) history.back();
  else history.replaceState(null, '', location.pathname + location.search);
};
function route() {
  if (location.hash === '#zapis') {
    if (!dialog.open) openBooking();
  } else if (dialog.open) dialog.close();
}
window.addEventListener('hashchange', route);
route();
