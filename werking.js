/* De werking van de pagina's mavo, havo en vwo. Hier hoef je niets aan te veranderen.
   De klasknoppen verschijnen bij twee of meer klassen, het zoekveld staat er altijd. */
(() => {
'use strict';
const $ = s => document.querySelector(s);
const meld = t => { $('#melding').textContent = t; $('#melding').hidden = !t; };

// Een typefout in opdrachten.js zorgt dat de browser de hele lijst overslaat.
if (typeof OPDRACHTEN === 'undefined') {
  meld('De lijst met opdrachten kan niet worden gelezen. Er staat een typefout in opdrachten.js. Kijk of er achter elke regel en elk blok een komma staat en of alle aanhalingstekens gesloten zijn.');
  return;
}

const veilig = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const tekst = s => veilig(s).replace(/\{([^}]+)\}/g, (_, f) => `<span class="f">${f.replace(/([A-Za-z)])(\d+)/g, '$1<sub>$2</sub>')}</span>`);
const klassenVan = o => [].concat(o.klas || []);
const zoekbaar = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f{}]/g, '');

const NIVEAUS = ['mavo', 'havo', 'vwo'];
const niveau = document.body.dataset.niveau;
const heeft = (k, n) => zoekbaar(k).includes(n);
// Een opdracht zonder herkenbaar niveau komt op alle pagina's, zodat hij niet ongemerkt verdwijnt.
const hoortHier = o => klassenVan(o).some(k => heeft(k, niveau)) || !klassenVan(o).some(k => NIVEAUS.some(n => heeft(k, n)));

// Deze klassen krijgen altijd een knop, ook als er nog geen opdrachten voor zijn.
const VASTEKLASSEN = ['3 mavo', '4 mavo', '3 havo', '4 havo', '5 havo', '3 vwo', '4 vwo', '5 vwo', '6 vwo'];
// Bij deze klassen staat ook de stof van eerdere klassen, als voorkennis.
const VOORKENNIS = { '4 mavo': ['3 mavo'], '5 havo': ['4 havo'], '5 vwo': ['4 vwo'], '6 vwo': ['4 vwo', '5 vwo'] };
const inKlas = (o, k) => klassenVan(o).some(x => x === k || (VOORKENNIS[k] || []).includes(x));

const lijst = OPDRACHTEN.filter(Boolean).filter(hoortHier);
const klassen = [...new Set([...VASTEKLASSEN, ...lijst.flatMap(klassenVan)].filter(k => heeft(k, niveau)))].sort((a, b) => a.localeCompare(b, 'nl', { numeric: true }));
let klas = '';

// Een opdracht zonder bestand is nog niet klaar: die krijgt 'Binnenkort' en geen link.
function kaart(o) {
  const oms = o.omschrijving ? `<span class="oms">${tekst(o.omschrijving)}</span>` : '';
  if (!o.bestand) return `<div class="opdracht later"><b>${tekst(o.titel)}</b><span class="klas">Binnenkort</span>${oms}</div>`;
  return `<a class="opdracht" href="${veilig(encodeURI(o.bestand))}"><b>${tekst(o.titel)}</b><span class="klas">${veilig(klassenVan(o).join(' en '))}</span>${oms}</a>`;
}

function toon() {
  const woorden = zoekbaar($('#zoek').value).split(/\s+/).filter(Boolean);
  const over = lijst.filter(o => {
    const alles = zoekbaar([o.titel, o.onderwerp, o.omschrijving, ...klassenVan(o)].flatMap(s => window.VERTAAL ? [s, VERTAAL(s || '')] : [s]).join(' '));
    return (!klas || inKlas(o, klas)) && woorden.every(w => alles.includes(w));
  });
  const kopjes = [...new Set(over.map(o => o.onderwerp || 'Overig'))];
  $('#lijst').innerHTML = kopjes.map(k => `<section><h2>${tekst(k)}</h2><ul>${
    over.filter(o => (o.onderwerp || 'Overig') === k).map(o => `<li>${kaart(o)}</li>`).join('')
  }</ul></section>`).join('');
  meld(over.length ? '' : lijst.some(o => !klas || inKlas(o, klas)) ? `Geen opdracht gevonden. ${klassen.length > 1 ? 'Kies een andere klas of zoek' : 'Zoek'} op een ander woord.` : 'Hier staan nog geen opdrachten.');
}

if (klassen.length > 1) {
  const balk = $('.klassen');
  for (const k of ['', ...klassen]) {
    const knop = document.createElement('button');
    knop.type = 'button';
    knop.textContent = k || 'Alle klassen';
    knop.setAttribute('aria-pressed', k === klas);
    knop.onclick = () => {
      klas = k;
      for (const b of balk.children) b.setAttribute('aria-pressed', b === knop);
      toon();
    };
    balk.append(knop);
  }
  balk.hidden = false;
}
$('.kies label').hidden = false;
$('.kies').hidden = false;
$('#zoek').oninput = toon;
toon();
})();
