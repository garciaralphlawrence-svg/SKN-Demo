(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer:fine)').matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const peso = n => '₱' + Math.round(n).toLocaleString('en-PH');
  const MSGR = 'https://m.me/100091680496274';

  /* ============ DATA (from the SKN Aesthetic Center Tomas Morato Facebook page) ============ */
  // id, name, category, price, inclusions, poster, new?
  const PK = [
    ['glass-skin', 'AI Glass Skin Facial', 'face', 8988, '3 sessions + 3 free · ₱2,500 per session', 'glass-skin', true],
    ['renew', 'SKN Renew', 'face', 8988, '3 sessions + 3 free · PRP-powered skin reset', 'renew'],
    ['revive', 'Revívè', 'face', 12000, '3 sessions + 3 free · restores and revitalizes', 'revive'],
    ['reboot', 'Reboot', 'face', 25000, '2 sessions + 2 free · for that glass skin', 'reboot'],
    ['glow-boost', 'SKN Glow Boost', 'face', 25000, 'Amplifies your skin’s natural radiance', 'glow-boost'],
    ['beauty-dose', 'Beauty Dose', 'face', 12000, '12 sessions for radiant, glowing skin', 'beauty-dose'],
    ['exosome', 'Exosome Therapy', 'face', 24000, '2 sessions + 2 free + 1 free deep facial · single ₱10,500', 'exosome'],
    ['rejuran', 'Rejuran Package', 'face', 40000, '2 sessions + 1 free · per session ₱15,000 (members) / ₱20,000', 'rejuran'],
    ['bb-glow', 'Korean BB Glow', 'face', 4500, '2 sessions + 2 free · glass, youthful skin', 'bb-glow'],
    ['pico', 'Pico Ultra Whitening', 'laser', 8988, '3 sessions + 3 free · clearer, even-looking skin', 'pico'],
    ['co2', 'CO2 Carbon Fractional Laser', 'laser', 9000, '3 sessions + 3 free · ₱2,500 per session', 'co2'],
    ['carbon', 'Carbon Laser', 'laser', 4500, '3 sessions + 1 free · ₱2,500 per session', 'carbon'],
    ['underarm', 'Ultimate Underarm Whitening', 'laser', 5000, '8 hair laser removal, 8 diamond peel, 8 whitening underarm laser, 1 carbon laser', 'underarm'],
    ['diode', 'Unlimited Diode Laser', 'laser', 7988, 'Underarm ₱8,988 · Mustache ₱7,988 · Brazilian ₱14,988 · Arms ₱15,988 · Half legs ₱16,988 · Full legs ₱24,988', 'diode', false, 'from'],
    ['ulthera', 'Ulthera Prime', 'lift', 22000, '2 sessions + 1 free · lift, tighten, define', 'ulthera', true],
    ['hifu', 'HIFU Power Contouring', 'lift', 10000, '2 sessions + 1 free · firmer, lifted skin', 'hifu'],
    ['thermalift', 'Thermalift Advanced', 'lift', 22000, 'Tightens, contours the jawline, lifts the neck · ₱7,500 per session', 'thermalift'],
    ['exilift', 'Exilift Ultra Premium', 'lift', 12000, '6 sessions + 6 free · firmer face and arms', 'exilift'],
    ['airtox', 'SKN Airtox', 'lift', 18000, '3 sessions + 3 free · softer, refined contours', 'airtox', true],
    ['jawtox', 'Jawtox', 'botox', 15000, 'A slimmer, V-shaped jawline', 'jawtox'],
    ['traptox', 'Traptox', 'botox', 15000, 'For confident posture and slender shoulders', 'traptox'],
    ['sweatox', 'Sweatox', 'botox', 15000, 'Underarm Botox to reduce sweat', 'sweatox'],
    ['barbie-arms', 'Barbie Arms Botox', 'botox', 18000, 'For slimmer, sleek arms', 'barbie-arms'],
    ['bioslim', 'SKN Bio Slim', 'body', 28888, '8-week professionally guided body program', 'bioslim'],
    ['sculpt', 'SKN Power Sculpt', 'body', 12000, '6 sessions + 6 free · tone and define', 'sculpt'],
    ['meso', 'Meso Lipo', 'body', 4488, '4 sessions · ₱2,488 per session', 'meso'],
    ['liquid-lipo', 'Premium Liquid Lipo+', 'body', 7988, 'Buy 2 ml, get 2 ml free', 'liquid-lipo'],
    ['alindog', 'Balik Alindog Program', 'body', 6988, '41 sessions: 15 RF, 15 lipocavitation, 10 slimming bed, 1 free Meso Lipo', 'alindog'],
    ['fifty', '50 Sessions Package', 'body', 6988, 'Choose from 10 treatments, your way', '50-sessions'],
    ['power-dose', 'Power Dose Gluta Drip', 'drip', 21000, '10 drips + 30 free treatments + 1 free HIFU with Meso', 'power-dose'],
    ['snow-white', 'Snow White Gluta Drip', 'drip', 16988, '10 drips + 20 free treatments + 1 free HIFU with Meso', 'snow-white'],
    ['celestial', 'Celestial Gluta Drip', 'drip', 8988, '10 drips + 4 free treatments', 'celestial'],
    ['scalp', 'Scalp Revive', 'hair', 12000, '3 sessions + 3 free · for hair loss and thinning', 'scalp']
  ].map(([id, n, c, p, inc, img, nw, from]) => ({ id, n, c, p, inc, img, nw: !!nw, from: from === 'from' }));
  const pk = id => PK.find(x => x.id === id);
  const CATS = [['all', 'All'], ['face', 'Facials & skin'], ['laser', 'Lasers & whitening'], ['lift', 'Lift & contour'], ['botox', 'Botox'], ['body', 'Body & slimming'], ['drip', 'Gluta drips'], ['hair', 'Hair']];

  const GOALS = [
    ['glass', 'Glass skin', 'm-reboot', 'That signature luminous finish.', ['glass-skin', 'reboot', 'bb-glow', 'glow-boost']],
    ['bright', 'Brighter skin', 'm-celestial', 'Clearer, more even-looking skin, from outside and within.', ['pico', 'celestial', 'snow-white', 'power-dose']],
    ['acne', 'Acne & texture', 'm-renew', 'Smoother skin and refined pores.', ['carbon', 'co2', 'renew', 'fifty']],
    ['renew', 'Renew & repair', 'm-revive', 'Plump, rejuvenated, glowing skin.', ['exosome', 'rejuran', 'revive', 'beauty-dose']],
    ['lift', 'Lift & tighten', 'm-glow', 'A lifted look, without surgery.', ['ulthera', 'hifu', 'thermalift', 'exilift']],
    ['vshape', 'V-shape & contour', 'm-healthy', 'Softer contours and a slimmer jawline.', ['jawtox', 'airtox', 'traptox']],
    ['body', 'Slim & sculpt', 'm-diode', 'Body goals with a professional plan.', ['bioslim', 'sculpt', 'meso', 'alindog', 'liquid-lipo']],
    ['hairfree', 'Smooth & hair-free', 'm-diode', 'Goodbye, weekly shaving.', ['diode', 'underarm', 'sweatox']],
    ['hair', 'Fuller hair', 'm-scalp', 'For hair loss, baldness and thinning hair.', ['scalp']]
  ];

  const FIFTY = ['RF (face & body)', 'Lipocavitation', 'Slimming Ion', 'Hair Laser Removal', 'Whitening Laser', 'Diamond Peel', 'Galvanic', 'Bleaching', 'High Frequency', 'LED Light (acne)'];

  const QUOTES = [
    ['50 Sessions', 'Maraming maraming salamat sa pag-aalaga sa aking face. Sobrang laki ng improvement. God bless you!', 'Ruby C.'],
    ['Pico Laser', 'Effective ang Pico laser sakin. Thank you for your great service, Loys!', 'Cheryl O.'],
    ['Exilift Ultra', 'My skin glow and improve the elasticity of my skin, especially my face.', 'Honey C.'],
    ['Power Dose Gluta Drip', 'So far so good. Consistent ang gluta drip nila, feeling ko mas lumalakas ako.', 'Marites G.'],
    ['Power Dose Gluta Drip', '5th session of Power Dose, visible na yung result. Napakagaan ng kamay ni Nurse.', 'Joseph A.'],
    ['Facial', 'She was nice & gentle in handling the treatment. It was also nice that she informs first before doing the treatment procedures.', 'Thea C.'],
    ['50 Sessions', 'Been seeing improvements! Thank you, service and people are nice.', 'Shaillo V.'],
    ['UA Whitening', 'After 3 sessions of IPL UA, I can already see the difference. Thank you!', 'Gia C.']
  ];

  const BR = [
    { id: 'qc', name: 'Quezon City · Tomas Morato', addr: '2nd floor, Amarah & Aiome Residences, Scout Gandia St., Tomas Morato, Quezon City', phone: '0907 005 3168', home: true },
    { id: 'sjdm', name: 'SJDM, Bulacan', addr: 'Giron Building (Petron Gas Station), Governor Halili Road, Tungkong Mangga, San Jose del Monte, Bulacan' },
    { id: 'balagtas', name: 'Balagtas, Bulacan', addr: 'St. Anne Square Bldg., Brgy. Wawa, Balagtas, Bulacan' },
    { id: 'antipolo', name: 'Antipolo, Rizal', addr: 'Megathon Building, L. Sumulong Memorial Circle, Antipolo, Rizal' },
    { id: 'cdo', name: 'Cagayan de Oro', addr: 'C.M. Recto Ave., in front of SM Downtown Premier, Cagayan de Oro' }
  ];

  /* ============ headline ============ */
  $$('.split').forEach(el => {
    const parts = el.innerHTML.split(/\s+|&nbsp;/).filter(Boolean);
    el.innerHTML = parts.map((w, i) => `<span class="w"><span style="transition-delay:${.2 + i * .1}s">${w}</span></span>`).join(' ');
    setTimeout(() => el.classList.add('in'), 100);
  });

  /* ============ finder ============ */
  const goals = $('#goals'), fcard = $('#fcard');
  goals.innerHTML = GOALS.map(([id, l], i) => `<button class="goal ${i ? '' : 'on'}" role="tab" aria-selected="${!i}" data-g="${id}">${l}</button>`).join('');
  function showGoal(id, anim) {
    const [, label, img, txt, ids] = GOALS.find(g => g[0] === id);
    $$('.goal').forEach(b => { const on = b.dataset.g === id; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    fcard.innerHTML = `<div class="fimg"><img src="assets/img/${img}.webp" alt=""></div><div><h3>${label}</h3><p>${txt}</p><div class="frows">${ids.map(pk).map(p => `<div class="frow"><div><b>${esc(p.n)}</b><small>${esc(p.inc)}</small></div><span class="pr">${p.from ? 'from ' : ''}${peso(p.p)}</span><button data-book data-pick="${esc(p.n)}">Book</button></div>`).join('')}</div><button class="btn btn-ghost dark" data-book data-pick="Skin consultation (not sure yet)">Not sure? Ask for a skin consultation</button></div>`;
    if (anim) { fcard.classList.remove('swap'); void fcard.offsetWidth; fcard.classList.add('swap'); }
  }
  showGoal('glass');
  goals.addEventListener('click', e => { const b = e.target.closest('.goal'); if (b) showGoal(b.dataset.g, true); });

  /* ============ packages ============ */
  let cat = 'all';
  $('#pchips').innerHTML = CATS.map(([id, l]) => `<button class="chip ${id === cat ? 'on' : ''}" role="tab" aria-selected="${id === cat}" data-c="${id}">${l}</button>`).join('');
  function renderPk() {
    const list = PK.filter(p => cat === 'all' || p.c === cat);
    $('#pgrid').innerHTML = list.map(p => `<button class="pk" data-pk="${p.id}" aria-label="View ${esc(p.n)} poster"><div class="pimg"><img src="assets/img/promo/${p.img}.webp" alt="${esc(p.n)} poster" loading="lazy">${p.nw ? '<span class="new">NEW</span>' : ''}</div><div class="pb"><h3>${esc(p.n)}</h3><p class="inc">${esc(p.inc)}</p><div class="pp"><b>${p.from ? '<small style="font-size:.6em">from </small>' : ''}${peso(p.p)}</b><span>Installment ✓</span></div></div></button>`).join('');
  }
  renderPk();
  $('#pchips').addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; cat = c.dataset.c; $$('.chip').forEach(x => { x.classList.toggle('on', x === c); x.setAttribute('aria-selected', x === c); }); renderPk(); });
  const lb = $('#lightbox'); let lbP, lbLast;
  $('#pgrid').addEventListener('click', e => { const b = e.target.closest('.pk'); if (!b) return; lbLast = b; lbP = pk(b.dataset.pk); $('#lbImg').src = `assets/img/promo/${lbP.img}.webp`; $('#lbImg').alt = lbP.n + ' poster'; $('#lbCap').textContent = `${lbP.n} · ${lbP.from ? 'from ' : ''}${peso(lbP.p)}`; lb.hidden = false; document.body.style.overflow = 'hidden'; $('[data-lb-close]').focus(); });
  const closeLb = () => { lb.hidden = true; document.body.style.overflow = ''; lbLast && lbLast.focus(); };
  lb.addEventListener('click', e => { if (e.target.closest('[data-lb-close]') || e.target === lb) closeLb(); });
  $('#lbBook').addEventListener('click', () => { closeLb(); openBooking({ service: lbP.n }); });

  /* ============ 50 sessions builder ============ */
  const plan = Object.fromEntries(FIFTY.map(f => [f, 0]));
  const used = () => Object.values(plan).reduce((a, b) => a + b, 0);
  function renderFifty() {
    const u = used();
    $('#flist').innerHTML = FIFTY.map((f, i) => `<div class="fi ${plan[f] ? 'has' : ''}"><span>${f}</span><div class="ctl"><button data-f="${i}" data-d="-1" ${plan[f] ? '' : 'disabled'} aria-label="Remove one ${f} session">−</button><b>${plan[f]}</b><button data-f="${i}" data-d="1" ${u >= 50 ? 'disabled' : ''} aria-label="Add one ${f} session">+</button></div></div>`).join('');
    $('#fUsed').textContent = u; $('#fBar').style.width = (u / 50 * 100) + '%'; $('#fBook').disabled = !u;
    $('#perSes').textContent = peso(6988 / 50);
  }
  renderFifty();
  $('#flist').addEventListener('click', e => { const b = e.target.closest('button[data-f]'); if (!b) return; const f = FIFTY[+b.dataset.f], d = +b.dataset.d; if (d > 0 && used() >= 50) return; plan[f] = Math.max(0, plan[f] + d * (e.shiftKey ? 5 : 1)); while (used() > 50) plan[f]--; renderFifty(); });
  $('#fReset').addEventListener('click', () => { FIFTY.forEach(f => plan[f] = 0); renderFifty(); });
  $('#fBook').addEventListener('click', () => { const sum = FIFTY.filter(f => plan[f]).map(f => `${f} ×${plan[f]}`).join(', '); openBooking({ service: '50 Sessions Package', notes: `My plan (${used()}/50): ${sum}` }); });

  /* ============ quotes + branches ============ */
  $('#qgrid').innerHTML = QUOTES.map(([t, q, n]) => `<figure class="q reveal"><span class="tr">${esc(t)}</span><span class="hearts" aria-label="5 hearts">♥♥♥♥♥</span><p>“${esc(q)}”</p><cite>— ${esc(n)}</cite></figure>`).join('');
  $('#ogrid').innerHTML = BR.slice(1).map(b => `<div class="oc reveal"><h4>${b.name}</h4><p>${esc(b.addr)}</p><a href="https://maps.google.com/?q=${encodeURIComponent(b.addr)}" target="_blank" rel="noopener">Open in Maps ↗</a><button data-book data-branch="${b.id}">Book here →</button></div>`).join('');

  /* ============ reveal / scroll ============ */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = ((i % 4) * .08) + 's'; io.observe(el); });
  const nav = $('#nav'), bar = $('.progress span'), fb = $('.float-book'), secs = $$('main section[id]'), navLinks = $$('.links a');
  function onScroll() {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('solid', y > 40); fb.classList.toggle('show', y > innerHeight * .9);
    bar.style.width = Math.min(100, y / h * 100) + '%';
    let cur = ''; secs.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) cur = s.id; });
    navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur));
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('#burger'), links = $('#links');
  const setMenu = o => { links.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); document.body.style.overflow = o ? 'hidden' : ''; };
  burger.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  $$('.links a, .links button').forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* sparkles */
  const cv = $('#sparks');
  if (cv && !reduce) {
    const ctx = cv.getContext('2d'); let W, H; const ps = [];
    const size = () => { const d = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    size(); addEventListener('resize', size);
    for (let i = 0; i < (innerWidth < 640 ? 22 : 44); i++) ps.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() < .25 ? 3 + Math.random() * 4 : 1 + Math.random() * 1.5, s: .05 + Math.random() * .2, ph: Math.random() * 6.28, sp: .01 + Math.random() * .03 });
    let vis = true; new IntersectionObserver(([e]) => vis = e.isIntersecting).observe(cv);
    const star = (x, y, r, a) => { ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a; ctx.fillStyle = '#d9b562'; ctx.beginPath(); ctx.moveTo(0, -r * 2); ctx.quadraticCurveTo(0, 0, r * 2, 0); ctx.quadraticCurveTo(0, 0, 0, r * 2); ctx.quadraticCurveTo(0, 0, -r * 2, 0); ctx.quadraticCurveTo(0, 0, 0, -r * 2); ctx.fill(); ctx.restore(); };
    (function t() {
      if (vis) { ctx.clearRect(0, 0, W, H); for (const p of ps) { p.y -= p.s; p.ph += p.sp; if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; } const a = .2 + Math.abs(Math.sin(p.ph)) * .7; if (p.r > 2.5) star(p.x, p.y, p.r * (.6 + .4 * Math.abs(Math.sin(p.ph))), a * .8); else { ctx.globalAlpha = a * .5; ctx.fillStyle = '#9fb5e8'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.28); ctx.fill(); } } ctx.globalAlpha = 1; }
      requestAnimationFrame(t);
    })();
  }
  if (!reduce && fine) {
    const st = $('.stage');
    $('.hero').addEventListener('pointermove', e => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; st.style.translate = `${x * -18}px ${y * -14}px`; $$('.glass').forEach((g, i) => g.style.translate = `${x * (16 + i * 10)}px ${y * (12 + i * 8)}px`); });
    $$('.magnet').forEach(b => { b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .16}px,${(e.clientY - r.top - r.height / 2) * .28}px)`; }); b.addEventListener('pointerleave', () => b.style.transform = ''); });
  }

  /* ============ booking ============ */
  let lastFocus;
  const openModal = m => { lastFocus = document.activeElement; m.hidden = false; document.body.style.overflow = 'hidden'; };
  const closeModal = m => { m.hidden = true; document.body.style.overflow = ''; lastFocus && lastFocus.focus && lastFocus.focus(); };
  document.addEventListener('keydown', e => {
    if (!lb.hidden) { if (e.key === 'Escape') closeLb(); return; }
    const m = $$('.modal').find(x => !x.hidden);
    if (m) { if (e.key === 'Escape') closeModal(m); if (e.key === 'Tab') { const f = $$('button:not(:disabled),input,select,a[href]', m).filter(x => x.offsetParent); if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); } } }
    else if (e.key === 'Escape' && !chat.hidden) closeChat();
  });
  const bm = $('#book'), B = { branch: 'qc', service: null, date: null, time: null, step: 0, notes: '' };
  const sel = $('#bService');
  sel.innerHTML = '<optgroup label="Not sure yet"><option>Skin consultation (not sure yet)</option></optgroup>' + CATS.slice(1).map(([c, l]) => `<optgroup label="${l}">${PK.filter(p => p.c === c).map(p => `<option>${esc(p.n)}</option>`).join('')}</optgroup>`).join('') + '<optgroup label="Other"><option>SKN Ice Blue Hydrafacial</option><option>PRP Treatment</option></optgroup>';
  $('#bBranches').innerHTML = BR.map(b => `<button type="button" class="bopt" data-id="${b.id}"><b>SKN ${b.name}</b><small>${esc(b.addr)}</small></button>`).join('');
  $('#bBranches').addEventListener('click', e => { const o = e.target.closest('.bopt'); if (!o) return; B.branch = o.dataset.id; $$('.bopt').forEach(x => x.classList.toggle('on', x === o)); refreshNav(); setTimeout(() => go(1), 250); });
  sel.addEventListener('change', () => { B.service = sel.value; refreshNav(); });
  let calY, calM;
  const ph = () => { const p = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Manila', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()); const g = t => +p.find(x => x.type === t).value; return new Date(g('year'), g('month') - 1, g('day')); };
  function renderCal() {
    const t = ph(), first = new Date(calY, calM, 1), dn = new Date(calY, calM + 1, 0).getDate(), max = new Date(t); max.setDate(max.getDate() + 60);
    $('#calTitle').textContent = first.toLocaleDateString('en-PH', { month: 'long', year: 'numeric' });
    $('#calPrev').disabled = calY === t.getFullYear() && calM === t.getMonth(); $('#calNext').disabled = new Date(calY, calM + 1, 1) > max;
    let h = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => `<span class="dow">${d}</span>`).join('');
    for (let i = 0; i < first.getDay(); i++) h += '<span></span>';
    for (let d = 1; d <= dn; d++) { const dt = new Date(calY, calM, d), dis = dt < t || dt > max; h += `<button type="button" data-d="${d}" ${dis ? 'disabled' : ''} class="${B.date && dt.getTime() === B.date.getTime() ? 'sel' : ''} ${dt.getTime() === t.getTime() ? 'today' : ''}" aria-label="${dt.toDateString()}">${d}</button>`; }
    $('#calGrid').innerHTML = h;
  }
  const TOD = [['Morning', 'before 12 noon'], ['Afternoon', '12 noon onwards'], ['Any time', 'whatever is open']];
  function renderSlots() {
    const g = $('#slotGrid');
    if (!B.date) { $('#slotTitle').textContent = 'Pick a date'; g.innerHTML = ''; return; }
    $('#slotTitle').textContent = B.date.toLocaleDateString('en-PH', { weekday: 'long', month: 'short', day: 'numeric' });
    g.innerHTML = TOD.map(([t, s]) => `<button type="button" data-t="${t}" class="${B.time === t ? 'sel' : ''}">${t}<small>${s}</small></button>`).join('');
  }
  $('#calGrid').addEventListener('click', e => { const b = e.target.closest('button[data-d]'); if (!b) return; B.date = new Date(calY, calM, +b.dataset.d); renderCal(); renderSlots(); refreshNav(); });
  $('#slotGrid').addEventListener('click', e => { const b = e.target.closest('button[data-t]'); if (!b) return; B.time = b.dataset.t; renderSlots(); refreshNav(); });
  $('#calPrev').onclick = () => { calM--; if (calM < 0) { calM = 11; calY--; } renderCal(); };
  $('#calNext').onclick = () => { calM++; if (calM > 11) { calM = 0; calY++; } renderCal(); };
  const panes = $$('.bpane'), stepsEl = $$('#bsteps li'), bNext = $('#bNext'), bBack = $('#bBack'), bnav = $('#bnav');
  const canNext = () => [B.branch, B.service, B.date && B.time, true][B.step];
  function refreshNav() { bNext.disabled = !canNext(); bBack.style.visibility = B.step ? 'visible' : 'hidden'; bNext.style.display = B.step >= 3 ? 'none' : ''; }
  const brObj = () => BR.find(b => b.id === B.branch);
  const dateTxt = () => B.date.toLocaleDateString('en-PH', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' }) + ' · ' + B.time;
  function go(s) {
    B.step = s;
    panes.forEach(p => p.classList.toggle('on', +p.dataset.step === s));
    stepsEl.forEach((li, i) => { li.classList.toggle('on', i === s); li.classList.toggle('done', i < s); });
    $('#bsteps').hidden = s === 4; bnav.hidden = s === 4; $('#bookT').hidden = s === 4; $('.kicker', bm).hidden = s === 4;
    if (s === 1 && !B.service) B.service = sel.value;
    if (s === 2) { const t = ph(); if (calY == null) { calY = t.getFullYear(); calM = t.getMonth(); } renderCal(); renderSlots(); }
    if (s === 3) { $('#bSummary').innerHTML = `<b>Branch:</b> SKN ${brObj().name}<br><b>Package:</b> ${esc(B.service)}<br><b>Preferred:</b> ${dateTxt()}`; if (B.notes) $('#bForm [name=notes]').value = B.notes; }
    refreshNav();
    const f = $('.bpane.on button:not(:disabled), .bpane.on select, .bpane.on input', bm); f && setTimeout(() => f.focus(), 60);
  }
  bNext.onclick = () => canNext() && go(B.step + 1);
  bBack.onclick = () => go(Math.max(0, B.step - 1));
  $('#bsteps').addEventListener('click', e => { const i = stepsEl.indexOf(e.target.closest('li')); if (i > -1 && i < B.step) go(i); });
  function openBooking(o = {}) {
    B.branch = o.branch || B.branch || 'qc'; B.date = null; B.time = null; B.notes = o.notes || '';
    if (o.service) { sel.value = o.service; if (sel.value !== o.service) { sel.add(new Option(o.service, o.service), 0); sel.value = o.service; } }
    B.service = sel.value; $$('.bopt').forEach(x => x.classList.toggle('on', x.dataset.id === B.branch));
    openModal(bm); go(o.service ? 2 : o.branch ? 1 : 0);
  }
  let via = 'ms';
  $$('.send-row button').forEach(b => b.addEventListener('click', () => via = b.dataset.via));
  $('#bForm').addEventListener('submit', async e => {
    e.preventDefault();
    const fd = new FormData(e.target), b = brObj();
    const msg = `Hi SKN! I'd like to book a session.\n\nName: ${fd.get('name')}\nMobile: ${fd.get('phone')}\nBranch: ${b.name}\nPackage: ${B.service}\nPreferred: ${dateTxt()}` + (fd.get('notes') ? `\nNotes: ${fd.get('notes')}` : '') + '\n\n(Sent from the SKN Aesthetic Center website)';
    let url, note;
    if (via === 'ms') { try { await navigator.clipboard.writeText(msg); } catch {} url = MSGR; note = 'We copied your booking details. Paste them in Messenger and press send.'; }
    else if (via === 'sms') { url = `sms:09070053168?&body=${encodeURIComponent(msg)}`; note = 'We opened your messages app with your booking details. Just press send.'; }
    else { url = `mailto:sknaestheticcenter@gmail.com?subject=${encodeURIComponent('Booking request · ' + B.service)}&body=${encodeURIComponent(msg)}`; note = 'We opened your email app with your booking details. Just press send.'; }
    if (via === 'sms') location.href = url; else window.open(url, '_blank', 'noopener');
    try { const all = JSON.parse(localStorage.getItem('skn-bookings') || '[]'); all.push({ b: b.name, s: B.service, w: dateTxt() }); localStorage.setItem('skn-bookings', JSON.stringify(all.slice(-5))); } catch {}
    $('#doneText').textContent = note + ' The SKN team will confirm your exact time.';
    e.target.reset(); go(4);
  });
  document.addEventListener('click', e => {
    const bk = e.target.closest('[data-book]');
    if (bk) { e.preventDefault(); if (!chat.hidden && bk.closest('.chat')) closeChat(); openBooking({ service: bk.dataset.pick, branch: bk.dataset.branch }); return; }
    if (e.target.closest('[data-chat]')) { e.preventDefault(); openChat(); return; }
    if (e.target.closest('[data-close]')) { closeModal(e.target.closest('.modal')); return; }
    if (e.target.classList.contains('modal')) closeModal(e.target);
  });

  /* ============ assistant ============ */
  const chat = $('#chat'), log = $('#chatLog'), chips = $('#chatChips'), fab = $('.chat-fab');
  const BOOK = (svc, t = 'Book now') => ({ t, book: svc || '' });
  const line = id => { const p = pk(id); return `<li><b>${p.n}</b>: ${p.from ? 'from ' : ''}${peso(p.p)} <small>(${esc(p.inc)})</small></li>`; };
  const list = ids => '<ul>' + ids.map(line).join('') + '</ul>';
  const K = [
    { k: ['hi', 'hello', 'hey', 'kumusta', 'good morning', 'good afternoon', 'good evening'], a: () => ['Hi SKN babe! ✦ Ask me about our packages, prices, installment, branches or booking.'] },
    { k: ['installment', 'hulugan', 'payment', 'pay', 'gcash', 'card', 'downpayment'], a: () => ['Yes! Almost all SKN packages are <b>open for installment</b>. Message the team for the terms that fit you.', [{ t: 'Messenger', href: MSGR }]] },
    { k: ['price', 'prices', 'magkano', 'how much', 'cost', 'presyo', 'rate', 'package', 'packages', 'promo', 'promos'], w: .8, a: () => ['Some of our current packages:' + list(['glass-skin', 'pico', 'celestial', 'hifu', 'fifty', 'alindog']) + 'See all of them in the Packages section.', [{ t: 'See all packages', go: '#packages' }, BOOK('', 'Book now')]] },
    { k: ['glass', 'facial', 'facials', 'hydrafacial', 'bb glow', 'bb-glow', 'reboot', 'glow boost', 'beauty dose'], a: () => ['For glowing, glass skin:' + list(['glass-skin', 'bb-glow', 'reboot', 'glow-boost', 'beauty-dose']) + 'We also have the <b>SKN Ice Blue Hydrafacial</b>: 8 steps from AI skin analysis to LED light therapy.', [BOOK('AI Glass Skin Facial', 'Book Glass Skin')]] },
    { k: ['whitening', 'white', 'puti', 'pumuti', 'pico', 'dark spots', 'melasma', 'even tone'], a: () => ['For brighter, even-looking skin:' + list(['pico', 'celestial', 'snow-white', 'power-dose']), [BOOK('Pico Ultra Whitening', 'Book Pico')]] },
    { k: ['gluta', 'drip', 'drips', 'iv', 'power dose', 'snow white', 'celestial'], w: 1.4, a: () => ['Our gluta drip packages:' + list(['power-dose', 'snow-white', 'celestial']), [BOOK('Power Dose Gluta Drip', 'Book a drip')]] },
    { k: ['acne', 'pimple', 'tigyawat', 'pores', 'oily', 'carbon', 'co2', 'scar', 'scars', 'peklat'], a: () => ['For acne, pores and texture:' + list(['carbon', 'co2', 'renew']) + 'The <b>50 Sessions</b> package also includes LED light acne treatment.', [BOOK('Carbon Laser', 'Book Carbon Laser')]] },
    { k: ['exosome', 'rejuran', 'revive', 'renew', 'prp', 'aging', 'anti aging'], a: () => ['For skin repair and renewal:' + list(['exosome', 'rejuran', 'revive', 'renew']) + 'SKN members get special rates on Rejuran.', [BOOK('Exosome Therapy', 'Book Exosome')]] },
    { k: ['ulthera', 'hifu', 'lift', 'sagging', 'thermalift', 'exilift', 'tighten', 'tightening'], a: () => ['To lift and tighten without surgery:' + list(['ulthera', 'hifu', 'thermalift', 'exilift']), [BOOK('Ulthera Prime', 'Book Ulthera Prime')]] },
    { k: ['botox', 'jawtox', 'jaw', 'v-shape', 'vshape', 'traptox', 'shoulder', 'sweatox', 'sweat', 'pawis', 'airtox', 'barbie'], a: () => ['Botox at SKN:' + list(['jawtox', 'traptox', 'sweatox', 'barbie-arms', 'airtox']), [BOOK('Jawtox', 'Book Jawtox')]] },
    { k: ['slim', 'slimming', 'fat', 'taba', 'pumayat', 'weight', 'bio slim', 'bioslim', 'meso', 'lipo', 'alindog', 'sculpt', 'tummy', 'tiyan'], a: () => ['For body goals:' + list(['bioslim', 'alindog', 'meso', 'liquid-lipo', 'sculpt']), [BOOK('SKN Bio Slim', 'Book Bio Slim')]] },
    { k: ['50', '50 sessions', 'fifty', 'bundle'], w: 2, a: () => ['The <b>50 Sessions Package is ₱6,988</b> (about ₱140 per session). You choose from RF (face & body), lipocavitation, slimming ion, hair laser removal, whitening laser, diamond peel, galvanic, bleaching, high frequency and LED light for acne.', [{ t: 'Build my 50 sessions', go: '#fifty' }]] },
    { k: ['diode', 'hair removal', 'laser hair', 'underarm', 'kili', 'kilikili', 'shave', 'ahit', 'brazilian', 'legs', 'mustache'], a: () => ['<b>Unlimited Diode Laser</b> (unlimited sessions for your area): Underarm ₱8,988 · Mustache ₱7,988 · Brazilian ₱14,988 · Arms ₱15,988 · Half legs ₱16,988 · Full legs ₱24,988.<br>Or the <b>Ultimate Underarm Whitening</b> package for ₱5,000.', [BOOK('Unlimited Diode Laser', 'Book Diode')]] },
    { k: ['hair loss', 'nalalagas', 'kalbo', 'bald', 'thinning', 'scalp', 'buhok'], w: 1.5, a: () => ['<b>Scalp Revive</b> is our package for hair loss, baldness and thinning hair: 3 sessions + 3 free for ₱12,000.', [BOOK('Scalp Revive', 'Book Scalp Revive')]] },
    { k: ['where', 'saan', 'address', 'location', 'tomas morato', 'morato', 'scout gandia', 'amarah', 'map', 'qc'], a: () => ['We’re on the <b>2nd floor of Amarah & Aiome Residences, Scout Gandia St., Tomas Morato, Quezon City</b>. Call or text 0907 005 3168.', [{ t: 'Open map', go: '#branches' }, BOOK('', 'Book here')]] },
    { k: ['branch', 'branches', 'bulacan', 'sjdm', 'balagtas', 'antipolo', 'rizal', 'cdo', 'cagayan'], a: () => ['SKN has 5 branches:<ul>' + BR.map(b => `<li><b>${b.name}</b>: ${esc(b.addr)}</li>`).join('') + '</ul>', [{ t: 'See branches', go: '#branches' }]] },
    { k: ['open', 'hours', 'oras', 'bukas', 'sarado', 'schedule', 'sched', 'today'], a: () => ['Please message us for today’s available slots. Pick a date and preferred time in the booking form, and the team will confirm the exact time.', [BOOK('', 'Request a slot'), { t: 'Messenger', href: MSGR }]] },
    { k: ['book', 'booking', 'appointment', 'reserve', 'pa book', 'pabook', 'slot'], a: () => ['Sure! Choose your package and preferred date, and I’ll prepare your request for Messenger, text or email.', [BOOK('', 'Start booking')]] },
    { k: ['contact', 'phone', 'number', 'call', 'email', 'messenger', 'text'], a: () => ['Tomas Morato: <b>0907 005 3168</b><br>Email: sknaestheticcenter@gmail.com', [{ t: 'Messenger', href: MSGR }, { t: 'Call', href: 'tel:09070053168' }]] },
    { k: ['member', 'members', 'membership'], a: () => ['SKN members get special rates. For example, Rejuran is ₱15,000 per session for members vs ₱20,000. Ask the team how to become a member.', [{ t: 'Messenger', href: MSGR }]] },
    { k: ['safe', 'ligtas', 'masakit', 'pain', 'nervous', 'kabado', 'first time'], a: () => ['Feeling a bit nervous? Don’t worry. Our team walks you through every step and treats your skin with the gentlest care. As one client said: “It was also nice that she informs first before doing the treatment procedures.”', [BOOK('Skin consultation (not sure yet)', 'Book a consultation')]] },
    { k: ['about', 'who', 'years', 'anniversary', 'history'], a: () => ['SKN Aesthetic Center just celebrated <b>5 years of beauty, confidence and trust</b>, and our Tomas Morato branch reopened with a new look. We have 5 branches in QC, Bulacan, Antipolo and Cagayan de Oro.'] },
    { k: ['my booking', 'my appointment', 'booked'], a: () => { let l = []; try { l = JSON.parse(localStorage.getItem('skn-bookings') || '[]'); } catch {} return l.length ? ['Requests from this device:<ul>' + l.map(x => `<li>${esc(x.s)} · ${esc(x.b)} · ${esc(x.w)}</li>`).join('') + '</ul>'] : ["I don't see any requests from this device yet.", [BOOK('', 'Book now')]]; } },
    { k: ['services', 'service', 'serbisyo', 'serbisyo nyo', 'offer', 'offers', 'treatments', 'treatment', 'procedures', 'procedure', 'what do you do', 'ano meron', 'anong meron', 'available', 'specialize'], w: .7, a: () => ['Here’s what we offer at <b>SKN Aesthetic Center</b>:<ul>' + CATS.slice(1).map(([c, l]) => `<li><b>${l}</b>: ${PK.filter(p => p.c === c).map(p => esc(p.n)).join(', ')}</li>`).join('') + '</ul>Ask me about any of them for prices, or see all our packages. Book here or message us on Messenger.', [{ t: 'See all packages', go: '#packages' }, BOOK('', 'Book now'), { t: 'Messenger', href: MSGR }]] },
    { k: ['thanks', 'thank you', 'salamat', 'ty', 'ok', 'okay', 'sige'], a: () => ['You’re welcome! ✦ Love the SKN you’re in.'] }
  ];
  const norm = s => ' ' + s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9+\s-]/g, ' ').replace(/\s+/g, ' ') + ' ';
  function reply(q) {
    const t = norm(q); let best = null, score = 0;
    for (const it of K) { let s = 0; for (const k of it.k) if (t.includes(' ' + k + ' ') || (k.length > 4 && t.includes(k))) s += (k.includes(' ') ? 2 : 1) * (it.w || 1); if (s > score) { score = s; best = it; } }
    if (best && best.k.includes('magkano')) { const hit = PK.filter(p => t.split(' ').some(w => w.length > 3 && p.n.toLowerCase().includes(w))); if (hit.length && hit.length < 6) return [list(hit.map(p => p.id)), [BOOK(hit[0].n, 'Book ' + hit[0].n)]]; }
    if (!best) { const hit = PK.filter(p => t.split(' ').some(w => w.length > 3 && p.n.toLowerCase().includes(w))); if (hit.length && hit.length < 6) return [list(hit.map(p => p.id)), [BOOK(hit[0].n, 'Book now')]]; return ["I'm not sure about that yet. Try <b>glass skin, whitening, gluta drip, Ulthera, Botox, slimming, diode, installment</b> or <b>branches</b>, or message the team.", [{ t: 'Messenger', href: MSGR }, BOOK('', 'Book now')]]; }
    return best.a();
  }
  function add(html, who = 'bot', acts) {
    const d = document.createElement('div'); d.className = 'msg ' + who; d.innerHTML = html;
    if (acts && acts.length) { const a = document.createElement('div'); a.className = 'acts'; acts.forEach(x => { if (x.href) a.insertAdjacentHTML('beforeend', `<a href="${x.href}" ${x.href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>${x.t}</a>`); else if (x.go) { const b = document.createElement('button'); b.textContent = x.t; b.onclick = () => { closeChat(); $(x.go).scrollIntoView({ behavior: 'smooth' }); }; a.append(b); } else a.insertAdjacentHTML('beforeend', `<button data-book data-pick="${esc(x.book)}">${x.t}</button>`); }); d.append(a); }
    log.append(d); log.scrollTop = log.scrollHeight;
  }
  function ask(q) {
    if (!q.trim()) return; add(esc(q), 'me');
    const ty = document.createElement('div'); ty.className = 'msg bot typing'; ty.innerHTML = '<i></i><i></i><i></i>'; log.append(ty); log.scrollTop = log.scrollHeight;
    setTimeout(() => { ty.remove(); const [h, a] = reply(q); add(h, 'bot', a); }, 550 + Math.random() * 450);
  }
  const CHIPS = ['Packages & prices', 'Glass skin', 'Whitening', 'Gluta drip', 'Ulthera', 'Slimming', '50 Sessions', 'Installment', 'Location'];
  chips.innerHTML = CHIPS.map(c => `<button type="button">${c}</button>`).join('');
  chips.addEventListener('click', e => { const b = e.target.closest('button'); if (b) ask(b.textContent); });
  $('#chatForm').addEventListener('submit', e => { e.preventDefault(); const i = $('#chatIn'); ask(i.value); i.value = ''; });
  let greeted = false;
  function openChat() { chat.hidden = false; fab.style.display = 'none'; if (!greeted) { greeted = true; add('Hi SKN babe! ✦ I’m the <b>SKN Aesthetic Center</b> assistant. Ask me about packages, prices, installment or booking.'); } setTimeout(() => $('#chatIn').focus(), 100); }
  function closeChat() { chat.hidden = true; fab.style.display = ''; }
  $('[data-chat-close]').onclick = closeChat;
})();
