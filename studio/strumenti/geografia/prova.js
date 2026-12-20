/* prova di verifica: la verifica dell'anno scorso e 4 varianti */
const LN = n => LOC.find(l => l.n === n);
const CN = n => CT.find(c => c.n === n);
const norm = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const PRIM = ['Uri', 'Svitto', 'Obvaldo', 'Nidvaldo'];
const PRIM_OPEN = ['Perché si chiama «Svizzera primitiva»?', 'È la prima Svizzera, quella delle origini: nel 1291 i 3 cantoni Uri, Svitto e Untervaldo (oggi Obvaldo e Nidvaldo) si allearono, e da lì è nata la Confederazione.', ['le origini, la prima alleanza', '1291', 'Uri, Svitto, Untervaldo']];
const PROVE = [
{ t: 'La verifica dell’anno scorso', d: 'Le domande della verifica di geografia dell’anno scorso (Verifica 2), con le risposte giuste. Ci sono anche le lingue, che quest’anno non sono nella lista degli argomenti.', ex: [
  { k: 'place', q: 'Inserisci nella carta le seguenti località: tocca il nome, poi il punto giusto sulla cartina.', items: ['Ginevra', 'Lugano', 'Losanna', 'Zurigo', 'Friborgo', 'Basilea'] },
  { k: 'name', q: 'Quali città corrispondono ai numeri seguenti?', items: ['Sion', 'Bienne', 'Lucerna', 'Zugo', 'Neuchâtel', 'San Gallo'] },
  { k: 'region', q: 'Quale fascia è occupata dall’Altipiano? E le altre?' },
  { k: 'open', q: 'Quali sono gli elementi che favoriscono l’insediamento di una città? Come mai?', a: 'Le regioni pianeggianti (l’Altipiano) e la vicinanza di laghi e fiumi. La pianura è più facile da sfruttare per agricoltura e industria, ha un clima più mite e spazio per le vie di comunicazione. Laghi e fiumi servivano per pesca, trasporto delle merci ed energia; oggi attirano i turisti.', key: ['pianura (Altipiano)', 'laghi e fiumi', 'perché: agricoltura e industria, clima mite', 'perché: pesca, trasporti, turismo'], p: 5 },
  { k: 'fill', items: [['Quale importante città svizzera si trova sulla Limmat?', ['zurigo', 'zurich']], ['Indica una capitale bagnata dal Reno.', ['basilea', 'basel', 'sciaffusa', 'schaffhausen', 'coira', 'chur']], ['Indica un’altra capitale bagnata dal Reno.', ['basilea', 'basel', 'sciaffusa', 'schaffhausen', 'coira', 'chur']]], note: 'Capitali sul Reno: Basilea, Sciaffusa (e Coira, vicino al Reno).' },
  { k: 'mc', items: [['Lingua più parlata in Svizzera (circa 62%)', ['Tedesco', 'Francese', 'Italiano'], 0], ['Il francese è parlato da circa…', ['22,8%', '8%', '62,3%'], 0], ['L’italiano è parlato da circa…', ['0,5%', '8%', '22,8%'], 1], ['Il romancio è parlato da circa…', ['0,5%', '5%', '8%'], 0], ['L’unico cantone con solo l’italiano come lingua ufficiale è…', ['Grigioni', 'Ticino', 'Vallese'], 1], ['In quale cantone si parlano tre lingue?', ['Grigioni', 'Berna', 'Friborgo'], 0], ['L’unica città ufficialmente bilingue è…', ['Bienne/Biel', 'Lugano', 'Ginevra'], 0]] },
  { k: 'semi' },
  { k: 'cant', q: 'Posiziona i cantoni sulla cartina e indica la capitale.', items: ['Vaud', 'Giura', 'Zurigo', 'Ginevra', 'Glarona', 'Zugo', 'Appenzello Esterno', 'Basilea Città'] },
  { k: 'tap', q: 'Tocca i cantoni in cui si parla più di una lingua ufficiale.', ids: ['Berna', 'Friborgo', 'Vallese', 'Grigioni'] },
  { k: 'tap', q: 'Colora la Svizzera primitiva: tocca i suoi cantoni (di oggi).', ids: PRIM, fill: [['In che anno?', ['1291']]], open: PRIM_OPEN }
] },
{ t: 'Variante 1', d: 'Città, regioni, fattori, punti cardinali, cantoni e Svizzera primitiva.', ex: [
  { k: 'place', q: 'Inserisci nella carta le seguenti località.', items: ['Berna', 'Lucerna', 'Bellinzona', 'Sion', 'San Gallo', 'Neuchâtel'] },
  { k: 'name', q: 'Quali città corrispondono ai numeri seguenti?', items: ['Coira', 'Thun', 'Olten', 'Yverdon-les-Bains', 'Locarno', 'Aarau'] },
  { k: 'region', q: 'Indica per ogni fascia la regione naturale.' },
  { k: 'open', q: 'Perché la maggior parte delle città svizzere si trova sull’Altipiano, vicino all’acqua?', a: 'Perché la pianura è più facile da sfruttare per agricoltura e industria, ha un clima più mite e spazio per case e vie di comunicazione. Laghi e fiumi erano fondamentali per pesca, trasporti ed energia, e oggi per il turismo.', key: ['pianura facile da sfruttare', 'clima mite', 'acqua: pesca e trasporti', 'oggi turismo'], p: 4 },
  { k: 'syn', items: ['Levante', 'Meridione', 'Ponente', 'Settentrione', 'Mezzogiorno', 'Occidente'] },
  { k: 'cant', q: 'Posiziona i cantoni e indica la capitale.', items: ['Ticino', 'Grigioni', 'Vallese', 'Berna', 'Argovia', 'Appenzello Interno'] },
  { k: 'tap', q: 'Colora la Svizzera primitiva: tocca i suoi cantoni (di oggi).', ids: PRIM, fill: [['In che anno?', ['1291']]], open: PRIM_OPEN },
  { k: 'mc', items: [['La Svizzera moderna nasce nel…', ['1291', '1848', '1979'], 1], ['CH vuol dire…', ['Confoederatio Helvetica', 'Cantoni Helvetici', 'Confederazione Hispanica'], 0], ['Il Consiglio federale ha…', ['5 membri', '7 membri', '46 membri'], 1], ['Il potere esecutivo…', ['Fa le leggi', 'Governa', 'Giudica'], 1]] },
  { k: 'open', q: 'Che cosa significa che la Svizzera è uno Stato federale?', a: 'Che il potere è diviso tra un’autorità centrale (la Confederazione, a Berna), i Cantoni (es. Bellinzona) e i Comuni (es. Mendrisio).', key: ['Confederazione (Berna)', 'Cantoni', 'Comuni'], p: 3 }
] },
{ t: 'Variante 2', d: 'Altre città e cantoni, la cronologia e i tre poteri.', ex: [
  { k: 'place', q: 'Inserisci nella carta le seguenti località.', items: ['Coira', 'Locarno', 'Delémont', 'Lucerna', 'Ginevra', 'Sciaffusa'] },
  { k: 'name', q: 'Quali città corrispondono ai numeri seguenti?', items: ['Losanna', 'Zurigo', 'Interlaken', 'Altdorf', 'La Chaux-de-Fonds', 'Kreuzlingen'] },
  { k: 'mc', items: [['La Chaux-de-Fonds si trova…', ['Nel Giura, lontano dall’acqua', 'Sulle Alpi', 'Sull’Altipiano, su un lago'], 0], ['Interlaken si trova…', ['Nel Giura', 'Sulle Alpi, tra due laghi', 'Sull’Altipiano, lontano dall’acqua'], 1], ['Che cosa sono i fattori di insediamento?', ['Le qualità naturali che favoriscono l’insediamento', 'Le leggi dei cantoni', 'Le imposte comunali'], 0]] },
  { k: 'syn', items: ['Oriente', 'Mezzanotte', 'Occidente', 'Mezzogiorno', 'Levante', 'Settentrione'] },
  { k: 'cant', q: 'Posiziona i cantoni e indica la capitale.', items: ['Uri', 'Turgovia', 'Neuchâtel', 'Friborgo', 'Basilea Campagna', 'Obvaldo'] },
  { k: 'tap', q: 'Tocca i 6 cantoni entrati nella Confederazione nel 1803.', ids: ['San Gallo', 'Argovia', 'Turgovia', 'Ticino', 'Vaud', 'Grigioni'] },
  { k: 'fill', items: [['In che anno è entrato il Giura?', ['1979']], ['In che anno sono entrati Vallese, Neuchâtel e Ginevra?', ['1815']], ['Quanti sono oggi i cantoni?', ['26', 'ventisei']]] },
  { k: 'open', q: 'Quali sono i tre poteri? Chi li ha nella Confederazione?', a: 'Legislativo (fa le leggi): Assemblea federale = Consiglio nazionale (200) + Consiglio degli Stati (46). Esecutivo (governa): Consiglio federale (7). Giudiziario (giudica): Tribunale federale di Losanna.', key: ['legislativo: Assemblea federale', 'esecutivo: Consiglio federale (7)', 'giudiziario: Tribunale federale, Losanna'], p: 6 }
] },
{ t: 'Variante 3', d: 'Città, cantoni grandi e piccoli, semicantoni e la nascita della Svizzera.', ex: [
  { k: 'place', q: 'Inserisci nella carta le seguenti località.', items: ['Zugo', 'Bienne', 'Losanna', 'Lugano', 'Coira', 'Winterthur'] },
  { k: 'name', q: 'Quali città corrispondono ai numeri seguenti?', items: ['Berna', 'Basilea', 'Sierre', 'Morges', 'Bellinzona', 'Baden'] },
  { k: 'region', q: 'Indica per ogni fascia la regione naturale.' },
  { k: 'cant', q: 'Posiziona i cantoni e indica la capitale.', items: ['Svitto', 'Nidvaldo', 'Soletta', 'Lucerna', 'Sciaffusa', 'San Gallo'] },
  { k: 'semi' },
  { k: 'mc', items: [['Il cantone più grande è…', ['Berna', 'Grigioni', 'Vallese'], 1], ['Il cantone più piccolo è…', ['Zugo', 'Basilea Città', 'Ginevra'], 1], ['Una grande superficie vuol dire sempre tanti abitanti?', ['Sì', 'No'], 1]] },
  { k: 'open', q: 'Che cosa è cambiato con la Costituzione del 1848?', a: 'Prima la Svizzera era una libera alleanza di cantoni autonomi, che potevano staccarsi. Con la Costituzione del 1848 diventa uno Stato federale con un’autorità centrale: gli affari esteri sono suoi e i cantoni non possono più staccarsi.', key: ['prima: libera alleanza', 'Stato federale', 'autorità centrale', 'i cantoni non possono staccarsi'], p: 4 },
  { k: 'open', q: 'Da dove vengono la sigla CH e il nome Svizzera?', a: 'CH = Confoederatio Helvetica: Helvetica viene dagli Elvezi, un popolo celtico. Il nome Svizzera viene da Svitto, uno dei 3 cantoni fondatori.', key: ['Confoederatio Helvetica', 'Elvezi', 'Svitto'], p: 3 }
] },
{ t: 'Variante 4', d: 'Ripasso generale di tutti e quattro gli argomenti.', ex: [
  { k: 'place', q: 'Inserisci nella carta le seguenti località.', items: ['Basilea', 'Thun', 'Sion', 'Friborgo', 'Bellinzona', 'Zurigo'] },
  { k: 'name', q: 'Quali città corrispondono ai numeri seguenti?', items: ['Ginevra', 'Lugano', 'San Gallo', 'Neuchâtel', 'Coira', 'Delémont'] },
  { k: 'syn', items: ['Ponente', 'Settentrione', 'Oriente', 'Meridione', 'Mezzanotte', 'Levante'] },
  { k: 'open', q: 'Che cosa sono i fattori di insediamento? Quali hai studiato?', a: 'Sono le qualità naturali del territorio che hanno favorito l’insediamento delle persone. Abbiamo visto le regioni pianeggianti (Altipiano) e la vicinanza di laghi e fiumi.', key: ['qualità naturali del territorio', 'pianura', 'laghi e fiumi'], p: 3 },
  { k: 'cant', q: 'Posiziona i cantoni e indica la capitale.', items: ['Ticino', 'Vaud', 'Giura', 'Glarona', 'Appenzello Esterno', 'Basilea Città'] },
  { k: 'tap', q: 'Colora la Svizzera primitiva: tocca i suoi cantoni (di oggi).', ids: PRIM, fill: [['In che anno?', ['1291']]], open: PRIM_OPEN },
  { k: 'mc', items: [['Le relazioni con l’estero sono compito…', ['Della Confederazione', 'Dei Cantoni', 'Dei Comuni'], 0], ['Le scuole e la polizia sono compito…', ['Della Confederazione', 'Dei Cantoni', 'Del Tribunale federale'], 1], ['I pompieri sono compito…', ['Dei Comuni', 'Della Confederazione', 'Del Consiglio degli Stati'], 0], ['Il Gran Consiglio ticinese ha…', ['90 membri', '5 membri', '200 membri'], 0]] },
  { k: 'open', q: 'Che cosa permette alla Svizzera di esistere come Stato unitario, con quattro culture linguistiche?', a: 'Il federalismo: il potere è ripartito tra Confederazione, Cantoni e Comuni, che hanno molta libertà nei loro compiti.', key: ['federalismo', 'potere ripartito', 'Confederazione, Cantoni, Comuni'], p: 3 }
] }
];
const SEMI = [['Appenzello', ['Appenzello Esterno', 'Appenzello Interno']], ['Basilea', ['Basilea Città', 'Basilea Campagna']], ['Untervaldo', ['Obvaldo', 'Nidvaldo']]];
const SYN = { Settentrione: 'Nord', Mezzanotte: 'Nord', Meridione: 'Sud', Mezzogiorno: 'Sud', Oriente: 'Est', Levante: 'Est', Occidente: 'Ovest', Ponente: 'Ovest' };
const svgPt = (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
const selOpts = (list, ph = 'scegli…') => `<option value="">${ph}</option>` + list.map(x => `<option>${x}</option>`).join('');

function prova() {
  S.prova = S.prova || {};
  app.innerHTML = `<h1>Prova di verifica</h1><p class="lead">Verifiche come quelle della maestra, con cartine da completare e domande aperte. Fai un esercizio alla volta e premi <b>Controlla</b>: alla fine vedi i punti.</p>
  <p class="dub"><b>⚠ Nota</b> Le varianti 1–4 le abbiamo preparate noi sul modello della verifica dell’anno scorso, con gli argomenti di quest’anno. Le domande aperte le correggi tu: leggi la risposta giusta e segna quanti punti meriti, onestamente.</p>
  <div class="home">${PROVE.map((v, k) => `<button type="button" class="ccard pv" data-k="${k}" style="--c:${k ? '#2a5fd0' : '#d93a2f'};text-align:left;cursor:pointer;font:inherit"><span class="n">${k ? 'Variante ' + k : 'Anno scorso'}</span><h3>${v.t}</h3><p>${v.d}</p>${S.prova[k] ? `<small>Ultimo risultato: ${S.prova[k]}</small>` : ''}</button>`).join('')}</div><div id="pbox"></div>`;
  app.querySelector('.home').addEventListener('click', e => { const b = e.target.closest('.pv'); if (b) runProva(+b.dataset.k); });
}
function runProva(k) {
  const V = PROVE[k], box = $('#pbox'); let i = 0, tot = 0, max = 0;
  const next = () => {
    if (i >= V.ex.length) {
      const voto = Math.round((tot / max * 5 + 1) * 10) / 10;
      S.prova[k] = `${tot} su ${max} punti`; save();
      box.innerHTML = `<div class="qcard"><div class="qq">${V.t}: ${tot} punti su ${max}</div><p>Voto indicativo: <b>${String(voto).replace('.', ',')}</b> (scala da 1 a 6). ${voto >= 5.5 ? 'Bravissimo!' : voto >= 4 ? 'Sufficiente: ripassa gli esercizi dove hai perso punti.' : 'Ripassa i capitoli e la cartina, poi riprova.'}</p><p class="row"><button type="button" class="btn pri" id="pr">Rifai questa prova</button><button type="button" class="btn" id="pl">Scegli un’altra prova</button></p></div>`;
      box.querySelector('#pr').addEventListener('click', () => runProva(k)); box.querySelector('#pl').addEventListener('click', () => { prova(); window.scrollTo(0, 0); });
      if (voto >= 5.5) SFX('ding'); box.scrollIntoView({ behavior: 'smooth' }); return;
    }
    const ex = V.ex[i];
    box.innerHTML = `<div class="pex"><div class="qn">${V.t} · esercizio ${i + 1} di ${V.ex.length} · punti finora: ${tot}/${max}</div><div class="pbody"></div><div class="fb" aria-live="polite"></div><p class="row"><button type="button" class="btn pri" id="pc">Controlla</button><button type="button" class="btn" id="pn" hidden>Avanti →</button></p></div>`;
    const body = box.querySelector('.pbody'), fb = box.querySelector('.fb'), pc = box.querySelector('#pc'), pn = box.querySelector('#pn');
    const check = EX[ex.k](body, ex, i + 1);
    pc.addEventListener('click', () => { const r = check(fb); if (!r) return; tot += r[0]; max += r[1]; fb.innerHTML = `<b>${r[0]} punti su ${r[1]}.</b> ` + (r[2] || ''); SFX(r[0] === r[1] ? 'ok' : r[0] ? 'pop' : 'no'); pc.hidden = true; pn.hidden = false; pn.focus(); });
    pn.addEventListener('click', () => { i++; next(); box.scrollIntoView({ behavior: 'smooth' }); });
    box.scrollIntoView({ behavior: 'smooth' });
  };
  next();
}
const EX = {
  place(body, ex, n) {
    const put = {}; let cur = ex.items[0];
    body.innerHTML = `<h3>${n}. ${ex.q}</h3><div class="ohn">${ex.items.map(c => `<button type="button" class="tile${c === cur ? ' sel' : ''}" data-c="${c}">${c}</button>`).join('')}</div>${mapBox(mapSVG({ label: 'Cartina muta della Svizzera' }))}`;
    zoomable(body);
    const svg = body.querySelector('svg'), fx = svg.querySelector('.fx');
    body.querySelector('.ohn').addEventListener('click', e => { const t = e.target.closest('.tile'); if (!t) return; cur = t.dataset.c; body.querySelectorAll('.ohn .tile').forEach(x => x.classList.toggle('sel', x === t)); });
    const draw = () => { fx.innerHTML = Object.entries(put).map(([c, [x, y]]) => `<g class="pin"><circle cx="${x}" cy="${y}" r="9"/><text x="${x + 12}" y="${y - 10}">${c}</text></g>`).join(''); };
    svg.addEventListener('click', e => { if (!cur) return; const p = svgPt(svg, e); put[cur] = [Math.round(p.x), Math.round(p.y)]; draw(); SFX('tick'); body.querySelector(`.tile[data-c="${cur}"]`).classList.add('ok'); const nx = ex.items.find(c => !put[c]); if (nx) { cur = nx; body.querySelectorAll('.ohn .tile').forEach(x => x.classList.toggle('sel', x.dataset.c === nx)); } });
    return () => { let ok = 0; fx.innerHTML += ex.items.map(c => { const l = LN(c), q = put[c], good = q && Math.hypot(q[0] - l.xy[0], q[1] - l.xy[1]) < 45; if (good) ok++; return `<g class="truth${good ? ' g' : ''}"><circle cx="${l.xy[0]}" cy="${l.xy[1]}" r="8"/>${good ? '' : `<text x="${l.xy[0] + 10}" y="${l.xy[1] + 22}">${c}</text>`}</g>`; }).join(''); return [ok, ex.items.length, 'I punti verdi/neri sono le posizioni giuste.']; };
  },
  name(body, ex, n) {
    const names = LOC.map(l => l.n).sort((a, b) => a.localeCompare(b));
    body.innerHTML = `<h3>${n}. ${ex.q}</h3>${mapBox(mapSVG({ dots: ex.items.map((c, k) => ({ i: k + 1, xy: LN(c).xy, t: k + 1, r: 22, ty: 9 })), label: 'Cartina con le città numerate' }))}<div class="pf">${ex.items.map((c, k) => `<label>${k + 1}) <select data-k="${k}">${selOpts(names)}</select></label>`).join('')}</div>`;
    zoomable(body);
    return () => { let ok = 0; body.querySelectorAll('select').forEach(s => { const g = s.value === ex.items[+s.dataset.k]; if (g) ok++; s.classList.add(g ? 'okb' : 'nob'); if (!g) s.insertAdjacentHTML('afterend', ` <b class="sol">${ex.items[+s.dataset.k]}</b>`); }); return [ok, ex.items.length]; };
  },
  region(body, ex, n) {
    body.innerHTML = `<h3>${n}. ${ex.q}</h3><div class="gwrap"><div class="gsc"><svg class="gsvg" viewBox="-12 -12 1024 670"><defs><clipPath id="rcp"><path d="${MAP.country}"/></clipPath><pattern id="hh" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="#fff"/><path d="M0 0V14" stroke="#9aa3b5" stroke-width="5"/></pattern></defs><g clip-path="url(#rcp)"><path d="${MAP.country}" fill="#eef1f7"/><path d="${polyJ()}" fill="url(#hh)"/><path d="${polyA()}" fill="#d6dbe6"/></g><path d="${MAP.country}" fill="none" stroke="#14213d" stroke-width="4"/>${MAP.lakes.map(d => `<path d="${d}" fill="#5aa9e6"/>`).join('')}${[[1, P(47.25, 7.0)], [2, P(47.1, 8.0)], [3, P(46.5, 9.3)]].map(([k, [x, y]]) => `<g class="dot"><circle cx="${x}" cy="${y}" r="22"/><text x="${x}" y="${y + 8}" style="font-size:24px">${k}</text></g>`).join('')}</svg></div></div>
    <div class="pf">${[1, 2, 3].map(k => `<label>Fascia ${k}: <select data-k="${k}">${selOpts(['Giura', 'Altipiano', 'Alpi'])}</select></label>`).join('')}</div>`;
    const sol = { 1: 'Giura', 2: 'Altipiano', 3: 'Alpi' };
    return () => { let ok = 0; body.querySelectorAll('select').forEach(s => { const g = s.value === sol[s.dataset.k]; if (g) ok++; s.classList.add(g ? 'okb' : 'nob'); if (!g) s.insertAdjacentHTML('afterend', ` <b class="sol">${sol[s.dataset.k]}</b>`); }); return [ok, 3, 'L’Altipiano è la fascia in mezzo, tra il Giura e le Alpi.']; };
  },
  open(body, ex, n) { return openQ(body, `${n}. ${ex.q}`, ex.a, ex.key, ex.p); },
  fill(body, ex, n) {
    body.innerHTML = `<h3>${n}. Rispondi.</h3><div class="pf">${ex.items.map(([q], k) => `<label>${q} <input type="text" data-k="${k}" autocomplete="off"></label>`).join('')}</div>`;
    return () => { let ok = 0; const used = new Set(); body.querySelectorAll('input').forEach(inp => { const [, acc] = ex.items[+inp.dataset.k], v = norm(inp.value); const g = v && acc.includes(v) && !used.has(v); if (g) { ok++; used.add(v); } inp.classList.add(g ? 'okb' : 'nob'); if (!g) inp.insertAdjacentHTML('afterend', ` <b class="sol">${acc[0][0].toUpperCase() + acc[0].slice(1)}</b>`); }); return [ok, ex.items.length, ex.note || '']; };
  },
  mc(body, ex, n) {
    body.innerHTML = `<h3>${n}. Scegli la risposta giusta.</h3><div class="pf">${ex.items.map(([q, o], k) => `<label>${q} <select data-k="${k}">${selOpts(o)}</select></label>`).join('')}</div>`;
    return () => { let ok = 0; body.querySelectorAll('select').forEach(s => { const [, o, r] = ex.items[+s.dataset.k], g = s.value === o[r]; if (g) ok++; s.classList.add(g ? 'okb' : 'nob'); if (!g) s.insertAdjacentHTML('afterend', ` <b class="sol">${o[r]}</b>`); }); return [ok, ex.items.length]; };
  },
  syn(body, ex, n) {
    body.innerHTML = `<h3>${n}. Scrivi il punto cardinale che corrisponde a ogni sinonimo.</h3><div class="pf">${ex.items.map((w, k) => `<label><b>${w}</b> = <select data-k="${k}">${selOpts(['Nord', 'Sud', 'Est', 'Ovest'])}</select></label>`).join('')}</div>`;
    return () => { let ok = 0; body.querySelectorAll('select').forEach(s => { const r = SYN[ex.items[+s.dataset.k]], g = s.value === r; if (g) ok++; s.classList.add(g ? 'okb' : 'nob'); if (!g) s.insertAdjacentHTML('afterend', ` <b class="sol">${r}</b>`); }); return [ok, ex.items.length]; };
  },
  cant(body, ex, n) {
    const caps = CT.map(c => c.cap).sort((a, b) => a.localeCompare(b)); const put = {}; let cur = ex.items[0];
    body.innerHTML = `<h3>${n}. ${ex.q}</h3><p class="tip">Tocca il nome, poi il cantone sulla cartina. Poi scegli la capitale.</p><div class="ohn">${ex.items.map((c, k) => `<button type="button" class="tile${c === cur ? ' sel' : ''}" data-c="${c}">${k + 1}) ${c}</button>`).join('')}</div>${mapBox(mapSVG({ label: 'Cartina muta dei cantoni' }))}
    <div class="pf">${ex.items.map((c, k) => `<label>${k + 1}) ${c} – capitale: <select data-k="${k}">${selOpts(caps)}</select></label>`).join('')}</div>`;
    zoomable(body);
    const svg = body.querySelector('svg'), fx = svg.querySelector('.fx');
    body.querySelector('.ohn').addEventListener('click', e => { const t = e.target.closest('.tile'); if (!t) return; cur = t.dataset.c; body.querySelectorAll('.ohn .tile').forEach(x => x.classList.toggle('sel', x === t)); });
    const draw = () => { fx.innerHTML = Object.entries(put).map(([c, [x, y]]) => `<g class="pin"><circle cx="${x}" cy="${y}" r="13"/><text x="${x}" y="${y + 5}" text-anchor="middle" style="fill:#fff">${ex.items.indexOf(c) + 1}</text></g>`).join(''); };
    svg.addEventListener('click', e => { const p = e.target.closest('.cn'); if (!p || !cur) return; const q = svgPt(svg, e); put[cur] = [Math.round(q.x), Math.round(q.y), +p.dataset.id]; draw(); SFX('tick'); body.querySelector(`.tile[data-c="${cur}"]`).classList.add('ok'); const nx = ex.items.find(c => !put[c]); if (nx) { cur = nx; body.querySelectorAll('.ohn .tile').forEach(x => x.classList.toggle('sel', x.dataset.c === nx)); } });
    return () => { let pos = 0, cap = 0; ex.items.forEach(c => { const ct = CN(c), g = put[c] && put[c][2] === ct.id; if (g) pos++; svg.querySelector(`.cn[data-id="${ct.id}"]`).classList.add(g ? 'good' : 'bad'); });
      body.querySelectorAll('select').forEach(s => { const r = CN(ex.items[+s.dataset.k]).cap, g = s.value === r; if (g) cap++; s.classList.add(g ? 'okb' : 'nob'); if (!g) s.insertAdjacentHTML('afterend', ` <b class="sol">${r}</b>`); });
      return [pos + cap, ex.items.length * 2, `Posizioni giuste: ${pos} su ${ex.items.length} (in verde quelle giuste, in rosso quelle sbagliate o mancanti). Capitali giuste: ${cap} su ${ex.items.length}.`]; };
  },
  tap(body, ex, n) {
    const on = new Set();
    body.innerHTML = `<h3>${n}. ${ex.q}</h3>${mapBox(mapSVG({ label: 'Cartina muta dei cantoni' }))}${ex.fill ? `<div class="pf">${ex.fill.map(([q], k) => `<label>${q} <input type="text" data-k="${k}" autocomplete="off"></label>`).join('')}</div>` : ''}<div class="pop2"></div>`;
    zoomable(body);
    const svg = body.querySelector('svg');
    svg.addEventListener('click', e => { const p = e.target.closest('.cn'); if (!p) return; const id = +p.dataset.id; on.has(id) ? on.delete(id) : on.add(id); p.classList.toggle('on', on.has(id)); SFX('tick'); });
    const oc = ex.open ? openQ(body.querySelector('.pop2'), ex.open[0], ex.open[1], ex.open[2], 2, true) : null;
    let base = null;
    return fb => { if (!base) base = tapBase(); let [pts, mx, msg] = base;
      if (oc) { const r = oc(fb); if (!r) return null; pts += r[0]; mx += r[1]; }
      return [pts, mx, msg]; };
    function tapBase() { const want = new Set(ex.ids.map(x => CN(x).id)); let ok = 0; svg.querySelectorAll('.cn').forEach(p => { const id = +p.dataset.id; p.classList.remove('on'); if (want.has(id) && on.has(id)) { ok++; p.classList.add('good'); } else if (want.has(id)) p.classList.add('bad'); else if (on.has(id)) { ok--; p.classList.add('bad'); } }); ok = Math.max(0, ok);
      let pts = ok, mx = want.size, msg = `Cantoni giusti: ${ex.ids.join(', ')} (in rosso quelli sbagliati o mancanti). `;
      if (ex.fill) body.querySelectorAll('.pf input').forEach(inp => { const acc = ex.fill[+inp.dataset.k][1], g = acc.includes(norm(inp.value)); mx++; if (g) pts++; inp.classList.add(g ? 'okb' : 'nob'); if (!g) inp.insertAdjacentHTML('afterend', ` <b class="sol">${acc[0]}</b>`); });
      return [pts, mx, msg]; }
  },
  semi(body, ex, n) {
    const all = CT.map(c => c.n).sort((a, b) => a.localeCompare(b));
    body.innerHTML = `<h3>${n}. Tre dei cantoni svizzeri si suddividono in semicantoni. Quali?</h3><div class="pf">${[0, 1, 2].map(k => `<label>${k + 1}) cantone: <select data-r="${k}" class="sc0">${selOpts(['Appenzello', 'Basilea', 'Untervaldo', 'Vaud', 'Neuchâtel', 'Ticino'])}</select> → <select data-r="${k}" class="sc1">${selOpts(all)}</select> e <select data-r="${k}" class="sc2">${selOpts(all)}</select></label>`).join('')}</div>`;
    return () => { let ok = 0; const used = new Set(); body.querySelectorAll('.sc0').forEach(s => { const k = s.dataset.r, row = SEMI.find(x => x[0] === s.value); const a = body.querySelector(`.sc1[data-r="${k}"]`).value, b = body.querySelector(`.sc2[data-r="${k}"]`).value; const g = row && !used.has(row[0]) && [a, b].sort().join() === row[1].slice().sort().join(); if (row) used.add(row[0]); if (g) ok++; [s, body.querySelector(`.sc1[data-r="${k}"]`), body.querySelector(`.sc2[data-r="${k}"]`)].forEach(x => x.classList.add(g ? 'okb' : 'nob')); }); return [ok * 2, 6, 'Appenzello → Esterno e Interno; Basilea → Città e Campagna; Untervaldo → Obvaldo e Nidvaldo.']; };
  }
};
function openQ(box, q, a, key, p, inner) {
  box.insertAdjacentHTML('beforeend', `<h3>${q}</h3><textarea rows="4" class="pta" placeholder="Scrivi qui la tua risposta (oppure rispondi a voce)"></textarea><div class="osol" hidden><p><b>Risposta giusta:</b> ${a}</p><p><b>Punti da dire:</b> ${key.join(' · ')}</p><p>Quanti punti meriti?</p><div class="row oscore">${Array.from({ length: p + 1 }, (_, k) => `<button type="button" class="btn" data-p="${k}">${k}</button>`).join('')}</div></div>`);
  let shown = false, got = null;
  box.querySelector('.oscore').addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (!b) return; got = +b.dataset.p; box.querySelectorAll('.oscore .btn').forEach(x => x.classList.toggle('pri', x === b)); if (!inner) box.closest('.pex').querySelector('#pc').click(); });
  return fb => { if (!shown) { shown = true; box.querySelector('.osol').hidden = false; fb.innerHTML = 'Confronta con la risposta giusta e scegli quanti punti meriti.'; box.querySelector('.osol').scrollIntoView({ behavior: 'smooth', block: 'center' }); return null; } if (got === null) { fb.innerHTML = 'Scegli prima quanti punti meriti.'; return null; } return [got, p]; };
}
