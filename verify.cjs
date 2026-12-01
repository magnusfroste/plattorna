/* verify.cjs – kontrollerar Plattornas innehåll oberoende av appens logik.
   Kör: node verify.cjs */
'use strict';
const fs = require('fs');
const path = require('path');

global.window = {};
require('./public/data.js');
const DL = global.window.DL;

let fel = 0;
function ok(namn, villkor) {
  if (!villkor) { console.log('FEL:', namn); fel++; }
  else console.log('ok  :', namn);
}
const norm = (s) => s.toLowerCase().replace(/\s+/g, ' ').trim();

/* 1. struktur */
ok('15 uppgifter', DL.UPPGIFTER.length === 15);
[1, 2, 3].forEach((n) => {
  ok('nivå ' + n + ' har 5 uppgifter', DL.UPPGIFTER.filter((u) => u.niva === n).length === 5);
});

/* 2. varje uppgift: fråga, rätt, exakt två fel, förklaring, scen som finns */
DL.UPPGIFTER.forEach((u, i) => {
  const tag = 'uppgift ' + (i + 1) + ' (' + u.scen + ')';
  ok(tag + ': fråga', typeof u.fraga === 'string' && u.fraga.length > 10);
  ok(tag + ': rätt svar', typeof u.ratt === 'string' && u.ratt.length > 1);
  ok(tag + ': två fel', Array.isArray(u.fel) && u.fel.length === 2);
  ok(tag + ': förklaring', typeof u.forkl === 'string' && u.forkl.length > 20);
  ok(tag + ': scenen ritas', typeof DL.SCENER[u.scen] === 'function');
  /* tre olika kort */
  const alla = [u.ratt].concat(u.fel).map(norm);
  ok(tag + ': tre olika kort', new Set(alla).size === 3);
  /* rätt svar står inte i frågan (då går det att skriva av) */
  ok(tag + ': svaret står inte i frågan', !norm(u.fraga).includes(norm(u.ratt)));
  /* inget felkort är samma som rätt svar */
  ok(tag + ': felkort är inte rätt svar', u.fel.every((f) => norm(f) !== norm(u.ratt)));
});

/* 3. nivåernas frågor finns och skiljer sig */
ok('tre nivå-intron', DL.FRASER.niva.length === 3 && new Set(DL.FRASER.niva).size === 3);

/* 4. alla repliker appen säger har en mp3-fil */
const meningar = DL.allaMeningar();
const linesSrc = fs.readFileSync(path.join(__dirname, 'public/ljud/lines.js'), 'utf8');
const m = linesSrc.match(/window\.__ROST\s*=\s*(\{[\s\S]*\});?\s*$/);
ok('lines.js går att läsa', !!m);
const ROST = m ? JSON.parse(m[1]) : {};
let utanFil = 0, utanText = 0;
meningar.forEach((rad) => {
  if (!ROST[rad.text]) { utanFil++; console.log('  saknar fil:', rad.text.slice(0, 60)); }
});
ok('alla ' + meningar.length + ' repliker har en mp3-fil', utanFil === 0);
Object.keys(ROST).forEach((text) => {
  const p = path.join(__dirname, 'public/ljud', ROST[text] + '.mp3');
  if (!fs.existsSync(p) || fs.statSync(p).size < 400) { utanText++; console.log('  tom fil:', text.slice(0, 50)); }
});
ok('alla mp3-filer finns och är inte tomma', utanText === 0);

/* 5. ingen talsyntes i koden */
['public/app.js', 'public/data.js', 'public/ljud/rosten.js'].forEach((f) => {
  const src = fs.readFileSync(path.join(__dirname, f), 'utf8');
  ok('ingen speechSynthesis i ' + f, !/speechSynthesis/.test(src));
});

/* 6. appen frågar bara __rost, aldrig webbläsarrösten */
const appSrc = fs.readFileSync(path.join(__dirname, 'public/app.js'), 'utf8');
ok('app.js använder window.__rost', /window\.__rost/.test(appSrc));
ok('app.js har ingen talsyntes-väg', !/SpeechSynthesis|speechSynthesis|\.speak\(/.test(appSrc));

console.log('\n' + (fel === 0 ? 'ALLA KONTROLLER OK' : fel + ' FEL'));
process.exit(fel === 0 ? 0 : 1);
