const fs = require('fs');
const s = fs.readFileSync(process.argv[2], 'utf8');
const i = s.indexOf('const FILM = {'), j = s.indexOf('function film(', i);
const FILM = new Function('tap', s.slice(i, j) + '\nreturn FILM;')(() => {});
const fnv = t => { let h = 0x811c9dc5; for (const c of t) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); };
const out = new Map();
const add = t => out.set(fnv(t), t);
for (const k in FILM) for (const st of FILM[k]) {
  if (st.t) add(st.t);
  if (st.q) { const [q, opts, ok, yes, no] = st.q; add(q); add(yes); add(no);
    add('Ecco la risposta: ' + opts[ok].toLowerCase() + '. ' + yes.replace(/^(Esatto|Giusto|Bravo|Perfetto)!\s*/, '')); }
}
fs.writeFileSync(process.argv[3], JSON.stringify([...out].map(([k, t]) => ({ k, t })), null, 1));
console.log(out.size, 'frasi');
