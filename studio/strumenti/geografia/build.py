import json, re, sys
G = '/tmp/claude-0/s/269846545490/scratchpad/geo/'
src = open('/home/user/Feyman-AG-01/studio/scienze/lezione-01-massa-volume-acqua-cristalli/index.html', encoding='utf-8').read()
out = sys.argv[1]

def cut(s, a, b):
    i = s.index(a); j = s.index(b, i); return i, j

def rep(s, a, b, n=1):
    assert s.count(a) == n, (s.count(a), a[:80]); return s.replace(a, b)

s = src
s = rep(s, '<title>Scienze · Massa, volume, acqua e cristalli</title>', '<title>Geografia · La Svizzera</title>')
s = re.sub(r'<meta name="claude:search" content="[^"]*">', '<meta name="claude:search" content="Quaderno di studio interattivo di Geografia per la scuola media: punti cardinali e sinonimi, fattori di insediamento delle località svizzere, i 26 cantoni con capitali e sigle su una cartina interattiva, la nascita della Svizzera moderna, federalismo e tre poteri. Riassunti, vocabolario, quiz, giochi e verifica con flash card.">', s)
s = rep(s, '<meta name="theme-color" content="#2a5fd0">', '<meta name="theme-color" content="#e07b00">')
# svg defs: keep only markers and bg symbol
i = s.index('<svg width="0" height="0"'); j = s.index('</defs></svg>', i)
k = s.index('</symbol>', s.index('<symbol id="bg"', i)) + len('</symbol>')
s = s[:k] + '\n' + s[j:]
s = rep(s, '<b>Scienze · Lezione 1</b>', '<b>Geografia · Lezione 1</b>')
# data
i = s.index('const CH = ['); j = s.index('\n];\n\nconst $ =', i) + len('\n];')
mp = json.load(open(G + 'map.json'))
data = open(G + 'data.js', encoding='utf-8').read().replace('__MAP__', json.dumps(mp, separators=(',', ':')))
data = re.sub(r"pic: '__PIC(\d)__'", r'pic: PIC(\1)', data)
data = data.replace('const CH = [', open(G + 'pre.js', encoding='utf-8').read() + '\nconst CH = [', 1)
s = s[:i] + data.split('/* geografia', 1)[0] + '/* geografia' + data.split('/* geografia', 1)[1] + s[j:]
s = rep(s, "const KEY = 'scienze-l1-v1';", "const KEY = 'geografia-l1-v1';")
s = rep(s, "['mappe', 'Mappe'], ['giochi', 'Giochi']", "['cartina', 'Cartina'], ['giochi', 'Giochi'], ['prova', 'Prova']")
s = rep(s, "else if (id === 'mappe') mappe();", "else if (id === 'cartina') cartina(); else if (id === 'prova') prova();")
s = rep(s, "document.documentElement.style.setProperty('--c', ch ? ch.c : '#2a5fd0');", "document.documentElement.style.setProperty('--c', ch ? ch.c : '#e07b00');")
# mappe + home -> new home
i = s.index('/* mappe */'); j = s.index('/* chapter */')
home = '''/* home */
function home() {
  app.innerHTML = `<h1>La Svizzera</h1>
  <p class="lead">Il quaderno di Geografia per la verifica, in 4 capitoli: punti cardinali, fattori di insediamento, cantoni e Svizzera politica. In ognuno trovi il riassunto semplice, la cartina o lo strumento da toccare, il vocabolario, le domande "spiegalo tu" e il quiz. Alla fine ci sono i giochi e la verifica.</p>
  <p class="dub"><b>⚠ Da controllare</b> I riquadri arancioni come questo segnano i punti da controllare con la maestra o con il quaderno. Per i punti cardinali non abbiamo ancora le pagine di scuola.</p>
  <div class="home">${CH.map(c => {
    const vn = (S.vocab[c.id] || []).length, vt = vTotal(c), q = S.quiz[c.id];
    return `<a class="ccard" href="#${c.id}" style="--c:${c.c}"><span class="n">Capitolo ${c.n}</span><h3>${c.title}</h3><p>${c.sub}</p>
    <div class="bar"><i style="width:${vn / vt * 100}%"></i></div><small>${vn} parole scoperte su ${vt}${q != null ? ` · quiz: ${q} su ${c.quiz.length}` : ''}</small></a>`;
  }).join('')}
  <a class="ccard" href="#cartina" style="--c:#d93a2f"><span class="n">Da toccare</span><h3>La cartina</h3><p>I 26 cantoni con capitali e sigle, e le 33 località con le regioni naturali.</p></a>
  <a class="ccard" href="#giochi" style="--c:#f5b301"><span class="n">Alla fine</span><h3>Giochi e quiz</h3><p>Dov’è il cantone, capitali, sigle, città, bussola, abbina, memory e il quiz finale.</p></a>
  <a class="ccard" href="#prova" style="--c:#2a5fd0"><span class="n">Come alla verifica</span><h3>Prova di verifica</h3><p>La verifica dell’anno scorso e 4 varianti, con le cartine da completare e il punteggio.</p></a>
  <a class="ccard" href="#verifica" style="--c:#1f9d55"><span class="n">Prima della verifica</span><h3>Verifica con le flash card</h3><p>${VER.length} domande di verifica e le flash card di tutte le ${allWords('all').length} parole.</p></a></div>
  <h2>Come si studia</h2>
  <ol class="sec" style="border:0"><li>Leggi il <b>riassunto</b> di un capitolo, una parte alla volta, e prova la <b>cartina</b>.</li><li>Nel <b>vocabolario</b> tocca solo le parole che non conosci.</li><li>In <b>Spiegalo tu</b> rispondi a voce, con parole tue.</li><li>Fai il <b>quiz</b> del capitolo, poi i <b>giochi</b>: soprattutto «Dov’è il cantone?» e «Le capitali».</li><li>Alla fine prova la <b>verifica</b> con le flash card.</li></ol>
  <p class="note">I progressi restano salvati su questo dispositivo. Cartina: dati swisstopo/UST tramite «swiss-maps» (Interactive Things).</p>`;
}

'''
s = s[:i] + home + s[j:]
# chapter widget hook
a = "${c.sim ? `<div class=\"sec\"><h2>▶ Animazione · ${SIMS[c.sim].t}</h2><div class=\"sim\"></div></div>` : ''}"
s = rep(s, a, "${c.wid ? `<div class=\"sec\"><h2>▶ ${WID[c.wid].t}</h2><div class=\"wid\"></div></div>` : ''}")
s = rep(s, "if (c.sim) { const el = body.querySelector('.sim'); SIMS[c.sim].run(el); film(el, c.sim); }", "if (c.wid) WID[c.wid].run(body.querySelector('.wid'));")
# games
i = s.index('  const G = ['); j = s.index('\n', i)
s = s[:i] + "  const G = [['dove', 'Dov’è il cantone?', 'Leggi il nome e tocca il cantone sulla cartina.'], ['capitali', 'Le capitali', 'Scegli la capitale del cantone colorato.'], ['sigle', 'Le sigle', 'Scegli la sigla del cantone colorato.'], ['citta', 'Le città', 'Altipiano, Giura o Alpi? Vicino all’acqua?'], ['bussola', 'La bussola', 'Trova la direzione dei sinonimi.'], ['abbina', 'Abbina le parole', 'Collega ogni parola al suo significato.'], ['memory', 'Memory', 'Trova le coppie parola e significato.'], ['indovina', 'Indovina la parola', 'Leggi il significato e trova la parola.'], ['ordine', 'Metti in ordine', 'Rimetti in fila i passaggi.'], ['finale', 'Quiz finale', '15 domande da tutti i capitoli.']];" + s[j:]
s = rep(s, "let gSel = 'abbina', gFilt = 'all';", "let gSel = 'dove', gFilt = 'all';")
s = rep(s, "app.querySelector('.filt').style.display = gSel === 'finale' || gSel === 'ohaus' ? 'none' : '';\n  ({ abbina, memory, indovina, ordine, ohaus, finale })[gSel](st);",
        "app.querySelector('.filt').style.display = ['abbina', 'memory', 'indovina', 'ordine'].includes(gSel) ? '' : 'none';\n  ({ dove, capitali, sigle, citta, bussola: bussolaG, abbina, memory, indovina, ordine, finale })[gSel](st);")
i = s.index('const OH = ['); j = s.index('function abbina(st)')
s = s[:i] + s[j:]
# animazioni -> geo
i = s.index('/* animazioni */'); j = s.index('/* verifica */')
anim = s[i:j]
sfx = anim[anim.index('/* suoni'):anim.index('const SIMS = {')]
app = open(G + 'app.js', encoding='utf-8').read() + '\n' + open(G + 'prova.js', encoding='utf-8').read().replace('i_dummy(); ', '').replace('const i_dummy = () => {};\n', '')
s = s[:i] + sfx + app + '\n' + s[j:]
# VER
i = s.index('const VER = ['); j = s.index('\n', i)
s = s[:i] + open(G + 'ver.js', encoding='utf-8').read().strip().replace('\n', ' ') + s[j:]
s = s.replace('domande come quelle del maestro', 'domande di verifica')
# styles
css = '''
.gwrap{margin:10px 0}.gsc{overflow:auto;border-radius:16px;background:var(--card);border:2px solid var(--line);-webkit-overflow-scrolling:touch}
.gsvg{--cn:light-dark(#dfe7f5,#33406e);display:block;width:100%;height:auto;touch-action:manipulation}.gwrap.zoom .gsvg{width:230%;max-width:none}
.gtools{margin-top:8px}.cty{fill:#fff;stroke:#14213d;stroke-width:4}
.cn{stroke:#6f7b98;stroke-width:1.6;cursor:pointer;transition:fill .3s,opacity .3s}.cn.thin{stroke:#5b6478;stroke-width:1;stroke-opacity:.5;cursor:default}
.cn:hover{opacity:.85}.cn.on{fill:#f5b301!important;stroke:#14213d;stroke-width:4}.cn.good{fill:#1f9d55!important;animation:pop .5s}.cn.bad{fill:#d93a2f!important}
.lks path{fill:#5aa9e6;stroke:#3b86c4;stroke-width:1;pointer-events:none}
.dot{cursor:pointer}.dot circle{fill:#d93a2f;stroke:#fff;stroke-width:3}.dot text{fill:#fff;font:800 13px "Baloo 2",sans-serif;text-anchor:middle;pointer-events:none}
.dot.on circle{fill:#14213d;r:17px}.dot.cap circle{fill:#14213d;stroke-width:2;pointer-events:none}.dot.cap{pointer-events:none}
.ginfo,.cinfo{background:var(--card);border-radius:14px;padding:12px 16px;margin:8px 0;font-size:17px;line-height:1.5;max-width:68ch;min-height:52px}
.ginfo .row{margin-top:8px}.dubs{color:#b35f00}
.lg{display:inline-flex;align-items:center;gap:6px;margin:2px 8px 2px 0;font-weight:700}.lg::before{content:"";width:18px;height:18px;border-radius:5px;background:var(--k);border:1px solid #0003}
.glg{margin:6px 0}
.cmp{max-width:380px;margin:8px auto}.cmp svg{width:100%;height:auto;display:block}
.cring{fill:var(--card);stroke:#e07b00;stroke-width:6}.sunpath{fill:none;stroke:#f5b301;stroke-width:3;stroke-dasharray:6 8;opacity:.6}
.cs{fill:#fff;stroke:#e07b00;stroke-width:2;cursor:pointer;transition:fill .25s}.cs.mid{fill:#fff7ea}.cs:hover{fill:#ffe7c2}.cs.on{fill:#f5b301}.cs.good{fill:#1f9d55}.cs.bad{fill:#d93a2f}
.cl{font:800 30px "Baloo 2",sans-serif;text-anchor:middle;fill:#14213d;pointer-events:none}.cl.mid{font-size:20px;fill:#56627f}
.needle{transition:transform .8s cubic-bezier(.3,1.6,.5,1)}.sun{fill:#ffd23f;stroke:#f59e0b;stroke-width:3;transition:cx 1.2s,cy 1.2s,opacity .5s}
.pg{display:grid;grid-template-columns:minmax(74px,.8fr) repeat(3,minmax(0,1fr));gap:6px;margin:10px 0;max-width:820px}
.ph{background:#14213d;color:#fff;border-radius:10px;padding:8px;font:800 15px "Baloo 2",sans-serif;text-align:center}.ph small{display:block;font:600 12px Nunito,sans-serif;opacity:.8}
.pl{background:var(--card);border-radius:10px;padding:6px;font:800 13px/1.2 "Baloo 2",sans-serif;display:flex;align-items:center;overflow-wrap:anywhere;hyphens:auto}
.pc{border:2px solid var(--line);background:var(--bg);border-radius:10px;padding:8px;min-height:64px;font:600 14px/1.3 Nunito,sans-serif;color:var(--ink);cursor:pointer}
.pc .a{display:none}.pc.open .a{display:block}.pc.open .q{display:none}.pc .q{font:800 26px "Baloo 2",sans-serif;color:var(--c)}.pc.open{background:color-mix(in srgb,var(--ok) 12%,var(--bg));border-color:var(--ok)}
.gq .qq{font:700 20px "Baloo 2",sans-serif;margin:6px 0}.opt2.okb{background:var(--ok);color:#fff}.opt2.nob{background:var(--red);color:#fff}
@keyframes pop{50%{opacity:.6}}
.pex{background:var(--card);border-radius:18px;padding:14px 16px;margin:16px 0;max-width:900px}.pex h3{margin:6px 0 8px}
.pf{display:grid;gap:10px;margin:10px 0}.pf label{font-size:17px;line-height:1.6}.pf select,.pf input,.pta{font:inherit;font-size:16px;padding:6px 8px;border-radius:10px;border:2px solid var(--line);background:var(--bg);color:var(--ink);max-width:100%}
.pta{width:100%;margin:6px 0}.okb{border-color:var(--ok)!important;background:color-mix(in srgb,var(--ok) 15%,var(--bg))!important}.nob{border-color:var(--red)!important;background:color-mix(in srgb,var(--red) 12%,var(--bg))!important}
.sol{color:var(--ok)}.osol{background:var(--bg);border-radius:12px;padding:10px 14px;margin:8px 0}
.pin circle{fill:#d93a2f;stroke:#fff;stroke-width:3}.pin text{font:800 20px "Baloo 2",sans-serif;fill:#d93a2f;paint-order:stroke;stroke:#fff;stroke-width:4px}
.truth circle{fill:#14213d;stroke:#fff;stroke-width:2}.truth.g circle{fill:#1f9d55}.truth text{font:800 18px "Baloo 2",sans-serif;fill:#14213d;paint-order:stroke;stroke:#fff;stroke-width:4px}
.pv{border:0}.pbody .dot text{font-size:26px}
'''
s = rep(s, '.tip{color:var(--mute);font-size:16px}', '.tip{color:var(--mute);font-size:16px}' + css)
open(out, 'w', encoding='utf-8').write(s)
print('ok', len(s))
