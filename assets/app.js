(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const KEY = 'perch-demo-v1';
  const MIN = 6e4;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const now0 = Date.now();
  const round5 = (t) => Math.ceil(t / (5 * MIN)) * 5 * MIN;
  // a generated day around the visitor's clock
  const SCHEDULE = [
    [-150, 'Morning pages', 'At the desk'], [-45, 'Stretch break', '10 minutes'],
    [24, 'Sketch review', 'Video call · 30 min'], [95, 'Water the plants', 'Kitchen window'],
    [170, 'Read 20 pages', 'The blue book'], [260, 'Evening walk', 'Around the park']
  ].map(([m, t, s]) => ({ at: round5(now0 + m * MIN) - (m === 24 ? 0 : 0), title: t, sub: s }));
  SCHEDULE[2].at = now0 + 24 * MIN;
  let st = {}; try { st = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
  const rems = Array.isArray(st.rems) ? st.rems : [
    { t: 'Send the slides', at: '10:30', done: false }, { t: 'Pick up dry cleaning', at: '5:30', done: false }, { t: 'Book the camping spot', at: '', done: true }
  ];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ rems })); } catch (e) {} };
  const fmt = (t) => new Date(t).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });

  /* nudges: one short line at a time */
  let queue = [], quietUntil = 0;
  function buildQueue() {
    const n = Date.now();
    const next = SCHEDULE.find(e => e.at > n);
    queue = [];
    if (next) queue.push({ kind: 'event', ref: next, text: () => `${next.title} starts in ${Math.max(1, Math.round((next.at - Date.now()) / MIN))} minutes.` });
    rems.filter(r => !r.done).forEach(r => queue.push({ kind: 'rem', ref: r, text: () => `Don't forget: ${r.t.toLowerCase()}.` }));
    queue.push({ kind: 'idle', text: () => 'Drink some water. I\u2019ll wait.' });
  }
  function showNudge(fromAction) {
    const box = $('#nudge');
    if (Date.now() < quietUntil) {
      box.textContent = `Quiet until ${fmt(quietUntil)}.`; $('#pills').hidden = true; $('#waiting').textContent = 'I\u2019ll keep my thoughts to myself.';
      crane('sleep'); say(''); return;
    }
    $('#pills').hidden = !queue.length;
    const q = queue[0];
    box.style.opacity = 0;
    setTimeout(() => { box.textContent = q ? q.text() : 'All clear. Nothing waiting.'; box.style.opacity = 1; }, fromAction && !reduce ? 220 : 0);
    const more = Math.max(0, queue.length - 1);
    $('#waiting').textContent = more ? `${more} more, waiting quietly` : '';
    crane('awake');
    if (q) { glance(); say(q.text()); } else say('');
  }
  $('#pills').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const a = b.dataset.a, q = queue[0];
    if (a === 'ok' && q) {
      if (q.kind === 'rem') { q.ref.done = true; save(); renderRems(); }
      queue.shift();
      if (rems.length && rems.every(r => r.done)) celebrate();
    } else if (a === 'later' && q) { queue.push(queue.shift()); }
    else if (a === 'quiet') { quietUntil = Date.now() + 30 * MIN; }
    showNudge(true);
  });

  /* crane behaviour */
  const svg = $('#crane'), head = $('#head');
  let speechT = 0;
  function say(t) {
    const s = $('#speech'); clearTimeout(speechT); return;
    if (!t) { s.classList.remove('on'); return; }
    s.textContent = t; s.classList.add('on');
    speechT = setTimeout(() => s.classList.remove('on'), 6000);
  }
  function crane(mode) { svg.classList.toggle('sleep', mode === 'sleep'); }
  function glance() { if (reduce) return; head.style.transform = 'rotate(-10deg)'; setTimeout(() => { head.style.transform = ''; }, 1400); }
  function celebrate() { svg.classList.remove('flap'); void svg.offsetWidth; svg.classList.add('flap'); say('Everything checked off. Nice work.'); }
  document.addEventListener('pointermove', (e) => {
    if (reduce || svg.classList.contains('sleep')) return;
    const r = svg.getBoundingClientRect(), cx = r.left + r.width * 0.78, cy = r.top + r.height * 0.45;
    const ang = Math.max(-16, Math.min(14, Math.atan2(e.clientY - cy, e.clientX - cx) * 12));
    head.style.transform = `rotate(${(e.clientX < cx ? -ang * 0.4 : ang * 0.6).toFixed(1)}deg)`;
  });
  setInterval(() => { if (reduce) return; const eye = $('#eye'); eye.setAttribute('r', '0.4'); setTimeout(() => eye.setAttribute('r', '1.8'), 160); }, 4200);

  /* clock + schedule */
  function partOfDay(h) { return h < 5 ? 'Late night' : h < 12 ? 'Morning' : h < 17 ? 'Afternoon' : h < 21 ? 'Evening' : 'Night'; }
  function tick() {
    const d = new Date(), h = d.getHours();
    const parts = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit', hour12: true }).formatToParts(d);
    $('#hh').textContent = (parts.find(p => p.type === 'hour') || {}).value || h;
    $('#mm').textContent = String(d.getMinutes()).padStart(2, '0');
    $('#ap').textContent = ((parts.find(p => p.type === 'dayPeriod') || {}).value || '').toUpperCase();
    $('#when').textContent = `${partOfDay(h)} · ${d.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}`;
    $('#clock').setAttribute('aria-label', d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }));
    const n = Date.now(), next = SCHEDULE.find(e => e.at > n);
    if (next) {
      const mins = Math.max(1, Math.round((next.at - n) / MIN));
      $('#next-lbl').textContent = `Next · in ${mins < 60 ? mins + ' min' : Math.round(mins / 60) + ' h'}`;
      $('#next-t').textContent = next.title; $('#next-s').textContent = `${fmt(next.at)} · ${next.sub}`;
    } else { $('#next-lbl').textContent = 'Next'; $('#next-t').textContent = 'Nothing else today'; $('#next-s').textContent = 'Enjoy the evening.'; }
    const t0 = SCHEDULE[0].at - 40 * MIN, t1 = SCHEDULE[SCHEDULE.length - 1].at + 40 * MIN;
    const pos = (t) => (6 + 88 * Math.min(1, Math.max(0, (t - t0) / (t1 - t0)))).toFixed(2) + '%';
    $('#today').innerHTML = SCHEDULE.map((e, i) => `<li class="${e.at < n ? 'past' : e === next ? 'now' : ''}" style="left:${pos(e.at)};--th:${18 + (i % 2) * 36}px"><div class="tag" style="--r:${i % 2 ? 2 : -2}deg"><time>${fmt(e.at)}</time>${e.title}</div></li>`).join('');
    $('#bird').style.left = pos(n);
    document.body.classList.remove('morning', 'afternoon', 'evening', 'night');
    document.body.classList.add(h < 5 || h >= 21 ? 'night' : h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening');
    if (!tick.scrolled) { tick.scrolled = true; const sc = $('#scene'); if (sc.scrollWidth > sc.clientWidth) sc.scrollLeft = $('#bird').offsetLeft - sc.clientWidth / 2; }
  }

  /* reminders */
  function renderRems() {
    const ul = $('#rems'); ul.innerHTML = '';
    rems.forEach((r, i) => {
      const li = document.createElement('li'); li.className = r.done ? 'done' : '';
      li.innerHTML = `<button aria-pressed="${r.done}" aria-label="${r.done ? 'Mark not done' : 'Mark done'}: ${r.t.replace(/"/g, '')}">${r.done ? '✓' : ''}</button><span></span><small>${r.at}</small>`;
      li.querySelector('span').textContent = r.t;
      li.querySelector('button').addEventListener('click', () => { r.done = !r.done; save(); renderRems(); buildQueue(); showNudge(true); if (rems.every(x => x.done)) celebrate(); const again = $('#rems').children[i]; if (again) again.querySelector('button').focus(); });
      ul.appendChild(li);
    });
  }
  $('#add').addEventListener('click', () => { const f = $('#add-form'); f.hidden = !f.hidden; if (!f.hidden) $('#add-in').focus(); });
  $('#add-form').addEventListener('submit', (e) => { e.preventDefault(); const v = $('#add-in').value.trim(); if (!v) return; rems.push({ t: v, at: '', done: false }); $('#add-in').value = ''; $('#add-form').hidden = true; save(); renderRems(); buildQueue(); showNudge(true); });

  /* focus mode */
  $('#focus').addEventListener('click', (e) => {
    const on = !document.body.classList.contains('focus');
    document.body.classList.toggle('focus', on); e.currentTarget.setAttribute('aria-pressed', String(on));
    if (on) { crane('sleep'); say(''); } else showNudge(true);
  });

  $('#stars').innerHTML = Array.from({ length: 60 }, (_, i) => `<i style="left:${(i * 37.7) % 100}%;top:${(i * 23.3) % 60}%"></i>`).join('');
  tick(); renderRems(); buildQueue(); showNudge(false);
  setInterval(tick, 15000);
  setInterval(() => { if (queue[0] && queue[0].kind === 'event') $('#nudge').textContent = queue[0].text(); }, 30000);
})();
