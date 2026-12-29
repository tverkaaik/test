/* =====================================================================
   DE TAALKEUZE
   =====================================================================
   Dit bestand zet de Nederlandse pagina's om in een andere taal. De pagina's zelf blijven Nederlands.
   De vertalingen staan in de map taal:
     taal/en.js           de knoppen, meldingen en startpagina's in het Engels
     taal/en-atomen.js    de tekst van atomen.html in het Engels
   Elke regel daarin is:  "Nederlandse zin": "vertaling",

   Pas je op een pagina een Nederlandse zin aan? Dan klopt de zin in de vertaling niet meer en
   ziet de leerling die ene zin in het Nederlands, totdat je ook de vertaalbestanden aanpast.

   VERTAALD is de lijst met pagina's die een vertaling hebben, met de talen erachter. In een andere
   taal ziet de leerling een korte melding in de eigen taal, en verder de Nederlandse tekst.
   ===================================================================== */
/* ---------- De sitetitel van de testsite ----------
   Zet "Scheikunde - TEST" boven de titel van elke opdracht en in het browsertabblad.
   Dit werkt alleen op een adres met /test/ erin, dus niet op de site voor leerlingen.
   Op de startpagina's (index, mavo, havo en vwo) staat de titel in de pagina zelf. */
if (location.pathname.includes('/test/')) addEventListener('DOMContentLoaded', () => {
  const SITETITEL = 'Scheikunde - TEST', kop = document.querySelector('header');
  if (!kop || kop.textContent.includes(SITETITEL)) return;
  const p = document.createElement('p');
  p.className = 'sitetitel geenprint'; p.textContent = SITETITEL;
  p.style.cssText = 'max-width:1224px;margin:-12px auto 8px;padding:0 ' + getComputedStyle(kop.querySelector('.wrap')).paddingLeft + ';font-weight:700';
  kop.prepend(p);
  document.title += ' | ' + SITETITEL;
});

(() => {
'use strict';
const VERTAALD = {
  'atomen': 'en de fr es ar zh',
  'periodiek-systeem': 'zh',
  'atoombouw': 'zh',
  'mol': 'zh',
  'molverhouding': 'zh',
  'ph-schaal': 'zh',
  'zuren': 'zh',
  'basen': 'zh',
  'zuur-basetitraties': 'zh',
  'zuur-basereacties': 'zh',
  'reactie-energie': 'zh',
  reactiewarmte: 'zh',
  'kraken': 'zh',
  'naamgeving-koolwaterstoffen': 'zh',
  'evenwichten': 'zh',
  'zouten': 'zh',
  'molariteit-zoutoplossingen': 'zh',
};
const TALEN = { nl: 'Nederlands', en: 'English', de: 'Deutsch', fr: 'Français', es: 'Español', ar: 'العربية', zh: '中文' };
const VERSIE = '7';
const START = ['index', 'mavo', 'havo', 'vwo'];

const script = document.currentScript, map = script.src.replace(/taal\.js.*$/, 'taal/');
const pagina = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '') || 'index';
const start = START.includes(pagina);

let taal = new URLSearchParams(location.search).get('taal');
try { if (TALEN[taal]) localStorage.setItem('taal', taal); else taal = localStorage.getItem('taal'); } catch (e) { /* de browser bewaart niets */ }
if (!TALEN[taal]) taal = 'nl';
const talenHier = start ? Object.keys(TALEN) : ['nl', ...(VERTAALD[pagina] || '').split(' ')];
const vertaald = talenHier.includes(taal);
const NOGNIET = { en: 'This page is not available in English yet. You see the Dutch text.', de: 'Diese Seite gibt es noch nicht auf Deutsch. Du siehst den niederländischen Text.', fr: 'Cette page n’existe pas encore en français. Tu vois le texte néerlandais.', es: 'Esta página todavía no está disponible en español. Ves el texto en neerlandés.', ar: 'هذه الصفحة غير متاحة بالعربية بعد. ترى النص الهولندي.', zh: '此页面还没有中文版本。你看到的是荷兰语原文。' };
if (taal === 'nl' && !start && !VERTAALD[pagina]) return;

const html = document.documentElement;
const stijl = document.createElement('style');
stijl.textContent = `.taalbalk{display:flex;align-items:center;gap:8px;align-self:start;margin-top:24px}
body header .wrap{grid-template-columns:auto 1fr auto}header .taalbalk{grid-column:3;grid-row:1/span 2}
.taalbalk svg{width:22px;height:22px;flex:none}.taalbalk select{font:inherit;font-weight:600;color:inherit;min-height:44px;padding:6px 10px;border:2px solid var(--inkt);border-radius:8px;background:#fff;cursor:pointer}
@media(max-width:560px){header h1{grid-column:2/-1}header .taalbalk{grid-row:2}.taalbalk{position:relative;width:44px;height:44px;margin-top:4px;justify-content:center;border:2px solid var(--inkt);border-radius:8px;background:#fff}.taalbalk select{position:absolute;inset:-2px;width:44px;height:44px;padding:0;opacity:0;font-size:16px}.taalbalk:focus-within{outline:3px solid var(--inkt);outline-offset:2px}}
.nogniet{background:var(--geel);padding:0 20px 14px}.nogniet p{max-width:1184px;margin:0 auto;padding:8px 14px;border-radius:8px;background:#fff;font-weight:600}
.vakterm{text-decoration:underline dotted;text-decoration-thickness:1.5px;text-underline-offset:4px;cursor:help}button .vakterm,a .vakterm,summary .vakterm{text-decoration:none;cursor:inherit}svg [data-nl]{cursor:help}
.vtbel{position:fixed;z-index:99;max-width:min(320px,calc(100vw - 16px));padding:6px 12px;border-radius:8px;background:var(--inkt);color:#fff;font:600 16px/1.4 "Plus Jakarta Sans",system-ui,sans-serif;direction:ltr;pointer-events:none}
html[lang=ar] body,html[lang=zh] body{font-family:"Plus Jakarta Sans",system-ui,-apple-system,"Segoe UI","Noto Sans Arabic","Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif}
[dir=rtl] :is(svg,.ps,.film,input,textarea,.f){direction:ltr}[dir=rtl] .f{unicode-bidi:isolate}
[dir=rtl] :is(h1,h2){letter-spacing:0}[dir=rtl] .sch :is(td,th){text-align:right;padding-right:0;padding-left:16px}
[dir=rtl] :is(#menuknop,.nm){text-align:right}[dir=rtl] #menuknop .alle,[dir=rtl] #menu .st{margin-left:0;margin-right:auto}
[dir=rtl] #menu{right:auto;left:0}[dir=rtl] ol.stp{padding-left:0;padding-right:1.3em}[dir=rtl] .regel{border-left:0;border-right:5px solid var(--teal-donker)}
[dir=rtl] .opdracht .klas{text-align:left}[dir=rtl] .balk{margin-right:0;margin-left:8px}
[dir=rtl] .isltr{direction:ltr;text-align:right}`;
document.head.append(stijl);

/* ---------- De keuzelijst rechts in de gele balk (op een telefoon alleen de wereldbol) ---------- */

function balk() {
  const div = document.createElement('label');
  div.className = 'taalbalk geenprint'; div.lang = 'en';
  div.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.500c-6 6-6 13 0 19M12 2.500c6 6 6 13 0 19"/></svg><select aria-label="Taal / Language">${
    Object.entries(TALEN).filter(([k]) => talenHier.includes(k) || k === taal).map(([k, n]) => `<option value="${k}" lang="${k}"${k === taal ? ' selected' : ''}>${n}</option>`).join('')}</select>`;
  div.querySelector('select').onchange = e => {
    // De voortgang staat al in de browser, dus de pagina kan gewoon opnieuw laden.
    const u = new URL(location.href); u.searchParams.delete('taal');
    try { localStorage.setItem('taal', e.target.value); if (localStorage.getItem('taal') !== e.target.value) throw 0; } catch (x) { u.searchParams.set('taal', e.target.value); }
    if (u.href === location.href) location.reload(); else { history.replaceState(null, '', u); location.reload(); }
  };
  document.querySelector('header .wrap').append(div);
  if (!vertaald) {
    const vak = document.createElement('div'), p = document.createElement('p');
    vak.className = 'nogniet geenprint'; p.lang = taal; p.dir = taal === 'ar' ? 'rtl' : 'ltr'; p.textContent = NOGNIET[taal];
    vak.append(p); document.querySelector('header').after(vak);
  }
}
addEventListener('DOMContentLoaded', balk);
if (taal === 'nl' || !vertaald) return;

/* ---------- De vertaalbestanden laden ---------- */

html.lang = taal === 'zh' ? 'zh-Hans' : taal;
if (taal === 'zh') stijl.textContent = stijl.textContent.replace('html[lang=zh]', 'html[lang=zh-Hans]');
if (taal === 'ar') html.dir = 'rtl';
const plat = s => s.replace(/\{([^}]*)\}/g, (_, f) => f.replace(/\^\(([^)]+)\)|\^/g, '$1')).replace(/\*\*/g, '');   // zonder opmaak, voor labels en keuzelijsten
const WB = new Map(), PLAT = new Map(), PATRONEN = [], TERMEN = new Map(), WOORDEN = new Map();
const vlak = s => String(s).replace(/\u00ad/g, '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
const kaal = s => vlak(s).toLowerCase().replace(/[-‐‑–—\s,.;'’]/g, '');
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Elk vertaalbestand roept dit aan. Een § in een zin is een plek waar de pagina zelf iets invult.
window.VERTALING = ({ zinnen = {}, termen = {}, woorden = {} }) => {
  for (const [k, v] of Object.entries(zinnen)) {
    const nl = k.replace(/\^\((-?pO?H|[-+\d,x…]+)\)/g, '^$1').replace(/\u00ad/g, '');
    WB.set(nl, v);
    if (/[{*]/.test(nl) && !nl.includes('§')) {
      PLAT.set(plat(nl), plat(v));
      if (nl.endsWith('.')) PLAT.set(plat(nl).slice(0, -1), plat(v).replace(/[.。]$/, ''));
    }
    if (nl.includes('§')) PATRONEN.push([new RegExp('^' + nl.split('§').map(esc).join('(.*?)') + '$'), v, nl.replace(/§/g, '').length]);
  }
  PATRONEN.sort((a, b) => b[2] - a[2]);
  for (const [nl, v] of Object.entries(termen)) for (const w of v.split('|')) TERMEN.set(w.toLowerCase(), nl);
  for (const [nl, v] of Object.entries(woorden)) for (const w of v.split('|')) WOORDEN.set(kaal(w), nl);
};
for (const b of [taal, ...(start ? [] : [taal + '-' + pagina])]) document.write(`<script src="${map}${b}.js?v=${VERSIE}"><\/script>`);

/* ---------- Een zin opzoeken ---------- */

// Een los symbool, zoals Na of Li-7, en een som met alleen eenheden zijn in elke taal gelijk.
const EENHEID = /(?<!\p{L})(?:mol|mmol|kmol|mL|kg|mg|kJ|MJ|cm|dm|nm|pH|pOH|log)(?!\p{L})/gu;
const LOSSEFORMULE = /(?<!\p{L})\d*(?:(?:[A-Z][a-z]?\d*|[()·]\d*){2,}(?:\^[\d+-]+)?|[A-Z][a-z]?\d*\^[\d+-]+|[A-Z][a-z]?\d*[+-](?![-\p{L}])|(?<=\d )[A-Z][a-z]?|\((?:s|l|g|aq)\))(?!\p{L})/gu;
const heeftTekst = s => !/^\**[A-Z][a-z]?(-\d+)?\**$/.test(s) && /[a-zà-ÿ]{2,}/i.test(s.replace(/\{[^}]*\}/g, '').replace(EENHEID, '').replace(LOSSEFORMULE, ''));
const groot = s => s.replace(/^(\**)(\p{Ll})/u, (_, a, b) => a + b.toUpperCase());
const mis = window.VERTAALMIS = new Set();
const bekend = new Map();
function zoek(s, diep = 0) {
  if (!heeftTekst(s)) return s;
  if (WB.has(s)) return WB.get(s);
  const sleutel = diep + s;
  if (bekend.has(sleutel)) return bekend.get(sleutel);
  const v = zoekVerder(s, diep);
  if (bekend.size > 5000) bekend.clear();
  bekend.set(sleutel, v);
  return v;
}
function zoekVerder(s, diep) {
  // Dezelfde zin, maar met een hoofdletter aan het begin.
  const klein = s.replace(/^(\**)(\p{Lu})/u, (_, a, b) => a + b.toLowerCase());
  if (klein !== s && WB.has(klein)) return groot(WB.get(klein));
  if (WB.has(groot(s))) { const t = WB.get(groot(s)); return taal === 'de' ? t : t.replace(/^(\**)(\p{Lu})(?=\p{Ll})/u, (_, a, b) => a + b.toLowerCase()); }
  // Dezelfde zin, maar zonder de punt aan het eind.
  if (WB.has(s + '.')) return WB.get(s + '.').replace(/[.。]$/, '');
  if (WB.has(s + ' …')) return WB.get(s + ' …').replace(/\s*…+$/, '');
  if (PLAT.size) { const k = s.replace(/\^/g, ''); if (PLAT.has(k)) return PLAT.get(k); }
  if (diep > 4) return null;
  // Een getal met een woord erachter, zoals 12 neutronen of 2 × zuurstof.
  const g = s.match(/^([−\d.,]+ (?:× )?)(\p{L}.*)$/u);
  if (g) { const t = zoek(g[2], diep + 1); if (t !== null) return g[1] + t; }
  // Een zin waar de pagina zelf iets invult.
  for (const [re, v] of PATRONEN) {
    const m = s.match(re); if (!m) continue;
    const delen = m.slice(1).map(d => { const t = zoek(vlak(d), diep + 1); return t === null ? null : /^\s/.test(d) ? ' ' + t : t; });
    if (delen.includes(null)) continue;
    let n = 0;
    return v.replace(/§(\d?)/g, (_, k) => delen[k ? k - 1 : n++]);
  }
  // Een woord met een dubbele punt, zoals bij het vastgelegde antwoord van een koppelvraag.
  const p = s.includes('; ') ? null : s.match(/^(.+): ([^:]+)$/);
  if (p) { const a = zoek(p[1], diep + 1), b = zoek(p[2], diep + 1); if (a !== null && b !== null) return a + ': ' + b; }
  // Losse zinnen achter elkaar, of een opsomming.
  for (const [knip, lijm] of [[/(?<=[.!?…:]\**) (?=\S)/, taal === 'zh' ? '' : ' '], [/, /, { ar: '، ', zh: '、' }[taal] || ', '], [/; /, { ar: '؛ ', zh: '；' }[taal] || '; ']]) {
    const d = s.split(knip); if (d.length < 2) continue;
    // Plak stukken aan elkaar zolang ze samen in de lijst staan.
    const uit = [];
    for (let i = 0; i < d.length;) {
      let j = d.length - (i === 0 ? 1 : 0), t = null;
      const tussen = knip.source === ', ' ? ', ' : knip.source === '; ' ? '; ' : ' ';
      for (; j > i; j--) { t = zoek(d.slice(i, j).join(tussen), diep + 1); if (t !== null) break; }
      if (t === null) { uit.length = 0; break; }
      uit.push(t); i = j;
    }
    if (uit.length) return uit.join(lijm);
  }
  return null;
}

/* ---------- Van pagina naar zin en terug ---------- */

const isVet = n => n.nodeType === 1 && n.localName === 'b' && !n.attributes.length && n.textContent.trim() && [...n.childNodes].every(k => k.nodeType === 3 || isF(k));
const isF = n => n.nodeType === 1 && n.localName === 'span' && /^f( iso)?$/.test(n.className);
const inRij = n => n.nodeType === 3 || isF(n) || isVet(n);
// Een formule terug naar de schrijfwijze in de vertaalbestanden: {H2O}, {Mg^2+}, {MX_n}. Een C-atoom en 2,5· zijn daar gewone tekst.
const bronF = n => {
  if (n.className === 'f iso') return '{' + [...n.querySelectorAll('i')].map(k => k.textContent).join('/') + n.lastChild.textContent + '}';   // isotoop: {65/29Cu}
  const t = [...n.childNodes].map(k => k.localName === 'sup' ? '^' + (/^[-–−+\d,x…]+$|^[-–−]?pO?H$/.test(k.textContent) ? k.textContent.replace(/[–−]/, '-') : '(' + k.textContent + ')') : k.localName === 'sub' && k.textContent === 'n' ? '_n' : k.textContent).join('');
  return !t || /^[CHON]-ato(om|men)$|·$/.test(t) ? t : '{' + t + '}';
};
const bron = n => n.nodeType === 3 ? n.nodeValue : isF(n) ? bronF(n) : '**' + [...n.childNodes].map(bron).join('') + '**';
const veilig = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const formule = f => /^\d+\/\d+[A-Z]/.test(f) ? veilig(f).replace(/^(\d+)\/(\d+)(.*)$/, '<span class="f iso"><span><i>$1</i><i>$2</i></span>$3</span>') : '<span class="f">' + veilig(f).replace(/^C_nH(2n(?:\+2)?)$/, 'C<sub>n</sub>H<sub>$1</sub>').replace(/_n/g, '<sub><i>n</i></sub>').replace(/\^\(([^)]+)\)|\^(-?pO?H|[-+\d,x…]+)/g, (_, a, b) => `<sup>${(a || b).replace('-', '–')}</sup>`).replace(/([A-Za-z)])(\d+)(?![^<]*<\/sup>)/g, '$1<sub>$2</sub>') + '</span>';
// In het Arabisch lopen formules, getallen en sommen gewoon van links naar rechts.
const LINKS = /(?:\{[^}]+\}|[(\[]?[−+-]?[0-9A-Za-z][0-9A-Za-z°%⁺⁻₀-₉⁰-⁹.,/]*[)\]]?)(?: ?[-+−=→⇌×·:/%] ?(?:\*\*)?(?:\{[^}]+\}|[(\[]?[−+-]?[0-9A-Za-z][0-9A-Za-z°%⁺⁻₀-₉⁰-⁹.,/]*[)\]]?)| (?:\{[^}]+\}|[0-9A-Za-z°][0-9A-Za-z°%/³²]*))*/g;
const richting = s => taal !== 'ar' ? s : s.replace(LINKS, m => { const [, a, b] = m.match(/^(.*?)([.,:/]*)$/); return '\u2066' + a + '\u2069' + b; });

let TERM = null;
function termen(s) {                                       // s is al veilige HTML
  if (!TERMEN.size) return s;
  if (!TERM) {
    const l = [...TERMEN.keys()].sort((a, b) => b.length - a.length).map(esc).join('|');
    TERM = taal === 'zh' ? new RegExp(`(${l})`, 'g')
      : taal === 'ar' ? new RegExp(`(?<!\\p{L})(?:[وفبك]?(?:ال)?|[وف]?لل|ل)(${l})(?!\\p{L})`, 'gu')
      : new RegExp(`(?<!\\p{L})(${l})(?!\\p{L})`, 'giu');
  }
  return s.replace(TERM, (m, w) => { const nl = TERMEN.get(w.toLowerCase()); return nl.toLowerCase() === m.toLowerCase() ? m : `<span class="vakterm" data-nl="${veilig(nl)}">${m}</span>`; });
}
const opmaak = s => richting(s).split(/(\{[^}]+\}|\*\*)/).map((d, i, l) => i % 2 === 0 ? termen(veilig(d)) : d === '**' ? (l.slice(0, i).filter(x => x === '**').length % 2 ? '</b>' : '<b>') : formule(d.slice(1, -1))).join('');

const eigen = new WeakMap();                               // wat hier al vertaald is
const klaar = n => n.nodeType === 3 ? eigen.get(n) === n.nodeValue : eigen.has(n) || (isVet(n) && [...n.childNodes].every(klaar));
const onthoud = n => { eigen.set(n, n.nodeType === 3 ? n.nodeValue : 1); if (n.nodeType === 1) n.childNodes.forEach(onthoud); };
const OVER = new Set(['script', 'style', 'textarea', 'noscript']);

// Vertaalt een rij stukjes tekst die naast elkaar staan. Lukt het niet in één keer, dan stukje voor stukje.
function doeRij(rij, ouder) {
  const ruw = rij.map(bron).join(''), s = vlak(ruw);
  if (!s) return;
  if (!heeftTekst(s)) {
    if (taal === 'ar' && /[0-9A-Za-z]/.test(s) && rij.length === [...ouder.childNodes].filter(n => n.nodeType !== 8).length && ouder.namespaceURI.endsWith('xhtml') && /^(p|td|th|li|span|div)$/.test(ouder.localName) && !ouder.className) ouder.classList.add('isltr');
    return;
  }
  const t = zoek(s);
  if (t === null) {
    // Staat er iets voor of achter dat er niet bij hoort, zoals de letter van een antwoordoptie? Vertaal dan de rest als één zin.
    const vooraf = mis.size;
    const rest = [rij.slice(1), rij.slice(0, -1)].find(r => r.length > 1 && zoek(vlak(r.map(bron).join(''))) !== null);
    if (rest) { doeRij(rest, ouder); doeRij(rij.filter(n => !rest.includes(n)), ouder); }
    else if (rij.length > 1) rij.forEach(n => n.nodeType === 3 ? doeRij([n], ouder) : isVet(n) && loop(n));
    else if (rij[0].nodeType === 1 && isVet(rij[0]) && rij[0].childNodes.length > 1) loop(rij[0]);
    else if (isVet(rij[0]) && zoek(vlak(rij[0].textContent)) !== null) loop(rij[0]);
    else mis.add(s);
    if (rij.length > 1 && mis.size > vooraf) mis.add('⟦' + s + '⟧');
    return;
  }
  const voor = ruw.match(/^\s*/)[0], na = ruw.match(/\s*$/)[0];
  if (ouder.closest('svg')) { rij[0].nodeValue = voor + t + na; onthoud(rij[0]); const el = ouder.closest('text') || ouder; el.setAttribute('data-nl', s); return; }
  if (ouder.localName === 'option' || ouder.localName === 'title') { rij[0].nodeValue = t.replace(/[{}]|\*\*/g, ''); onthoud(rij[0]); return; }
  const h = opmaak(t);
  if (rij.length === 1 && rij[0].nodeType === 3 && !/[<&]/.test(h)) { rij[0].nodeValue = voor + h + na; onthoud(rij[0]); return; }
  const vak = document.createElement('template'); vak.innerHTML = voor + h + na;
  const nieuw = [...vak.content.childNodes]; nieuw.forEach(onthoud);
  rij[0].before(...nieuw); rij.forEach(n => n.remove());
}
function loop(el) {
  if (el.nodeType !== 1 || OVER.has(el.localName) || el.classList.contains('taalbalk') || el.classList.contains('vtbel')) return;
  kenmerken(el);
  let rij = [];
  const af = () => { if (rij.length) doeRij(rij, el); rij = []; };
  for (const n of [...el.childNodes]) {
    if (klaar(n)) { af(); continue; }
    if (inRij(n)) rij.push(n); else if (n.nodeType === 1) { af(); loop(n); }
  }
  af();
}
const kenm = new WeakMap();                                // per element de labels die al vertaald zijn
function kenmerken(el) {
  for (const k of ['aria-label', 'title', 'placeholder', 'alt']) {
    const w = el.getAttribute(k), al = kenm.get(el) || {};
    if (!w || al[k] === w || !heeftTekst(w)) continue;
    const t = zoek(vlak(w)); if (t === null) { mis.add(vlak(w)); continue; }
    al[k] = t.replace(/[{}]|\*\*/g, ''); kenm.set(el, al); el.setAttribute(k, al[k]);
  }
}

const kijker = new MutationObserver(lijst => {
  const doen = new Set();
  for (const m of lijst) {
    if (m.type === 'attributes') { kenmerken(m.target); continue; }
    const el = m.type === 'characterData' ? m.target.parentNode : m.target;
    if (el && el.isConnected) doen.add(el);
  }
  for (const el of doen) if (![...doen].some(x => x !== el && x.contains(el))) {
    if (eigen.has(el) && el.classList.contains('vakterm')) continue;
    if (el.closest('.taalbalk,.vtbel,script,style')) continue;
    loop(el);
  }
  kijker.takeRecords();
});
kijker.observe(html, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['aria-label', 'title', 'placeholder', 'alt'] });

// Voor het zoekveld op de pagina's mavo, havo en vwo.
window.VERTAAL = s => { const t = zoek(vlak(s)); return t === null ? s : t.replace(/[{}]|\*\*/g, ''); };

/* ---------- Getypte antwoorden ----------
   Een woord in de gekozen taal wordt het Nederlandse woord, net voordat de pagina het nakijkt.
   Zo is het antwoord goed in beide talen en blijft de resultaatcode leesbaar voor de docent. */
function naarNederlands() {
  for (const i of document.querySelectorAll('main input[type=text]')) { const nl = WOORDEN.get(kaal(i.value)); if (nl) i.value = nl; }
}
addEventListener('click', e => { if (e.target.closest && e.target.closest('main button')) naarNederlands(); }, true);
addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.localName === 'input') naarNederlands(); }, true);

/* ---------- De Nederlandse vakterm: met de muis erop, of tikken ---------- */

let bel = null, vast = null;
const dicht = () => { if (bel) bel.remove(); bel = vast = null; };
function open(el) {
  if (vast === el) return;
  dicht(); vast = el;
  bel = document.createElement('div'); bel.className = 'vtbel'; bel.lang = 'nl'; bel.setAttribute('role', 'status'); bel.textContent = el.dataset.nl.replace(/[{}]|\*\*/g, '');
  document.body.append(bel);
  const r = el.getBoundingClientRect(), b = bel.getBoundingClientRect();
  bel.style.left = Math.max(8, Math.min(innerWidth - b.width - 8, r.left + r.width / 2 - b.width / 2)) + 'px';
  bel.style.top = (r.top - b.height - 6 > 4 ? r.top - b.height - 6 : r.bottom + 6) + 'px';
}
const doel = e => e.target.closest && e.target.closest('[data-nl]');
addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const el = doel(e); if (el) open(el); else dicht(); });
addEventListener('click', e => { if (e.pointerType === 'mouse') return; const el = doel(e); if (el && !el.closest('button,a')) open(el); else dicht(); });
addEventListener('scroll', dicht, { passive: true, capture: true });
addEventListener('keydown', e => { if (e.key === 'Escape') dicht(); });
})();
