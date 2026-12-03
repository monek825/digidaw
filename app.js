/* digidaw — vanilla app. State lives in localStorage (per device). Mascots come from characters.js. */
(() => {
  const KEY = 'digidaw:v1';
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rp = n => 'Rp' + Math.round(n).toLocaleString('id-ID');
  const ymd = d => { const x = new Date(d); x.setMinutes(x.getMinutes() - x.getTimezoneOffset()); return x.toISOString().slice(0, 10); };
  const today = () => ymd(new Date());
  const daysAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return ymd(d); };
  const weekStart = () => { const d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return ymd(d); };
  const uid = () => Math.random().toString(36).slice(2, 9);
  const M = (n, e, s, c) => mascot(n, e, s, c);
  const UNIT_MASCOT = ['koko', 'dawi', 'dompi', 'gembok'];
  const FIRE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2c1 3.5 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3-1-3 0-6 1-9.5Z"/><path fill="#ffd166" d="M12 13c.6 1.4 2 2.2 2 3.8a2 2 0 0 1-4 0c0-1 .6-1.7 1.2-2.2.1.8.5 1.2.8 1.2-.3-1 0-2 0-2.8Z"/></svg>';
  const BOLT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 2 4 13.5h6.5L9 22l11-12.5h-7Z"/></svg>';

  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Kinetics #2/#16: bump a value on change
  const bump = el => { if (!el || reduce()) return; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); setTimeout(() => el.classList.remove('bump'), 400); };
  // Kinetics #102: retriggerable error shake
  const shake = el => { if (!el || reduce()) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); };
  // Kinetics #10: radial particle burst from an element
  const burst = (el, n = 12, colors = ['#ffc800', '#58cc02', '#1cb0f6', '#ff7a45', '#a46bff']) => {
    if (!el || reduce()) return;
    el.classList.add('burst-host');
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i'); p.className = 'particle';
      const a = (i / n) * Math.PI * 2, d = 60 + Math.random() * 50;
      p.style.cssText = `--tx:${Math.cos(a) * d}px;--ty:${Math.sin(a) * d}px;--r:${Math.random() * 360}deg;background:${colors[i % colors.length]}`;
      el.appendChild(p); setTimeout(() => p.remove(), 750);
    }
  };
  const CHECK = '<svg class="draw-check" viewBox="0 0 52 52" aria-hidden="true"><circle class="ring" cx="26" cy="26" r="24"/><path class="tick" d="M15 27l7 7 15-15"/></svg>';
  let lastXp = null;

  const fresh = { name: '', allowance: 0, dailyGoal: 20, xp: 0, xpByDay: {}, streak: 0, lastActive: '', done: {}, goals: [], deposits: [], spends: [], chests: {} };
  let S = load();
  let tab = 'learn';

  function load() {
    try { const raw = localStorage.getItem(KEY); return raw ? { ...fresh, ...JSON.parse(raw) } : { ...fresh }; }
    catch { return { ...fresh }; }
  }
  function save(next) {
    S = next;
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast('Data tidak bisa disimpan di browser ini'); }
  }

  /* ---------- derived ---------- */
  const lessonKey = (u, l) => UNITS[u].lessons[l].id || `${u}-${l}`;
  const flat = () => UNITS.flatMap((u, ui) => u.lessons.map((l, li) => ({ ui, li, key: lessonKey(ui, li), title: l.title })));
  const nextLesson = () => flat().find(x => !S.done[x.key]);
  const streakNow = () => (S.lastActive === today() || S.lastActive === daysAgo(1)) ? S.streak : 0;
  const xpToday = () => S.xpByDay[today()] || 0;
  const totalSaved = () => S.goals.reduce((a, g) => a + g.saved, 0);
  const weekSpends = () => S.spends.filter(s => s.date >= weekStart());

  const BADGES = [
    { m: 'dawi', c: 0, name: 'Langkah pertama', how: 'Selesaikan 1 pelajaran', ok: () => Object.keys(S.done).length >= 1 },
    { m: 'koko', c: 0, name: 'Tiga hari beruntun', how: 'Belajar 3 hari berturut-turut', ok: () => S.streak >= 3 },
    { m: 'dawi', c: 1, name: 'Punya target', how: 'Buat target nabung pertama', ok: () => S.goals.length >= 1 },
    { m: 'koko', c: 1, name: 'Celengan terisi', how: 'Nabung pertama kali', ok: () => S.deposits.length >= 1 },
    { m: 'dawi', c: 2, name: 'Target tercapai', how: 'Penuhi satu target nabung', ok: () => S.goals.some(g => g.saved >= g.target) },
    ...UNITS.map((u, ui) => ({ m: UNIT_MASCOT[ui], c: ui, name: `Lulus: ${u.title}`, how: `Selesaikan unit ${ui + 1}`, ok: () => u.lessons.every((_, li) => S.done[lessonKey(ui, li)]) }))
  ];

  /* ---------- shell ---------- */
  function icons() { window.lucide && lucide.createIcons(); }
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2200); }

  function topbar() {
    const st = streakNow();
    return `<header class="topbar">
      <span class="brand">${M('dawi', 'happy', 36)}digidaw</span>
      <span class="stat fire${st ? '' : ' off'}" aria-label="Streak ${st} hari">${FIRE}${st}</span>
      <span class="stat bolt" aria-label="${S.xp} XP">${BOLT}<span class="bump-target" id="xp-val">${S.xp}</span></span></header>`;
  }

  function render() {
    const app = $('#app');
    if (!S.name) { $('#nav').hidden = true; app.innerHTML = ''; onboarding(); return; }
    $('#nav').hidden = false;
    document.querySelectorAll('#nav button').forEach(b => { const on = b.dataset.tab === tab; b.classList.toggle('on', on); on ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); });
    app.innerHTML = `<div class="screen">${topbar()}${({ learn, save: saveTab, spend, tools, me })[tab]()}</div>${aside()}`;
    icons();
    if (tab === 'learn') pathFx();
    if (lastXp !== null && S.xp !== lastXp) bump($('#xp-val'));
    lastXp = S.xp;
  }

  /* ---------- Belajar ---------- */
  /* Node types (Duolingo-style path): star = latihan biasa, book = cerita, dumbbell = latihan berat */
  const NODE_ICON = ['star', 'book-open', 'dumbbell'];
  const NODE_NAME = ['Latihan', 'Kasus', 'Latihan berat'];
  const CHEST = (st) => {
    const c = st === 'lock' ? ['#dfe5e8', '#c4cdd2', '#a3aeb5', '#f1f4f5'] : ['#ffc800', '#e5a000', '#b07400', '#fff3b0'];
    return `<svg viewBox="0 0 100 92" width="96" height="88" aria-hidden="true">
      <ellipse cx="50" cy="86" rx="40" ry="5" fill="#000" opacity=".08"/>
      <rect x="12" y="42" width="76" height="40" rx="9" fill="${c[1]}"/>
      <rect x="12" y="42" width="76" height="34" rx="9" fill="${c[0]}"/>
      ${st === 'open' ? `<rect x="18" y="42" width="64" height="10" rx="4" fill="${c[2]}"/>` : ''}
      <rect x="22" y="56" width="56" height="6" rx="3" fill="${c[1]}" opacity=".55"/>
      <g class="lid"><path d="M10 44 V32 a15 15 0 0 1 15 -15 H75 a15 15 0 0 1 15 15 V44 Z" fill="${c[0]}"/>
        <rect x="10" y="37" width="80" height="8" rx="3" fill="${c[1]}"/>
        <path d="M23 25 h22" stroke="${c[3]}" stroke-width="5" stroke-linecap="round"/>
        <rect x="41" y="33" width="18" height="21" rx="5" fill="${c[2]}"/>
        <circle cx="50" cy="41" r="3.2" fill="${c[3]}"/><rect x="48.4" y="42" width="3.2" height="7" rx="1.6" fill="${c[3]}"/></g>
    </svg>`;
  };

  function questCard(cls = '') {
    const goalHit = xpToday() >= S.dailyGoal;
    const pct = Math.min(100, xpToday() / S.dailyGoal * 100);
    return `<section class="vx-card quest${goalHit ? ' done' : ''} ${cls}">${M('koko', goalHit ? 'cheer' : 'happy', 64)}
        <div class="q-body"><h3>${goalHit ? 'Target harian beres!' : `Kumpulkan ${S.dailyGoal} XP hari ini`}</h3>
        <div class="vx-track" role="progressbar" aria-valuemin="0" aria-valuemax="${S.dailyGoal}" aria-valuenow="${xpToday()}"><i style="width:${pct}%"></i><span>${Math.min(xpToday(), S.dailyGoal)} / ${S.dailyGoal}</span></div></div></section>`;
  }

  function learn() {
    const nxt = nextLesson();
    const offs = [0, 44, 70, 44, 0, -44, -70, -44];
    const units = UNITS.map((u, ui) => {
      const doneCount = u.lessons.filter((_, li) => S.done[lessonKey(ui, li)]).length;
      const unitDone = doneCount === u.lessons.length;
      const sign = ui % 2 ? -1 : 1;
      const nodes = u.lessons.map((l, li) => {
        const k = lessonKey(ui, li), done = !!S.done[k], cur = nxt && nxt.key === k, lock = !done && !cur;
        const type = ({ practice: 0, story: 1, hard: 2 })[l.type] ?? li % 3;
        const icon = done && type === 0 ? 'check' : NODE_ICON[type];
        const p = doneCount / u.lessons.length;
        const pop = lock
          ? `<div class="pop lock" role="dialog" aria-label="${esc(l.title)}"><b>${esc(l.title)}</b><p>Selesaikan semua level di atas untuk membuka ini.</p><span class="pop-btn">Terkunci</span></div>`
          : `<div class="pop" role="dialog" aria-label="${esc(l.title)}"><b>${esc(l.title)}</b><p>${NODE_NAME[type]} · Pelajaran ${li + 1} dari ${u.lessons.length}</p><button class="pop-btn" data-lesson="${k}">${done ? 'Ulangi' : 'Mulai +10 XP'}</button></div>`;
        return `<div class="node-wrap pop-in${lock ? ' locked' : ''}" style="--x:${offs[li % 8] * sign}px;--d:${li * 70}ms">
          ${cur ? `<span class="start-tip">${doneCount ? 'Lanjut' : 'Mulai'}</span>
            <svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45"/><circle class="fg" cx="50" cy="50" r="45" style="--p:${p}"/></svg>` : ''}
          <button class="node t${type}${lock ? ' lock' : ''}${done ? ' done' : ''}${cur ? ' cur' : ''}" data-node aria-expanded="false" aria-label="${NODE_NAME[type]}: ${esc(l.title)}${done ? ', selesai' : cur ? ', berikutnya' : ', terkunci'}"><i data-lucide="${icon}"></i></button>
          ${pop}</div>`;
      }).join('');
      const chestSt = S.chests && S.chests[ui] ? 'open' : unitDone ? 'ready' : 'lock';
      const chest = `<div class="node-wrap pop-in" style="--x:${offs[u.lessons.length % 8] * sign}px;--d:${u.lessons.length * 70}ms">
          <button class="chest ${chestSt}" data-chest="${ui}" ${chestSt === 'ready' ? '' : 'disabled'} aria-label="${chestSt === 'open' ? 'Peti sudah dibuka' : chestSt === 'ready' ? 'Buka peti hadiah, +5 XP' : `Peti hadiah, selesaikan unit ${ui + 1} dulu`}">${CHEST(chestSt)}</button></div>`;
      const side = ui % 2 ? 'right:0' : 'left:0';
      return `<section class="ugroup c${ui}" aria-label="Unit ${ui + 1}">
        <div class="unit-stick"><div class="unit"><div><h2>Unit ${ui + 1}</h2><p>${esc(u.title)}</p></div>
          <button class="guide" data-guide aria-label="Buka kamus uang"><i data-lucide="notebook-text"></i><span>Kamus</span></button></div></div>
        <div class="path">${nodes}${chest}
          <button class="side-m" data-hop="${UNIT_MASCOT[ui]}" style="${side}" aria-label="Sapa ${MASCOTS[UNIT_MASCOT[ui]].name}">${M(UNIT_MASCOT[ui], unitDone ? 'cheer' : 'body', 128, 'idle')}</button></div></section>`;
    }).join('');
    const glossary = GLOSSARY.map(([t, d]) => `<details name="kamus"><summary>${esc(t)}<span aria-hidden="true"><i data-lucide="chevron-down"></i></span></summary><div><p>${esc(d)}</p></div></details>`).join('');
    return `
      ${units}
      <button class="jump" data-jump hidden aria-label="Ke pelajaran berikutnya"><i data-lucide="arrow-down"></i></button>
      <h2 class="sec-h" id="kamus">Kamus uang</h2>
      <section class="c-accordion" data-c-accordion aria-label="Kamus uang">${glossary}</section>`;
  }

  /* Right column on laptop/desktop (Duolingo web layout): stats, daily quest, shortcut cards */
  function aside() {
    const st = streakNow();
    const g = S.goals.find(x => x.saved < x.target) || S.goals[0];
    const gp = g ? Math.min(100, g.saved / g.target * 100) : 0;
    return `<aside class="side-col" aria-label="Ringkasan">
      <div class="side-stats">
        <span class="stat fire${st ? '' : ' off'}" aria-label="Streak ${st} hari">${FIRE}${st}</span>
        <span class="stat bolt" aria-label="${S.xp} XP">${BOLT}${S.xp}</span>
        <span class="stat name">${M('dawi', 'wink', 34)}${esc(S.name)}</span>
      </div>
      <section class="vx-card side-card"><div class="sc-row"><div><h3>Target nabung</h3>
        <p>${g ? `${esc(g.name)}: ${rp(g.saved)} dari ${rp(g.target)}` : 'Belum ada target. Mulai dari yang kecil dulu.'}</p></div>${M('dawi', g ? 'happy' : 'wink', 76)}</div>
        ${g ? `<div class="vx-track"><i style="width:${gp}%"></i></div>` : ''}
        <button class="vx-btn full blue" data-go-tab="save">${g ? 'Buka nabung' : 'Buat target'}</button></section>
      <section class="vx-card side-card"><div class="sc-row"><div><h3>Ditawari pinjol?</h3>
        <p>Cek dulu lewat 8 pertanyaan singkat sebelum percaya.</p></div>${M('gembok', 'think', 76)}</div>
        <button class="vx-btn full ghost" data-tool="scam">Cek tawaran</button></section>
      <section class="side-quest"><h3>Misi harian</h3>${questCard()}</section>
    </aside>`;
  }

  /* Path motion: nodes pop in as they scroll into view; the jump button appears when the current lesson is off-screen */
  let pathObs = [];
  function pathFx() {
    pathObs.forEach(o => o.disconnect()); pathObs = [];
    const items = document.querySelectorAll('.pop-in');
    if (reduce() || !('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('seen')); }
    else {
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -40px 0px' });
      items.forEach(el => io.observe(el)); pathObs.push(io);
    }
    const cur = document.querySelector('.node.cur'), jump = document.querySelector('[data-jump]');
    if (!cur || !jump || !('IntersectionObserver' in window)) return;
    const dir = () => {
      const up = cur.getBoundingClientRect().top < 0;
      jump.classList.toggle('up', up);
      jump.setAttribute('aria-label', up ? 'Kembali ke pelajaran sekarang' : 'Ke pelajaran berikutnya');
    };
    const jo = new IntersectionObserver(([e]) => { jump.hidden = e.isIntersecting; dir(); });
    // ponytail: one passive scroll listener per render, removed via the disconnect list below
    const onScroll = () => { if (!jump.hidden) dir(); };
    addEventListener('scroll', onScroll, { passive: true });
    pathObs.push({ disconnect: () => removeEventListener('scroll', onScroll) });
    jo.observe(cur); pathObs.push(jo);
  }

  function togglePop(btn) {
    const wrap = btn.closest('.node-wrap'), open = !wrap.classList.contains('open');
    closePops();
    if (!open) return;
    wrap.classList.add('open'); btn.setAttribute('aria-expanded', 'true');
    wrap.querySelector('.pop-btn')?.focus({ preventScroll: true });
  }
  function closePops() {
    document.querySelectorAll('.node-wrap.open').forEach(w => { w.classList.remove('open'); w.querySelector('[data-node]')?.setAttribute('aria-expanded', 'false'); });
  }
  document.addEventListener('click', e => { if (!e.target.closest('.node-wrap')) closePops(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closePops(); });

  function openChest(btn) {
    const ui = Number(btn.dataset.chest);
    if (S.chests && S.chests[ui]) return;
    btn.disabled = true; btn.classList.add('opening');
    burst(btn, 18, ['#ffc800', '#ff7a45', '#58cc02', '#1cb0f6', '#fff3b0']);
    const t = today();
    setTimeout(() => {
      save({ ...S, chests: { ...(S.chests || {}), [ui]: 1 }, xp: S.xp + 5, xpByDay: { ...S.xpByDay, [t]: (S.xpByDay[t] || 0) + 5 } });
      render(); toast('Peti terbuka! +5 XP');
    }, reduce() ? 0 : 900);
  }

  function hop(btn) {
    const img = btn.querySelector('img.mascot');
    btn.classList.remove('hop'); void btn.offsetWidth; btn.classList.add('hop');
    if (!img) return;
    const orig = img.getAttribute('src');
    img.src = `assets/mascots/${btn.dataset.hop}-cheer.webp`;
    clearTimeout(btn._t); btn._t = setTimeout(() => { img.src = orig; btn.classList.remove('hop'); }, 900);
  }

  function startLesson(key) {
    const { ui, li } = flat().find(x => x.key === key);
    const L = UNITS[ui].lessons[li];
    const who = UNIT_MASCOT[ui];
    const st = { queue: L.qs.map((_, i) => i), total: L.qs.length, right: 0, firstTry: 0, missed: new Set(), sel: null, checked: false, intro: !!L.story };
    const sheet = $('#sheet');
    const facts = () => (L.facts || []).map(([k, v]) => `<div><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('');
    const draw = () => {
      if (st.intro) {
        sheet.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(L.title)}"><div class="sheet-in">
          <div class="lesson-top"><button class="x" data-close aria-label="Keluar"><i data-lucide="x"></i></button>
            <div class="vx-track ok"><i style="width:0%"></i></div></div>
          <h2 class="lesson-h">${esc(L.title)}</h2>
          <div class="case">${M(L.who || who, 'think', 96, 'idle')}
            <div class="case-lines">${L.story.map((t, i) => `<p class="bubble" style="--i:${i}">${esc(t)}</p>`).join('')}</div></div>
          <div class="facts c${ui}">${facts()}</div>
          <div class="lfoot"><button class="vx-btn full green" data-go>Analisis kasus</button></div></div></div>`;
        icons(); $('[data-go]', sheet).focus({ preventScroll: true });
        return;
      }
      const q = L.qs[st.queue[0]];
      const correct = st.checked && st.sel === q.a;
      const face = !st.checked ? 'think' : correct ? 'cheer' : 'oops';
      sheet.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="Pelajaran ${esc(L.title)}"><div class="sheet-in">
        <div class="lesson-top"><button class="x" data-close aria-label="Keluar pelajaran"><i data-lucide="x"></i></button>
          <div class="vx-track ok" role="progressbar" aria-valuemin="0" aria-valuemax="${st.total}" aria-valuenow="${st.right}"><i style="width:${st.right / st.total * 100}%"></i></div></div>
        <h2 class="lesson-h">${esc(L.title)}</h2>
        <div class="opts">
          ${L.story ? `<details class="case-mini"><summary>Lihat kasus lagi</summary><div class="facts c${ui}">${facts()}</div></details>` : ''}
          <div class="say">${M(who, face, 128, 'idle')}<p class="bubble">${esc(q.q)}</p></div>
          ${q.o.map((o, i) => {
            let c = st.sel === i ? ' sel' : '';
            if (st.checked) c = i === q.a ? ' right' : (i === st.sel ? ' wrong' : '');
            return `<button class="opt${c}" data-opt="${i}" aria-pressed="${st.sel === i}" ${st.checked ? 'disabled' : ''}><span class="key">${i + 1}</span>${esc(o)}</button>`;
          }).join('')}
        </div>
        <div class="lfoot${st.checked ? (correct ? ' good' : ' bad') : ''}">
          ${st.checked ? `<div class="verdict">${correct ? CHECK : '<span class="ic"><i data-lucide="x"></i></span>'}<div><h4>${correct ? 'Mantap!' : 'Belum tepat, santai aja'}</h4><p>${esc(q.e)}${correct ? '' : ' Soal ini muncul lagi nanti.'}</p></div></div>` : ''}
          <button class="vx-btn full${st.checked ? (correct ? ' green' : ' red') : ' green'}" data-go ${st.sel === null ? 'disabled' : ''}>${st.checked ? 'Lanjut' : 'Periksa'}</button>
        </div></div></div>`;
      icons();
    };
    const pick = i => { if (st.checked) return; st.sel = i; draw(); };
    const go = () => {
      if (st.intro) { st.intro = false; draw(); return; }
      if (st.sel === null) return;
      const qi = st.queue[0];
      if (!st.checked) {
        st.checked = true;
        if (st.sel === L.qs[qi].a) { st.right++; if (!st.missed.has(qi)) st.firstTry++; } else st.missed.add(qi);
        draw(); $('[data-go]', sheet).focus();
        const picked = $(`[data-opt="${st.sel}"]`, sheet);
        if (st.sel === L.qs[qi].a) { requestAnimationFrame(() => $('.draw-check', sheet)?.classList.add('done')); burst(picked, 10); }
        else shake(picked);
        return;
      }
      const wasRight = st.sel === L.qs[qi].a;
      st.queue.shift();
      if (!wasRight) st.queue.push(qi);
      st.sel = null; st.checked = false;
      st.queue.length ? draw() : finish();
    };
    sheet.onclick = e => {
      if (e.target.closest('[data-close]')) { if (st.right === 0 || confirm('Keluar? Progres pelajaran ini tidak disimpan.')) closeSheet(); return; }
      const o = e.target.closest('[data-opt]'); if (o) return pick(Number(o.dataset.opt));
      if (e.target.closest('[data-go]')) go();
    };
    sheet.onkeydown = e => {
      const n = Number(e.key); const q = L.qs[st.queue[0]];
      if (q && n >= 1 && n <= q.o.length) { pick(n - 1); e.preventDefault(); }
      else if (e.key === 'Enter' && st.sel !== null && !e.target.closest('button')) { go(); e.preventDefault(); }
    };
    const finish = () => {
      const gained = 10 + st.firstTry * 2;
      const t = today();
      const streak = S.lastActive === t ? S.streak : S.lastActive === daysAgo(1) ? S.streak + 1 : 1;
      const wasDone = !!S.done[key];
      const acc = Math.round(st.firstTry / st.total * 100);
      save({ ...S, xp: S.xp + gained, xpByDay: { ...S.xpByDay, [t]: (S.xpByDay[t] || 0) + gained }, streak, lastActive: t, done: { ...S.done, [key]: { acc } } });
      sheet.onkeydown = null;
      sheet.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="Pelajaran selesai"><div class="sheet-in center">
        <div class="done-hero">${M('dawi', 'cheer', 180, 'idle')}<h2>${wasDone ? 'Latihan selesai!' : 'Pelajaran selesai!'}</h2><p>${esc(L.title)}</p></div>
        <div class="stats3">
          <div class="sbox y"><b>Total XP</b><span>${BOLT.replace('<svg', '<svg width="22" height="22"')}<em data-count="${gained}" style="font-style:normal">0</em></span></div>
          <div class="sbox g"><b>Akurasi</b><span><i data-lucide="target"></i>${acc}%</span></div>
          <div class="sbox o"><b>Streak</b><span>${FIRE.replace('<svg', '<svg width="22" height="22"')}${streak}</span></div>
        </div>
        <button class="vx-btn full" data-close style="margin-top:12px">Lanjut</button></div></div>`;
      sheet.onclick = e => { if (e.target.closest('[data-close]')) closeSheet(); };
      icons(); $('[data-close]', sheet).focus(); countUp($('[data-count]', sheet));
      setTimeout(() => burst($('.done-hero', sheet), 18), 150);
    };
    document.body.style.overflow = 'hidden';
    draw();
    $('.opt', sheet)?.focus({ preventScroll: true });
  }

  function countUp(el) {
    const end = Number(el.dataset.count);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = end; return; }
    const t0 = performance.now();
    const step = t => { const p = Math.min(1, (t - t0) / 700); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  function closeSheet() { $('#toast').classList.remove('show'); const s = $('#sheet'); s.innerHTML = ''; s.onclick = null; s.onkeydown = null; s.oninput = null; document.body.style.overflow = ''; render(); }

  /* ---------- Nabung ---------- */
  function saveTab() {
    const ws = weekStart();
    const depDays = new Set(S.deposits.filter(d => d.date >= ws).map(d => d.date));
    const names = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
    const days = names.map((n, i) => { const d = new Date(ws + 'T00:00'); d.setDate(d.getDate() + i); const k = ymd(d);
      return `<div class="rl-day${depDays.has(k) ? ' on' : ''}${k === today() ? ' today' : ''}" aria-label="${n}${depDays.has(k) ? ', nabung' : ''}">${n}<b>${depDays.has(k) ? '✓' : d.getDate()}</b></div>`; }).join('');
    const goals = S.goals.map(g => { const pct = Math.min(100, g.saved / g.target * 100);
      return `<button class="vx-w" data-deposit="${g.id}" aria-label="Tambah tabungan ke ${esc(g.name)}"><b>${esc(g.name)}</b>
        <strong>${rp(g.saved)}</strong><small>dari ${rp(g.target)}</small><div class="vx-track${pct >= 100 ? ' ok' : ''}"><i style="width:${pct}%"></i></div>
        <em>${pct >= 100 ? 'Tercapai!' : `${Math.round(pct)}%`}</em></button>`; }).join('');
    const body = S.goals.length
      ? `<section class="vx-card">
          <div class="vx-lbl">Total tabungan</div>
          <div class="vx-money">${rp(totalSaved())}</div>
          <span class="vx-chip up">${depDays.size} hari nabung minggu ini</span>
          <div class="vx-btns"><button class="vx-btn" data-deposit=""><i data-lucide="plus"></i>Tambah</button><button class="vx-btn ghost" data-newgoal>Target baru</button></div>
          <div class="vx-3">${goals}<button class="vx-w add" data-newgoal><i data-lucide="plus"></i>Target baru</button></div>
        </section>`
      : `<section class="vx-card empty">
          <div class="say">${M('dawi', 'wink', 120)}<p class="bubble">Halo! Aku Dawi. Isi aku <span style="white-space:nowrap">pelan-pelan</span> ya. Mau nabung buat apa?</p></div>
          <button class="vx-btn full" data-newgoal>Buat target pertama</button></section>`;
    return `<h1 class="title">Tabunganku</h1>${body}
      <section class="vx-card"><div class="vx-lbl">Hari nabung minggu ini</div><div class="rl-days">${days}</div></section>
      <h2 class="sec-h">Cara nabung ala Dawi</h2>
      <section class="wk-box steps">
        <div class="wk-row"><span class="num c0">1</span><span>Pilih satu target yang jelas<span class="meta">Barang apa, berapa harganya, kapan mau dibeli.</span></span></div>
        <div class="wk-row"><span class="num c1">2</span><span>Sisihkan begitu terima uang saku<span class="meta">Jangan tunggu sisa di akhir minggu.</span></span></div>
        <div class="wk-row"><span class="num c2">3</span><span>Catat setiap kali nabung<span class="meta">Lihat hari nabungmu terisi di atas.</span></span></div>
      </section>`;
  }

  function goalSheet() {
    modal(`<div class="sheet-h"><h2>Target baru</h2><button class="x" data-close aria-label="Tutup"><i data-lucide="x"></i></button></div>
      <label class="field">Mau nabung untuk apa?<input id="g-name" maxlength="30" placeholder="Contoh: Headset" autocomplete="off"></label>
      <div class="chips">${['Headset', 'Sepatu', 'Tiket konser', 'Dana darurat'].map(n => `<button type="button" data-chip="${n}">${n}</button>`).join('')}</div>
      <form class="c-snappy-slider" data-c-snappy-slider data-presets="100,250,500,1000,2000,3000" data-snap="40" aria-label="Jumlah target">
        <div class="c-snappy-slider__head"><label for="g-range">Jumlah target</label><label class="c-snappy-slider__value"><input id="g-num" type="number" min="50" max="3000" step="10" value="500" aria-label="Jumlah target dalam ribu rupiah"> ribu</label></div>
        <div class="c-snappy-slider__rail"><input id="g-range" type="range" min="50" max="3000" step="10" value="500" list="g-presets"><datalist id="g-presets"><option value="100"></option><option value="250"></option><option value="500"></option><option value="1000"></option><option value="2000"></option><option value="3000"></option></datalist><div class="c-snappy-slider__marks" data-marks aria-hidden="true"></div><output class="c-snappy-slider__thumb" data-value for="g-range">500</output></div>
      </form>
      <button class="vx-btn full" data-savegoal>Simpan target</button>`, e => {
      const chip = e.target.closest('[data-chip]'); if (chip) { $('#g-name').value = chip.dataset.chip; return; }
      if (!e.target.closest('[data-savegoal]')) return;
      const name = $('#g-name').value.trim();
      const target = Number($('.c-snappy-slider input[type=range]').value) * 1000;
      if (!name) { toast('Isi dulu nama targetnya'); $('#g-name').focus(); return; }
      save({ ...S, goals: [...S.goals, { id: uid(), name, target, saved: 0 }] });
      closeSheet(); toast('Target dibuat. Semangat!');
    });
    $('.c-snappy-slider').addEventListener('submit', e => e.preventDefault());
    $('#g-name').focus();
  }

  function depositSheet(goalId) {
    let gid = goalId || S.goals[0].id, amt = 10000;
    const presets = [5000, 10000, 20000, 50000];
    const draw = () => `<div class="sheet-h"><h2>Tambah tabungan</h2><button class="x" data-close aria-label="Tutup"><i data-lucide="x"></i></button></div>
      <div class="field">Ke target mana?<div class="wk-seg">${S.goals.map(g => `<button data-g="${g.id}" class="${g.id === gid ? 'on' : ''}" aria-pressed="${g.id === gid}">${esc(g.name)}</button>`).join('')}</div></div>
      <div class="field">Jumlah<div class="wk-seg">${presets.map(p => `<button data-a="${p}" class="${p === amt ? 'on' : ''}" aria-pressed="${p === amt}">${p / 1000}rb</button>`).join('')}</div></div>
      <label class="field">Atau ketik jumlah lain<input id="d-amt" type="number" inputmode="numeric" min="1000" step="1000" value="${amt}"><small>Dalam rupiah</small></label>
      <button class="vx-btn full" data-savedep>Simpan ${rp(amt)}</button>`;
    modal(draw(), e => {
      const g = e.target.closest('[data-g]'), a = e.target.closest('[data-a]');
      if (g) { gid = g.dataset.g; redraw(); return; }
      if (a) { amt = Number(a.dataset.a); redraw(); return; }
      if (!e.target.closest('[data-savedep]')) return;
      if (!(amt >= 1000)) { toast('Minimal Rp1.000'); return; }
      const goals = S.goals.map(x => x.id === gid ? { ...x, saved: x.saved + amt } : x);
      const hit = goals.find(x => x.id === gid);
      save({ ...S, goals, deposits: [...S.deposits, { date: today(), amount: amt, goalId: gid }] });
      closeSheet(); toast(hit.saved >= hit.target ? `Target ${hit.name} tercapai!` : `${rp(amt)} masuk tabungan`);
    });
    function redraw() { $('#sheet .sheet-in').innerHTML = draw(); bindAmt(); icons(); }
    function bindAmt() { $('#d-amt').oninput = e => { amt = Math.max(0, Math.round(Number(e.target.value) || 0)); $('[data-savedep]').textContent = `Simpan ${rp(amt)}`; document.querySelectorAll('[data-a]').forEach(b => { b.classList.toggle('on', Number(b.dataset.a) === amt); b.setAttribute('aria-pressed', Number(b.dataset.a) === amt); }); }; }
    bindAmt();
  }

  function modal(html, onClick) {
    const sheet = $('#sheet');
    sheet.innerHTML = `<div class="sheet modal" role="dialog" aria-modal="true"><div class="sheet-in">${html}</div></div>`;
    sheet.onclick = e => { if (e.target.closest('[data-close]') || e.target.classList.contains('modal')) { closeSheet(); return; } onClick(e); };
    document.body.style.overflow = 'hidden';
    icons();
  }

  /* ---------- Uang saku ---------- */
  let spendType = 'butuh';
  function spend() {
    const list = weekSpends();
    const used = list.reduce((a, s) => a + s.amount, 0);
    const want = list.filter(s => s.type === 'ingin').reduce((a, s) => a + s.amount, 0);
    const need = used - want, base = Math.max(S.allowance, used, 1);
    const rows = list.slice().reverse().map(s => `<div class="wk-row"><span>${esc(s.name)}<span class="meta">${s.type === 'butuh' ? 'Kebutuhan' : 'Keinginan'}, ${new Date(s.date + 'T00:00').toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric' })}</span></span>
      <span style="display:flex;align-items:center;gap:6px"><b>${rp(s.amount)}</b><button class="del" data-del="${s.id}" aria-label="Hapus ${esc(s.name)}"><i data-lucide="trash-2"></i></button></span></div>`).join('');
    const over = S.allowance > 0 && used > S.allowance;
    const tip = !list.length ? ['think', 'Catat pengeluaran pertamamu', 'Mulai dari yang kecil, misalnya ongkos atau jajan hari ini.']
      : over ? ['oops', 'Uang saku minggu ini lewat', 'Tidak apa-apa. Cari satu pengeluaran yang bisa dikurangi minggu depan.']
      : want > used / 2 ? ['think', 'Keinginan lebih dari separuh', 'Coba trik tunggu 24 jam sebelum beli barang keinginan berikutnya.']
      : ['happy', 'Kamu on track', 'Pengeluaranmu kebanyakan kebutuhan. Sisanya bisa langsung ditabung.'];
    return `<h1 class="title">Uang saku</h1>
      <section class="vx-card vx-limit" style="display:flex;flex-direction:column;gap:14px">
        ${S.allowance > 0 ? `<div><h3>Minggu ini<small>${over ? 'Lewat batas' : `${rp(Math.max(0, S.allowance - used))} tersisa`}</small></h3>
          <div class="vx-track split" role="img" aria-label="Kebutuhan ${rp(need)}, keinginan ${rp(want)}, dari ${rp(S.allowance)}"><i class="need" style="width:${need / base * 100}%"></i><i class="want" style="width:${want / base * 100}%"></i></div>
          <div class="vx-lim"><span>${rp(used)}<small>terpakai dari</small></span><span>${rp(S.allowance)}</span></div>
          <div class="legend"><span><i class="need"></i>Kebutuhan ${rp(need)}</span><span><i class="want"></i>Keinginan ${rp(want)}</span></div></div>`
        : `<p style="margin:0;color:var(--mut)">Isi uang saku mingguan di tab Profil supaya ada batasnya. Boleh dilewati.</p>`}
        <div class="wk-seg" role="group" aria-label="Jenis"><button data-type="butuh" class="${spendType === 'butuh' ? 'on' : ''}" aria-pressed="${spendType === 'butuh'}">Kebutuhan</button><button data-type="ingin" class="${spendType === 'ingin' ? 'on' : ''}" aria-pressed="${spendType === 'ingin'}">Keinginan</button></div>
        <label class="field">Untuk apa?<input id="s-name" maxlength="30" placeholder="Contoh: Ongkos angkot" autocomplete="off"></label>
        <label class="field">Berapa?<input id="s-amt" type="number" inputmode="numeric" min="500" step="500" placeholder="10000"></label>
        <button class="vx-btn full" data-addspend>Catat</button>
      </section>
      <div class="wk-advice">${M('dompi', tip[0], 64)}<div><h4>${tip[1]}</h4><p>${tip[2]}</p></div></div>
      ${rows ? `<h2 class="sec-h">Catatan minggu ini</h2><section class="wk-box">${rows}</section>` : ''}`;
  }

  /* ---------- Alat: 50/30/20, latte factor, cek penipuan ---------- */
  function tools() {
    const card = (m, e, key, title, desc) => `<button class="tool vx-card" data-tool="${key}">${M(m, e, 76, 'idle')}<span><b>${title}</b><small>${desc}</small></span><i data-lucide="chevron-right"></i></button>`;
    return `<h1 class="title">Alat</h1>
      ${card('dawi', 'happy', 'budget', 'Anggaran 50/30/20', 'Bagi uang saku jadi kebutuhan, keinginan, dan tabungan')}
      ${card('koko', 'think', 'latte', 'Audit latte factor', 'Cari jajan kecil yang diam-diam bikin bocor')}
      ${card('gembok', 'happy', 'scam', 'Cek pinjol dan penipuan', 'Jawab 8 pertanyaan, lihat tanda bahayanya')}`;
  }

  function fullSheet(title, html, bind) {
    const sheet = $('#sheet');
    sheet.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="sheet-in">
      <div class="sheet-h"><button class="x" data-close aria-label="Tutup"><i data-lucide="x"></i></button><h2>${esc(title)}</h2></div>${html}</div></div>`;
    sheet.onclick = e => { if (e.target.closest('[data-close]')) { closeSheet(); return; } bind.click && bind.click(e); };
    sheet.oninput = e => bind.input && bind.input(e);
    document.body.style.overflow = 'hidden';
    icons(); bind.after && bind.after();
  }

  function budgetSheet() {
    const ws = weekStart();
    const wk = weekSpends();
    const need = wk.filter(x => x.type === 'butuh').reduce((a, x) => a + x.amount, 0);
    const want = wk.filter(x => x.type === 'ingin').reduce((a, x) => a + x.amount, 0);
    const saved = S.deposits.filter(d => d.date >= ws).reduce((a, d) => a + d.amount, 0);
    const start = Math.round((S.allowance || 200000) / 1000);
    const rows = k => {
      const parts = [['need', 'Kebutuhan', .5, need, 'Ongkos, makan siang, alat sekolah'], ['want', 'Keinginan', .3, want, 'Jajan, nongkrong, hiburan'], ['save', 'Tabungan', .2, saved, 'Langsung sisihkan di awal']];
      return parts.map(([c, name, pct, actual, ex]) => {
        const cap = k * 1000 * pct, isSave = c === 'save';
        const ok = isSave ? actual >= cap : actual <= cap;
        return `<div class="bud-row"><span><span class="dot ${c}"></span>${name} ${pct * 100}%</span><b class="bump-target" data-amt="${c}">${rp(cap)}</b>
          <span class="meta">${ex}. ${isSave ? 'Masuk' : 'Terpakai'} minggu ini: ${rp(actual)} <span class="${ok ? 'okc' : 'badc'}">${ok ? '✓ aman' : isSave ? 'belum cukup' : 'lewat batas'}</span></span></div>`;
      }).join('');
    };
    const html = `<div class="say">${M('dawi', 'happy', 110, 'idle')}<p class="bubble">Begitu terima uang saku, bagi tiga: 50% kebutuhan, 30% keinginan, 20% tabungan.</p></div>
      <form class="c-snappy-slider" data-c-snappy-slider data-presets="100,200,300,500,750,1000" data-snap="20" aria-label="Uang saku per minggu">
        <div class="c-snappy-slider__head"><label for="b-range">Uang saku per minggu</label><label class="c-snappy-slider__value"><input id="b-num" type="number" min="50" max="1000" step="10" value="${Math.min(1000, Math.max(50, start))}" aria-label="Uang saku dalam ribu rupiah"> ribu</label></div>
        <div class="c-snappy-slider__rail"><input id="b-range" type="range" min="50" max="1000" step="10" value="${Math.min(1000, Math.max(50, start))}" list="b-presets"><datalist id="b-presets"><option value="100"></option><option value="200"></option><option value="300"></option><option value="500"></option><option value="750"></option><option value="1000"></option></datalist><div class="c-snappy-slider__marks" data-marks aria-hidden="true"></div><output class="c-snappy-slider__thumb" data-value for="b-range">${start}</output></div>
      </form>
      <div class="vx-track tri" aria-hidden="true"><i class="need" style="width:50%"></i><i class="want" style="width:30%"></i><i class="save" style="width:20%"></i></div>
      <section class="wk-box" id="b-rows">${rows(start)}</section>
      <p class="note">Kalau ongkos atau makan sudah ditanggung orang tua, kamu boleh geser jadi 40/30/30. Yang penting tabungan disisihkan duluan.</p>
      <button class="vx-btn full" data-saveallow>Simpan uang saku ini</button>`;
    let k = start;
    fullSheet('Anggaran 50/30/20', html, {
      input: e => { if (!e.target.closest('.c-snappy-slider')) return; const v = Number($('#sheet input[type=range]').value); if (v === k) return; k = v; $('#b-rows').innerHTML = rows(k); document.querySelectorAll('[data-amt]').forEach(bump); },
      click: e => { if (e.target.closest('[data-saveallow]')) { save({ ...S, allowance: k * 1000 }); closeSheet(); toast(`Uang saku ${rp(k * 1000)}/minggu disimpan`); } },
      after: () => $('#sheet .c-snappy-slider').addEventListener('submit', e => e.preventDefault())
    });
  }

  const LATTE_DEFAULT = [
    { id: 'boba', name: 'Boba / kopi kekinian', price: 25000, freq: 2 },
    { id: 'snack', name: 'Jajan minimarket', price: 10000, freq: 3 },
    { id: 'game', name: 'Top-up game', price: 15000, freq: 1 },
    { id: 'ojol', name: 'Ojol jarak dekat', price: 12000, freq: 1 },
    { id: 'ongkir', name: 'Ongkir belanja online', price: 10000, freq: 1 }
  ];
  function latteSheet() {
    let items = (S.latte || LATTE_DEFAULT).map(x => ({ ...x }));
    const totals = () => { const w = items.reduce((a, x) => a + x.price * x.freq, 0); return { w, m: w * 4, y: w * 52 }; };
    const summary = () => { const t = totals(); const face = t.y >= 1000000 ? 'oops' : t.y > 0 ? 'think' : 'cheer';
      return `<div class="say">${M('koko', face, 110, 'idle')}<p class="bubble">${t.y ? `Jajan kecil ini kalau dihitung setahun jadi <b class="bump-target" id="l-year">${rp(t.y)}</b>.` : 'Mantap, nggak ada yang bocor!'}</p></div>
        <div class="stats3"><div class="sbox o"><b>Seminggu</b><span>${rp(t.w)}</span></div><div class="sbox y"><b>Sebulan</b><span>${rp(t.m)}</span></div><div class="sbox g"><b>Setahun</b><span>${rp(t.y)}</span></div></div>
        ${t.y ? `<div class="wk-advice"><div><h4>Potong setengah, hemat ${rp(t.y / 2)} setahun</h4><p>Nggak perlu berhenti total. Kurangi frekuensinya saja.</p></div></div>
        <button class="vx-btn full" data-lattegoal>Jadikan target</button>` : ''}`; };
    const list = () => items.map((x, i) => `<div class="latte-row"><div class="latte-name"><b>${esc(x.name)}</b>
        <label class="price">Rp<input type="number" inputmode="numeric" min="0" step="500" value="${x.price}" data-price="${i}" aria-label="Harga ${esc(x.name)}"></label></div>
        <div class="stepper" role="group" aria-label="Berapa kali seminggu"><button class="step-btn" data-step="${i}" data-d="-1" aria-label="Kurangi">−</button><span class="step-val" id="sv-${i}">${x.freq}</span><button class="step-btn" data-step="${i}" data-d="1" aria-label="Tambah">+</button><small>×/mgg</small></div></div>`).join('');
    const persist = () => save({ ...S, latte: items });
    const html = `<div id="l-sum">${summary()}</div>
      <h2 class="sec-h">Seberapa sering seminggu?</h2>
      <p class="note">Harga contoh. Ganti sesuai harga di tempatmu.</p>
      <section class="wk-box" id="l-list">${list()}</section>`;
    fullSheet('Audit latte factor', html, {
      click: e => {
        const st = e.target.closest('[data-step]');
        if (st) { const i = Number(st.dataset.step); items = items.map((x, j) => j === i ? { ...x, freq: Math.max(0, Math.min(14, x.freq + Number(st.dataset.d))) } : x);
          $(`#sv-${i}`).textContent = items[i].freq; bump($(`#sv-${i}`)); $('#l-sum').innerHTML = summary(); bump($('#l-year')); persist(); return; }
        if (e.target.closest('[data-lattegoal]')) { const target = Math.max(1000, Math.round(totals().y / 2 / 1000) * 1000);
          save({ ...S, latte: items, goals: [...S.goals, { id: uid(), name: 'Hasil audit jajan', target, saved: 0 }] }); closeSheet(); tab = 'save'; render(); toast('Target nabung dibuat dari audit'); }
      },
      input: e => { const p = e.target.closest('[data-price]'); if (!p) return; const i = Number(p.dataset.price);
        items = items.map((x, j) => j === i ? { ...x, price: Math.max(0, Math.round(Number(p.value) || 0)) } : x); $('#l-sum').innerHTML = summary(); persist(); }
    });
  }

  const SCAM_Q = [
    ['Mereka menghubungi duluan lewat SMS, WA, atau DM tanpa kamu minta?', 'Lembaga resmi jarang menawarkan pinjaman lewat pesan pribadi.'],
    ['Nama atau izin OJK-nya tidak jelas?', 'Cek di ojk.go.id, telepon 157, atau WA 081-157-157-157.'],
    ['Aplikasinya minta akses kontak atau galeri?', 'Pinjol resmi hanya boleh minta akses kamera, mikrofon, dan lokasi.'],
    ['Dana katanya cair dalam hitungan menit tanpa syarat apa pun?', 'Terlalu gampang biasanya tanda bahaya.'],
    ['Bunga, biaya, atau dendanya tidak dijelaskan di awal?', 'Yang resmi wajib menjelaskan biaya sebelum kamu setuju.'],
    ['Diminta transfer "biaya admin" dulu sebelum dana cair?', 'Ini pola penipuan yang sering dipakai.'],
    ['Menjanjikan untung pasti besar dan cepat?', 'Tidak ada investasi resmi yang menjamin untung besar tanpa risiko.'],
    ['Diminta kode OTP, PIN, atau password?', 'OTP dan PIN hanya untuk kamu. Jangan pernah dibagikan.']
  ];
  function scamSheet() {
    let ans = [], idx = 0;
    const draw = () => {
      const pct = idx / SCAM_Q.length * 100;
      const yes = ans.filter(Boolean).length;
      const body = idx < SCAM_Q.length
        ? `<div class="vx-track danger"><i style="width:${pct}%;background:var(--blue)"></i></div>
           <p class="note">Pertanyaan ${idx + 1} dari ${SCAM_Q.length}</p>
           <div class="say">${M('gembok', yes >= 3 ? 'oops' : yes ? 'think' : 'happy', 120, 'idle')}<p class="bubble">${SCAM_Q[idx][0]}</p></div>
           <div class="scam-card opts" style="margin-top:auto"><button class="opt" data-ans="1"><span class="key">1</span>Ya</button><button class="opt" data-ans="0"><span class="key">2</span>Tidak</button>
           ${idx ? '<button class="vx-btn ghost full" data-back>Kembali</button>' : ''}</div>`
        : (() => {
          const [face, cls, title, txt] = yes >= 3 ? ['oops', 'badc', 'Bahaya! Kemungkinan besar ilegal atau penipuan', 'Jangan isi data dan jangan transfer apa pun. Cerita ke orang tua atau guru, lalu cek ke OJK.']
            : yes ? ['think', 'warnc', 'Hati-hati, ada tanda bahaya', 'Cek dulu legalitasnya di OJK sebelum lanjut.']
            : ['happy', 'okc', 'Belum ada tanda bahaya', 'Tetap cek legalitasnya di OJK. Pelaku penipuan bisa terlihat meyakinkan.'];
          const flags = SCAM_Q.filter((_, k) => ans[k]).map(([q, why]) => `<div><b>${q}</b>${why}</div>`).join('');
          return `<div class="say">${M('gembok', face, 130, 'idle')}<div class="bubble"><b class="v-title ${cls}">${title}</b><br><span style="font-size:15px">${txt}</span></div></div>
            <div class="vx-track danger" role="meter" aria-valuemin="0" aria-valuemax="8" aria-valuenow="${yes}" aria-label="Tanda bahaya ${yes} dari 8"><i style="width:${yes / 8 * 100}%"></i></div>
            <p class="note">${yes} dari 8 tanda bahaya</p>
            ${flags ? `<div class="flags">${flags}</div>` : ''}
            <section class="wk-advice"><div><h4>Cara cek dan lapor</h4><p>Cek legalitas di ojk.go.id, telepon Kontak OJK 157, atau WhatsApp 081-157-157-157. Kalau sudah terlanjur, simpan bukti chat dan lapor ke OJK.</p></div></section>
            <button class="vx-btn ghost full" data-restart>Cek tawaran lain</button><button class="vx-btn full" data-close>Selesai</button>`;
        })();
      $('#s-body').innerHTML = body; icons();
    };
    fullSheet('Cek pinjol dan penipuan', '<div id="s-body" class="scam-wrap"></div>', {
      click: e => {
        const b = e.target.closest('[data-ans]');
        if (b) { const v = b.dataset.ans === '1'; ans = [...ans.slice(0, idx), v]; if (v) shake(b); idx++; setTimeout(draw, v ? 300 : 0); return; }
        if (e.target.closest('[data-back]')) { idx = Math.max(0, idx - 1); ans = ans.slice(0, idx); draw(); return; }
        if (e.target.closest('[data-restart]')) { idx = 0; ans = []; draw(); }
      },
      after: draw
    });
  }

  /* ---------- Profil ---------- */
  function me() {
    const doneN = Object.keys(S.done).length, total = flat().length;
    const badges = BADGES.map(b => { const ok = b.ok(); return `<div class="wk-row badge${ok ? '' : ' off'} c${b.c}"><span class="medal">${M(b.m, ok ? 'cheer' : 'happy', 44)}</span><span style="flex:1">${esc(b.name)}<span class="meta">${esc(b.how)}</span></span>${ok ? '<i data-lucide="badge-check" style="color:var(--green)"></i>' : ''}</div>`; }).join('');
    const cast = Object.entries(MASCOTS).map(([k, m]) => `<div>${M(k, 'happy', 84)}<b>${m.name}</b><small>${m.who}</small></div>`).join('');
    return `${questCard('m-only')}<div class="profile"><span class="ava">${M('dawi', 'wink', 70)}</span><div><h1>${esc(S.name)}</h1><p>${doneN ? `${doneN} pelajaran selesai` : 'Baru mulai, semangat!'}</p></div></div>
      <h2 class="sec-h">Statistik</h2>
      <div class="vx-tiles">
        <div class="vx-tile"><span class="stat fire">${FIRE}</span><div><strong>${streakNow()}</strong><small>hari beruntun</small></div></div>
        <div class="vx-tile"><span class="stat bolt">${BOLT}</span><div><strong>${S.xp}</strong><small>total XP</small></div></div>
        <div class="vx-tile"><i data-lucide="book-open" style="color:var(--blue)"></i><div><strong>${doneN}/${total}</strong><small>pelajaran</small></div></div>
        <div class="vx-tile"><i data-lucide="piggy-bank" style="color:var(--green)"></i><div><strong>${rp(totalSaved())}</strong><small>tabungan</small></div></div>
      </div>
      <h2 class="sec-h">Lencana</h2>
      <section class="wk-box">${badges}</section>
      <h2 class="sec-h">Teman belajarmu</h2>
      <section class="cast">${cast}</section>
      <h2 class="sec-h">Pengaturan</h2>
      <section class="vx-card" style="display:flex;flex-direction:column;gap:16px">
        <div class="field">Target harian<div class="wk-seg">${[10, 20, 30].map(n => `<button data-goal="${n}" class="${S.dailyGoal === n ? 'on' : ''}" aria-pressed="${S.dailyGoal === n}">${n} XP</button>`).join('')}</div><small>10 XP kira-kira 1 pelajaran</small></div>
        <label class="field">Uang saku per minggu<input id="p-allow" type="number" inputmode="numeric" min="0" step="1000" value="${S.allowance || ''}" placeholder="Contoh: 200000"></label>
        <button class="vx-btn ghost full" data-reset style="color:var(--red)">Hapus semua data</button>
      </section>`;
  }

  /* ---------- Onboarding ---------- */
  function onboarding() {
    let goal = 20;
    const sheet = $('#sheet');
    sheet.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="Mulai digidaw"><div class="sheet-in center">
      <div class="say">${M('dawi', 'cheer', 140, 'idle')}<p class="bubble">Hai! Aku Dawi. Yuk belajar atur uang bareng, cuma 5 menit sehari!</p></div>
      <label class="field">Nama panggilan<input id="o-name" maxlength="20" autocomplete="nickname" placeholder="Contoh: Dinda"></label>
      <label class="field">Uang saku per minggu<input id="o-allow" type="number" inputmode="numeric" min="0" step="1000" placeholder="Boleh dikosongkan"><small>Hanya disimpan di HP ini</small></label>
      <div class="field">Target harian<div class="wk-seg">${[[10, 'Santai'], [20, 'Normal'], [30, 'Serius']].map(([n, l]) => `<button data-goal="${n}" class="${n === goal ? 'on' : ''}" aria-pressed="${n === goal}">${l}<small class="sub">${n} XP</small></button>`).join('')}</div></div>
      <button class="vx-btn full" data-start style="margin-top:8px">Mulai belajar</button></div></div>`;
    sheet.onclick = e => {
      const g = e.target.closest('[data-goal]');
      if (g) { goal = Number(g.dataset.goal); sheet.querySelectorAll('[data-goal]').forEach(b => { b.classList.toggle('on', b === g); b.setAttribute('aria-pressed', b === g); }); return; }
      if (!e.target.closest('[data-start]')) return;
      const name = $('#o-name').value.trim();
      if (!name) { toast('Isi nama panggilan dulu ya'); $('#o-name').focus(); return; }
      save({ ...S, name, allowance: Math.max(0, Number($('#o-allow').value) || 0), dailyGoal: goal });
      closeSheet();
    };
  }

  /* ---------- events ---------- */
  $('#nav').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (!b) return; tab = b.dataset.tab; render(); window.scrollTo(0, 0); });
  $('#app').addEventListener('click', e => {
    const t = e.target;
    const tl = t.closest('[data-tool]'); if (tl) return ({ budget: budgetSheet, latte: latteSheet, scam: scamSheet })[tl.dataset.tool]();
    if (t.closest('[data-guide]')) { $('#kamus').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); return; }
    const ch = t.closest('[data-chest]'); if (ch) { if (!ch.disabled) openChest(ch); return; }
    const hp = t.closest('[data-hop]'); if (hp) return hop(hp);
    if (t.closest('[data-jump]')) { document.querySelector('.node.cur')?.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'center' }); return; }
    const gt = t.closest('[data-go-tab]'); if (gt) { tab = gt.dataset.goTab; render(); window.scrollTo(0, 0); return; }
    const nd = t.closest('[data-node]'); if (nd) return togglePop(nd);
    const L = t.closest('[data-lesson]'); if (L && !L.disabled) return startLesson(L.dataset.lesson);
    if (t.closest('[data-newgoal]')) return goalSheet();
    const D = t.closest('[data-deposit]'); if (D && S.goals.length) return depositSheet(D.dataset.deposit);
    const ty = t.closest('[data-type]'); if (ty) { spendType = ty.dataset.type; render(); return; }
    if (t.closest('[data-addspend]')) {
      const name = $('#s-name').value.trim(), amount = Math.round(Number($('#s-amt').value));
      if (!name || !(amount > 0)) { toast('Isi nama dan jumlahnya'); return; }
      save({ ...S, spends: [...S.spends, { id: uid(), date: today(), name, amount, type: spendType }] });
      render(); toast('Tercatat'); return;
    }
    const del = t.closest('[data-del]'); if (del) { save({ ...S, spends: S.spends.filter(s => s.id !== del.dataset.del) }); render(); return; }
    const g = t.closest('[data-goal]'); if (g) { save({ ...S, dailyGoal: Number(g.dataset.goal) }); render(); return; }
    if (t.closest('[data-reset]') && confirm('Hapus semua progres, tabungan, dan catatan? Ini tidak bisa dibatalkan.')) { save({ ...fresh }); tab = 'learn'; render(); }
  });
  $('#app').addEventListener('change', e => { if (e.target.id === 'p-allow') { save({ ...S, allowance: Math.max(0, Number(e.target.value) || 0) }); toast('Uang saku disimpan'); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#sheet .modal')) closeSheet(); });

  render();
})();
