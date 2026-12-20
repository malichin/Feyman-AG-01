/* strumenti interattivi dei capitoli */
const DIRS = [['N', 'Nord', 0, ['Settentrione', 'Mezzanotte']], ['NE', 'Nord-Est', 45, []], ['E', 'Est', 90, ['Oriente', 'Levante']], ['SE', 'Sud-Est', 135, []], ['S', 'Sud', 180, ['Meridione', 'Mezzogiorno']], ['SO', 'Sud-Ovest', 225, []], ['O', 'Ovest', 270, ['Occidente', 'Ponente']], ['NO', 'Nord-Ovest', 315, []]];
const WID = {
  bussola: { t: 'La bussola dei sinonimi', run(box) {
    const sec = (a, r1, r2) => { const p = (r, d) => [Math.sin((a + d) * Math.PI / 180) * r, -Math.cos((a + d) * Math.PI / 180) * r]; const [x1, y1] = p(r1, -22.5), [x2, y2] = p(r2, -22.5), [x3, y3] = p(r2, 22.5), [x4, y4] = p(r1, 22.5); return `M${x1} ${y1}L${x2} ${y2}A${r2} ${r2} 0 0 1 ${x3} ${y3}L${x4} ${y4}A${r1} ${r1} 0 0 0 ${x1} ${y1}Z`; };
    box.innerHTML = `<p>Tocca una direzione per scoprire il nome e i sinonimi. Poi prova il gioco!</p>
    <div class="cmp"><svg viewBox="-200 -200 400 400" role="img" aria-label="Bussola con gli otto punti">
      <circle r="190" class="cring"/><path class="sunpath" d="M190 0A190 190 0 0 1-190 0" />
      ${DIRS.map(([s, n, a]) => `<path class="cs${s.length > 1 ? ' mid' : ''}" data-s="${s}" d="${sec(a, 60, 185)}"><title>${n}</title></path>`).join('')}
      ${DIRS.map(([s, n, a]) => { const r = s.length > 1 ? 140 : 135, x = Math.sin(a * Math.PI / 180) * r, y = -Math.cos(a * Math.PI / 180) * r; return `<text class="cl${s.length > 1 ? ' mid' : ''}" x="${x}" y="${y + (s.length > 1 ? 7 : 12)}">${s}</text>`; }).join('')}
      <g class="needle"><path d="M0-95L14 0 0 95-14 0Z" fill="#d93a2f"/><path d="M0 95L14 0H-14Z" fill="#fff" stroke="#14213d" stroke-width="2"/><circle r="9" fill="#14213d"/></g>
      <circle class="sun" r="16" cx="190" cy="0" opacity="0"/>
    </svg></div>
    <div class="cinfo" aria-live="polite"><b>Tocca una direzione</b></div>
    <p class="row"><button type="button" class="btn" id="csun">☀️ Guarda il sole</button><button type="button" class="btn pri" id="cgame">🎯 Gioca: trova la direzione</button></p>`;
    const svg = box.querySelector('svg'), info = box.querySelector('.cinfo'), needle = box.querySelector('.needle'), sun = box.querySelector('.sun');
    let rot = 0, game = null;
    const turn = a => { let d = ((a - rot) % 360 + 540) % 360 - 180; rot += d; needle.style.transform = `rotate(${rot}deg)`; };
    const show = s => { const d = DIRS.find(x => x[0] === s); turn(d[2]); svg.querySelectorAll('.cs').forEach(p => p.classList.toggle('on', p.dataset.s === s)); info.innerHTML = `<b>${d[1]}</b>${d[3].length ? ` = ${d[3].join(' = ')}` : ' (punto intermedio)'}`; };
    const ask = () => { const pool = DIRS.flatMap(d => [d[1], ...d[3]].map(w => [w, d[0]])); const [w, s] = pool[Math.floor(Math.random() * pool.length)]; game.w = w; game.s = s; info.innerHTML = `Domanda ${game.n + 1} di 8 · Dov’è <b>${w}</b>? Tocca la direzione.`; };
    svg.addEventListener('click', e => {
      const p = e.target.closest('.cs'); if (!p) return; const s = p.dataset.s;
      if (!game) { show(s); SFX('tick'); return; }
      turn(DIRS.find(x => x[0] === s)[2]);
      if (s === game.s) { game.ok++; SFX('ok'); p.classList.add('good'); setTimeout(() => p.classList.remove('good'), 600); } else { SFX('no'); p.classList.add('bad'); setTimeout(() => p.classList.remove('bad'), 600); svg.querySelector(`.cs[data-s="${game.s}"]`).classList.add('good'); setTimeout(() => svg.querySelectorAll('.good').forEach(x => x.classList.remove('good')), 900); }
      game.n++;
      if (game.n >= 8) { info.innerHTML = `<b>Hai fatto ${game.ok} su 8!</b> ${game.ok === 8 ? 'Perfetto!' : 'Riprova per farle tutte giuste.'}`; if (game.ok === 8) SFX('ding'); game = null; box.querySelector('#cgame').textContent = '🎯 Gioca ancora'; return; }
      setTimeout(ask, 500);
    });
    box.querySelector('#cgame').addEventListener('click', () => { game = { n: 0, ok: 0 }; svg.querySelectorAll('.cs').forEach(p => p.classList.remove('on')); ask(); });
    box.querySelector('#csun').addEventListener('click', () => {
      const steps = [[90, 'Il sole sorge a <b>Est</b>: per questo l’Est si chiama <b>Levante</b>.'], [180, 'A mezzogiorno il sole è verso <b>Sud</b>: per questo il Sud si chiama <b>Mezzogiorno</b>.'], [270, 'Il sole tramonta a <b>Ovest</b>: per questo l’Ovest si chiama <b>Ponente</b>.'], [0, 'Il <b>Nord</b>, dalla parte opposta al sole di mezzogiorno, si chiama anche <b>Mezzanotte</b>.']];
      let i = 0; sun.setAttribute('opacity', 1);
      const go = () => { if (i >= steps.length || !box.isConnected) { sun.setAttribute('opacity', i >= steps.length ? 0 : 1); return; } const [a, t] = steps[i]; const r = a === 0 ? 0 : 190; sun.setAttribute('cx', Math.sin(a * Math.PI / 180) * r); sun.setAttribute('cy', -Math.cos(a * Math.PI / 180) * r); sun.setAttribute('opacity', a === 0 ? 0 : 1); turn(a); info.innerHTML = t; SFX('pop'); i++; setTimeout(go, 2600); };
      go();
    });
  } },
  localita: { t: 'La cartina delle 33 località', run(box) {
    box.innerHTML = `<p>Le fasce colorate mostrano le tre regioni, disegnate in modo semplice come sulla scheda: <span class="lg" style="--k:#f6dd7a">Giura</span> <span class="lg" style="--k:#cfe9a8">Altipiano</span> <span class="lg" style="--k:#d9b8e8">Alpi</span>. Tocca un numero per scoprire la località.</p>
    ${mapBox(mapSVG({ regions: true, dots: LOC.map(l => ({ i: l.i, xy: l.xy, t: l.i, r: 13, ty: 5 })), label: 'Cartina con le 33 località e le tre regioni' }), '<button type="button" class="btn pri" id="lgame">🎯 Gioca</button>')}
    <div class="ginfo" aria-live="polite"><b>Tocca un numero sulla cartina</b></div>`;
    zoomable(box);
    const info = box.querySelector('.ginfo'), svg = box.querySelector('svg');
    let game = null;
    const desc = l => `<b>${l.i}. ${l.n}</b><br>Regione: ${l.r === '?' ? 'caso speciale' : REG[l.r]} · ${l.w === 1 ? 'vicino a un fiume o a un lago' : l.w === 2 ? 'lontano da fiumi e laghi' : 'acqua: da controllare'}${l.nota ? `<br><span class="dubs">⚠ ${l.nota}</span>` : ''}`;
    const sel = i => svg.querySelectorAll('.dot').forEach(d => d.classList.toggle('on', +d.dataset.i === i));
    const next = () => {
      if (game.n >= 8) { info.innerHTML = `<b>Hai fatto ${game.ok} su ${game.n * 2} risposte giuste!</b>`; if (game.ok === 16) SFX('ding'); game = null; sel(0); return; }
      const pool = LOC.filter(l => l.r !== '?' && l.w !== '?' && !game.used.includes(l.i)); const l = pool[Math.floor(Math.random() * pool.length)]; game.used.push(l.i); game.l = l; game.step = 0; sel(l.i);
      info.innerHTML = `Località ${game.n + 1} di 8: <b>${l.n}</b> (n. ${l.i}). In che regione si trova?<div class="row">${Object.entries(REG).map(([k, v]) => `<button type="button" class="btn ga" data-a="${k}">${k} · ${v}</button>`).join('')}</div>`;
    };
    info.addEventListener('click', e => {
      const b = e.target.closest('.ga'); if (!b || !game) return; const l = game.l, a = b.dataset.a;
      if (game.step === 0) { const ok = a === l.r; if (ok) game.ok++; SFX(ok ? 'ok' : 'no'); game.step = 1;
        info.innerHTML = `${ok ? '✅ Giusto' : `❌ No, è ${REG[l.r]}`}. <b>${l.n}</b> è vicino a un fiume o a un lago?<div class="row"><button type="button" class="btn ga" data-a="1">1 · Vicino</button><button type="button" class="btn ga" data-a="2">2 · Lontano</button></div>`;
      } else { const ok = +a === l.w; if (ok) game.ok++; SFX(ok ? 'ok' : 'no'); game.n++; info.innerHTML = `${ok ? '✅ Giusto!' : `❌ No: ${l.w === 1 ? 'è vicino all’acqua' : 'è lontano dall’acqua'}.`}`; setTimeout(next, 1100); }
    });
    svg.addEventListener('click', e => { if (game) return; const d = e.target.closest('.dot'); if (!d) return; const l = LOC[+d.dataset.i - 1]; sel(l.i); info.innerHTML = desc(l); SFX('tick'); });
    box.querySelector('#lgame').addEventListener('click', () => { game = { n: 0, ok: 0, used: [] }; next(); });
  } },
  cantoni: { t: 'La cartina dei cantoni', run(box) { cantonMap(box); } },
  poteri: { t: 'Lo schema dei tre poteri: mettiti alla prova', run(box) {
    const L = [['Confederazione', ['Assemblea federale: Consiglio nazionale (200) + Consiglio degli Stati (46)', 'Consiglio federale (7 membri)', 'Tribunale federale (Losanna)']], ['Cantone (Ticino)', ['Gran Consiglio (90 membri)', 'Consiglio di Stato (5 membri)', 'Tribunale cantonale']], ['Comune', ['Consiglio comunale o Assemblea comunale', 'Municipio', 'Tribunale distrettuale']]];
    box.innerHTML = `<p>Prova a dire a voce chi ha ogni potere, poi tocca la casella per controllare.</p>
    <div class="pg"><div></div><div class="ph">Legislativo<small>fa le leggi</small></div><div class="ph">Esecutivo<small>governa</small></div><div class="ph">Giudiziario<small>giudica</small></div>
    ${L.map(([lv, cs]) => `<div class="pl">${lv}</div>${cs.map(c => `<button type="button" class="pc"><span class="q">?</span><span class="a">${c}</span></button>`).join('')}`).join('')}</div>
    <p class="row"><button type="button" class="btn" id="pall">Scopri tutto</button><button type="button" class="btn" id="pnone">Copri tutto</button></p>`;
    box.querySelector('.pg').addEventListener('click', e => { const b = e.target.closest('.pc'); if (b) { b.classList.toggle('open'); SFX('pop'); } });
    box.querySelector('#pall').addEventListener('click', () => box.querySelectorAll('.pc').forEach(b => b.classList.add('open')));
    box.querySelector('#pnone').addEventListener('click', () => box.querySelectorAll('.pc').forEach(b => b.classList.remove('open')));
  } }
};
function cantonMap(box) {
  let mode = 'norm';
  const col = { norm: id => `hsl(${(id * 47) % 360} 55% 78%)`, per: id => PER.find(p => p[0] === CTi(id).y)[1], km: id => `hsl(5 70% ${92 - Math.sqrt(CTi(id).km / 7100) * 55}%)` };
  box.innerHTML = `<p>Tocca un cantone per vedere nome, capitale e sigla. Con i pulsanti puoi colorarli in modi diversi.</p>
  <div class="vt" role="group" aria-label="Colori della cartina">${[['norm', 'Cantoni'], ['per', 'Anno di entrata'], ['km', 'Superficie']].map(([k, t]) => `<button type="button" class="st" data-m="${k}" aria-pressed="${k === mode}">${t}</button>`).join('')}</div>
  <div class="gm"></div><div class="glg"></div><div class="ginfo" aria-live="polite"><b>Tocca un cantone</b></div>`;
  const gm = box.querySelector('.gm'), info = box.querySelector('.ginfo'), lg = box.querySelector('.glg');
  const capDots = () => CT.map(c => { const base = c.cap.split(' (')[0], lc = LOC.find(l => l.n === base), cc = CAPS[base]; return { i: c.id, xy: lc ? lc.xy : P(cc[0], cc[1]), r: 6, cls: 'cap' }; });
  let selId = 0;
  const draw = () => {
    gm.innerHTML = mapBox(mapSVG({ fill: col[mode], dots: capDots(), label: 'Cartina dei 26 cantoni svizzeri' }));
    zoomable(gm);
    lg.innerHTML = mode === 'per' ? PER.map(p => `<span class="lg" style="--k:${p[1]}">${p[0]}</span>`).join(' ') : mode === 'km' ? '<span class="lg" style="--k:hsl(5 70% 88%)">piccolo</span> <span class="lg" style="--k:hsl(5 70% 40%)">grande</span>' : '';
    gm.querySelector('svg').addEventListener('click', e => { const p = e.target.closest('.cn'); if (!p) return; selId = +p.dataset.id; mark(); SFX('tick'); });
    mark();
  };
  const mark = () => { gm.querySelectorAll('.cn').forEach(p => p.classList.toggle('on', +p.dataset.id === selId)); if (!selId) return; const c = CTi(selId); info.innerHTML = `<b>${c.n}</b> · sigla <b>${c.s}</b><br>Capitale: <b>${c.cap}</b><br>Superficie: ${c.km} km² · nella Confederazione dal periodo <b>${c.y}</b>`; };
  box.querySelector('.vt').addEventListener('click', e => { const b = e.target.closest('.st'); if (!b) return; mode = b.dataset.m; box.querySelectorAll('.vt .st').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  draw();
}

/* la cartina (scheda in alto) */
function cartina() {
  app.innerHTML = `<h1>La cartina della Svizzera</h1><p class="lead">I 26 cantoni con le capitali e le 33 località della scheda. Usa 🔍 per ingrandire e scorrere la cartina.</p>
  <h2>I cantoni</h2><div id="w1"></div><h2>Le località e le regioni naturali</h2><div id="w2"></div>`;
  WID.cantoni.run($('#w1')); WID.localita.run($('#w2'));
}

/* giochi con la cartina */
function mapRounds(st, title, help, render) {
  const pool = shuffle(CT).slice(0, 10); let i = 0, ok = 0;
  st.innerHTML = `<h2>${title}</h2><p>${help}</p><div class="score" id="sc" aria-live="polite"></div><div class="gq"></div>${mapBox(mapSVG({ label: 'Cartina dei cantoni' }))}<p class="row" style="margin-top:10px"><button type="button" class="btn pri" id="again">Ricomincia</button></p>`;
  zoomable(st); st.querySelector('#again').addEventListener('click', () => mapRounds(st, title, help, render));
  const svg = st.querySelector('svg'), q = st.querySelector('.gq'), sc = st.querySelector('#sc');
  const step = () => {
    svg.querySelectorAll('.cn').forEach(p => p.classList.remove('on', 'good', 'bad'));
    if (i >= pool.length) { sc.textContent = `Finito! Hai fatto ${ok} su ${pool.length}. ${ok === pool.length ? 'Perfetto!' : 'Gioca ancora per migliorare.'}`; q.innerHTML = ''; if (ok === pool.length) SFX('ding'); return; }
    sc.textContent = `Domanda ${i + 1} di ${pool.length} · giuste: ${ok}`;
    render({ c: pool[i], svg, q, done: good => { if (good) { ok++; SFX('ok'); } else SFX('no'); i++; setTimeout(step, 1300); } });
  };
  step();
}
function choices(q, c, txt, key, done, svg) {
  const opts = shuffle([c, ...shuffle(CT.filter(x => x !== c)).slice(0, 3)]);
  q.innerHTML = `<div class="qq">${txt}</div><div class="row">${opts.map(o => `<button type="button" class="btn opt2" data-id="${o.id}">${o[key]}</button>`).join('')}</div>`;
  q.onclick = e => { const b = e.target.closest('.opt2'); if (!b || q.dataset.lock === '1') return; q.dataset.lock = '1'; const good = +b.dataset.id === c.id; q.querySelectorAll('.opt2').forEach(x => { if (+x.dataset.id === c.id) x.classList.add('okb'); }); if (!good) b.classList.add('nob'); setTimeout(() => { q.dataset.lock = '0'; }, 1300); done(good); };
}
function dove(st) {
  mapRounds(st, 'Dov’è il cantone?', 'Leggi il nome e tocca il cantone sulla cartina. Hai due tentativi.', ({ c, svg, q, done }) => {
    let tries = 0; q.innerHTML = `<div class="qq">Dov’è <b>${c.n}</b>?</div>`;
    svg.onclick = e => { const p = e.target.closest('.cn'); if (!p || svg.dataset.lock === '1') return; const id = +p.dataset.id;
      if (id === c.id) { p.classList.add('good'); svg.dataset.lock = '1'; setTimeout(() => svg.dataset.lock = '0', 1300); q.innerHTML = `<div class="qq">✅ Giusto: <b>${c.n}</b>, capitale ${c.cap}.</div>`; done(tries === 0); }
      else { tries++; p.classList.add('bad'); setTimeout(() => p.classList.remove('bad'), 600); SFX('no');
        if (tries >= 2) { svg.dataset.lock = '1'; setTimeout(() => svg.dataset.lock = '0', 1300); svg.querySelector(`.cn[data-id="${c.id}"]`).classList.add('good'); q.innerHTML = `<div class="qq">Eccolo: <b>${c.n}</b> è quello verde.</div>`; i_dummy(); done(false); }
        else q.innerHTML = `<div class="qq">No, quello è ${CTi(id).n}. Riprova: dov’è <b>${c.n}</b>?</div>`; } };
  });
}
const i_dummy = () => {};
function capitali(st) {
  mapRounds(st, 'Le capitali', 'Guarda il cantone colorato e scegli la sua capitale.', ({ c, svg, q, done }) => { svg.onclick = null; svg.querySelector(`.cn[data-id="${c.id}"]`).classList.add('on'); choices(q, c, `Qual è la capitale di <b>${c.n}</b>?`, 'cap', done); });
}
function sigle(st) {
  mapRounds(st, 'Le sigle', 'Guarda il cantone colorato e scegli la sua sigla.', ({ c, svg, q, done }) => { svg.onclick = null; svg.querySelector(`.cn[data-id="${c.id}"]`).classList.add('on'); choices(q, c, `Qual è la sigla di <b>${c.n}</b>?`, 's', done); });
}
function citta(st) { st.innerHTML = '<h2>Le città</h2><div id="wc"></div>'; WID.localita.run(st.querySelector('#wc')); st.querySelector('#lgame').click(); }
function bussolaG(st) { st.innerHTML = '<h2>La bussola</h2><div id="wb"></div>'; WID.bussola.run(st.querySelector('#wb')); st.querySelector('#cgame').click(); }
