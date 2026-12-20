/* cartina in SVG */
const lineXY = L => L.map(([la, lo]) => P(la, lo));
const polyJ = () => { const l = lineXY(JURA_L); return 'M' + [[-60, l[0][1]], ...l, [l[l.length - 1][0], -60], [-60, -60]].map(p => p.join(' ')).join('L') + 'Z'; };
const polyA = () => { const l = lineXY(ALPI_L); return 'M' + [[-60, l[0][1]], ...l, [1060, l[l.length - 1][1]], [1060, 720], [-60, 720]].map(p => p.join(' ')).join('L') + 'Z'; };
let MAPN = 0;
function mapSVG(o = {}) {
  const k = ++MAPN, fill = o.fill || (() => 'var(--cn)');
  return `<svg class="gsvg" viewBox="-12 -12 1024 670" role="img" aria-label="${o.label || 'Cartina della Svizzera'}">
<defs><clipPath id="cp${k}"><path d="${MAP.country}"/></clipPath></defs>
<path d="${MAP.country}" class="cty"/>
${o.regions ? `<g clip-path="url(#cp${k})"><path d="${MAP.country}" fill="#cfe9a8"/><path d="${polyJ()}" fill="#f6dd7a"/><path d="${polyA()}" fill="#d9b8e8"/></g>` : ''}
<g class="cns">${MAP.cant.map(([id, d]) => `<path d="${d}" class="cn${o.regions ? ' thin' : ''}" data-id="${id}" fill="${o.regions ? 'none' : fill(id)}"><title>${CTi(id).n}</title></path>`).join('')}</g>
<g class="lks">${MAP.lakes.map(d => `<path d="${d}"/>`).join('')}</g>
${(o.dots || []).map(d => `<g class="dot${d.cls ? ' ' + d.cls : ''}" data-i="${d.i}" transform="translate(${d.xy[0]} ${d.xy[1]})"><circle r="${d.r || 9}"/>${d.t ? `<text y="${d.ty || 4}">${d.t}</text>` : ''}</g>`).join('')}
<g class="fx"></g></svg>`;
}
const mapBox = (inner, extra = '') => `<div class="gwrap"><div class="gsc">${inner}</div><div class="row gtools"><button type="button" class="btn gz">🔍 Ingrandisci</button>${extra}</div></div>`;
const zoomable = box => box.querySelectorAll('.gz').forEach(b => b.addEventListener('click', () => { const w = b.closest('.gwrap'); const z = w.classList.toggle('zoom'); b.textContent = z ? '🔍 Rimpicciolisci' : '🔍 Ingrandisci'; }));
function PIC(n) {
  const base = `<path d="${MAP.country}" fill="#fff" stroke="#14213d" stroke-width="5"/>`;
  let inner = '';
  if (n === 1) inner = `<path d="${MAP.country}" fill="#fff4e0" stroke="#14213d" stroke-width="5"/><g transform="translate(500 330)"><circle r="150" fill="#fff" stroke="#e07b00" stroke-width="8" opacity=".95"/><path d="M0-135L22 0 0 135-22 0Z" fill="#e07b00"/><path d="M-135 0L0-22 135 0 0 22Z" fill="#f5b301"/><path d="M0-135L22 0H-22Z" fill="#d93a2f"/><circle r="12" fill="#14213d"/>${[['N', 0, -175], ['S', 0, 200], ['E', 185, 12], ['O', -185, 12]].map(([t, x, y]) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="56" font-weight="800" fill="#14213d" font-family="Baloo 2,sans-serif">${t}</text>`).join('')}</g><circle cx="1010" cy="300" r="40" fill="#ffd23f"/>`;
  if (n === 2) inner = `<defs><clipPath id="pc2"><path d="${MAP.country}"/></clipPath></defs><g clip-path="url(#pc2)"><path d="${MAP.country}" fill="#cfe9a8"/><path d="${polyJ()}" fill="#f6dd7a"/><path d="${polyA()}" fill="#d9b8e8"/></g><path d="${MAP.country}" fill="none" stroke="#14213d" stroke-width="5"/>${MAP.lakes.map(d => `<path d="${d}" fill="#5aa9e6"/>`).join('')}${LOC.filter(l => /Berna|Zurigo|Losanna|Ginevra|Lucerna|Lugano/.test(l.n)).map(l => `<circle cx="${l.xy[0]}" cy="${l.xy[1]}" r="13" fill="#d93a2f" stroke="#fff" stroke-width="4"/>`).join('')}`;
  if (n === 3) inner = `${MAP.cant.map(([id, d]) => `<path d="${d}" fill="${PER.find(p => p[0] === CTi(id).y)[1]}" stroke="#fff" stroke-width="3"/>`).join('')}${MAP.lakes.map(d => `<path d="${d}" fill="#5aa9e6"/>`).join('')}`;
  if (n === 4) inner = `${MAP.cant.map(([id, d]) => `<path d="${d}" fill="#f4f6fb" stroke="#9aa3b5" stroke-width="2"/>`).join('')}<path d="${MAP.country}" fill="none" stroke="#14213d" stroke-width="5"/><g transform="translate(330 210)"><rect x="-80" y="-80" width="160" height="160" rx="14" fill="#d52b1e"/><path d="M-16-56h32v40h40v32h-40v40h-32v-40h-40v-32h40z" fill="#fff"/></g><text x="640" y="250" font-size="90" font-weight="800" fill="#2a5fd0" font-family="Baloo 2,sans-serif">1848</text>`;
  return `<svg viewBox="-60 -40 1120 725" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Cartina della Svizzera">${n === 1 || n === 4 ? '' : ''}${inner}</svg>`;
}
