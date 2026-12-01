/* data.js – Plattorna. Jordens endogena och exogena processer, geografi åk 4–6.
   Allt innehåll är fakta ur Lgr22-området GE.4-6.1.1. Källor: Skolverket (Lgr22),
   Sveriges geologiska undersökning (SGU), SMHI och läroböcker i geografi åk 4–6.
   Scenerna ritas i kod (SVG) – inga bildfiler. */

(function () {
  'use strict';

  /* ---------- ritprimitiver ---------- */
  function sky(moln) {
    var s = '<rect x="0" y="0" width="1000" height="520" fill="#EAF3FB"/>';
    s += '<circle cx="120" cy="90" r="46" fill="#F6D98A"/>';
    if (moln) s += '<ellipse cx="700" cy="80" rx="70" ry="26" fill="#fff" opacity=".8"/><ellipse cx="760" cy="86" rx="50" ry="20" fill="#fff" opacity=".8"/>';
    return s;
  }
  function mark(y, farg) { return '<rect x="0" y="' + y + '" width="1000" height="' + (520 - y) + '" fill="' + farg + '"/>'; }
  function pil(x1, y1, x2, y2, farg, w) {
    farg = farg || '#B45309'; w = w || 10;
    var a = Math.atan2(y2 - y1, x2 - x1), L = 22;
    var hx = x2 - L * Math.cos(a), hy = y2 - L * Math.sin(a);
    var p1 = x2 + ',' + y2;
    var p2 = (hx + L * 0.6 * Math.sin(a)) + ',' + (hy - L * 0.6 * Math.cos(a));
    var p3 = (hx - L * 0.6 * Math.sin(a)) + ',' + (hy + L * 0.6 * Math.cos(a));
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + hx + '" y2="' + hy + '" stroke="' + farg + '" stroke-width="' + w + '" stroke-linecap="round"/>' +
      '<polygon points="' + p1 + ' ' + p2 + ' ' + p3 + '" fill="' + farg + '"/>';
  }
  function berg(cx, cy, w, h, farg) {
    farg = farg || '#7C6A58';
    return '<polygon points="' + (cx - w) + ',' + cy + ' ' + cx + ',' + (cy - h) + ' ' + (cx + w) + ',' + cy + '" fill="' + farg + '"/>';
  }
  function bergKedja(cy, farg) {
    var s = '', xs = [180, 330, 470, 620, 770];
    var hs = [120, 175, 210, 170, 130];
    for (var i = 0; i < xs.length; i++) s += berg(xs[i], cy, 120, hs[i], farg || '#8A7A66');
    return s;
  }
  function vatten(y, h, farg) { return '<rect x="0" y="' + y + '" width="1000" height="' + h + '" fill="' + (farg || '#7FB4D6') + '"/>'; }

  /* ---------- scener ---------- */
  var SCENER = {
    /* Nivå 1 – endogena processer */
    krock: function () {
      var s = sky(true) + mark(330, '#C8B89A');
      s += '<polygon points="0,330 460,330 460,430 0,430" fill="#9A8A72"/>';
      s += '<polygon points="540,330 1000,330 1000,430 540,430" fill="#9A8A72"/>';
      s += bergKedja(330, '#8A7A66');
      s += pil(180, 250, 380, 250) + pil(820, 250, 620, 250);
      s += '<text x="500" y="470" text-anchor="middle" font-size="26" fill="#5C5344">två plattor möts</text>';
      return s;
    },
    isar: function () {
      var s = sky(true) + mark(330, '#C8B89A');
      s += '<rect x="0" y="330" width="420" height="100" fill="#9A8A72"/>';
      s += '<rect x="580" y="330" width="420" height="100" fill="#9A8A72"/>';
      s += '<polygon points="420,330 500,180 580,330" fill="#E4572E"/>';
      s += '<polygon points="455,330 500,240 545,330" fill="#F6A02A"/>';
      s += '<ellipse cx="500" cy="150" rx="26" ry="14" fill="#8C8C8C" opacity=".7"/><ellipse cx="540" cy="120" rx="20" ry="11" fill="#8C8C8C" opacity=".6"/>';
      s += pil(360, 280, 220, 280) + pil(640, 280, 780, 280);
      s += '<text x="500" y="470" text-anchor="middle" font-size="26" fill="#5C5344">plattorna glider isär</text>';
      return s;
    },
    forbi: function () {
      var s = sky(false) + mark(300, '#C8B89A');
      s += '<rect x="0" y="300" width="470" height="130" fill="#9A8A72"/>';
      s += '<rect x="530" y="300" width="470" height="130" fill="#9A8A72"/>';
      for (var i = 0; i < 5; i++) s += '<line x1="' + (505) + '" y1="' + (315 + i * 22) + '" x2="' + (495) + '" y2="' + (325 + i * 22) + '" stroke="#6E6758" stroke-width="3"/>';
      s += pil(300, 250, 300, 130, '#B45309') + pil(700, 130, 700, 250, '#B45309');
      s += '<path d="M470 200 l30 -22 l-30 -22 l30 -22" fill="none" stroke="#B45309" stroke-width="7"/>';
      s += '<text x="500" y="470" text-anchor="middle" font-size="26" fill="#5C5344">plattorna glider förbi varandra</text>';
      return s;
    },
    havsgrav: function () {
      var s = sky(false);
      s += vatten(300, 220, '#7FB4D6');
      s += '<polygon points="560,300 1000,300 1000,430 560,430" fill="#9A8A72"/>';
      s += '<polygon points="560,300 700,300 660,430 560,430" fill="#8A7A66"/>';
      s += '<polygon points="560,300 760,300 640,420 540,420" fill="#7A6A56"/>';
      s += '<rect x="540" y="330" width="70" height="120" fill="#2E4A63"/>';
      s += pil(760, 210, 640, 320);
      s += '<text x="300" y="230" text-anchor="middle" font-size="26" fill="#fff">hav</text>';
      s += '<text x="850" y="270" text-anchor="middle" font-size="26" fill="#5C5344">kontinent</text>';
      return s;
    },
    vulkan: function () {
      var s = sky(true) + mark(330, '#C8B89A');
      s += '<polygon points="330,330 500,120 670,330" fill="#7A6A56"/>';
      s += '<polygon points="470,150 500,120 530,150 515,180 485,180" fill="#E4572E"/>';
      s += '<ellipse cx="500" cy="95" rx="30" ry="18" fill="#9AA0A6" opacity=".7"/><ellipse cx="545" cy="70" rx="24" ry="14" fill="#9AA0A6" opacity=".55"/>';
      s += '<polygon points="485,180 515,180 540,330 460,330" fill="#E4572E" opacity=".85"/>';
      s += '<text x="500" y="470" text-anchor="middle" font-size="26" fill="#5C5344">magma tränger upp</text>';
      return s;
    },

    /* Nivå 2 – exogena processer (nötning) */
    frost: function () {
      var s = sky(false) + mark(340, '#C8B89A');
      s += '<polygon points="300,340 500,150 700,340" fill="#8A7A66"/>';
      s += '<line x1="500" y1="150" x2="500" y2="300" stroke="#4A4238" stroke-width="6"/>';
      s += '<line x1="500" y1="220" x2="560" y2="270" stroke="#4A4238" stroke-width="5"/>';
      s += '<rect x="486" y="200" width="28" height="90" fill="#BFE3F5" opacity=".85"/>';
      s += '<text x="500" y="470" text-anchor="middle" font-size="26" fill="#5C5344">vatten fryser i sprickan</text>';
      return s;
    },
    flod: function () {
      var s = sky(false) + mark(250, '#C8B89A');
      s += '<polygon points="0,250 1000,250 1000,520 0,520" fill="#B9A886"/>';
      s += '<path d="M380 250 L420 520 L580 520 L620 250 Z" fill="#7FB4D6"/>';
      s += '<path d="M500 260 L500 510" stroke="#5E93B8" stroke-width="4" stroke-dasharray="16 14"/>';
      s += '<text x="500" y="470" text-anchor="middle" font-size="24" fill="#2E4A63">floden gräver</text>';
      return s;
    },
    vind: function () {
      var s = sky(false) + mark(340, '#D8C79C');
      s += '<polygon points="620,340 780,180 860,340" fill="#9A8A72"/>';
      for (var i = 0; i < 4; i++) s += '<line x1="' + (120 + i * 10) + '" y1="' + (220 + i * 34) + '" x2="' + (560 + i * 10) + '" y2="' + (200 + i * 34) + '" stroke="#BFA98A" stroke-width="6" stroke-linecap="round"/>';
      s += '<circle cx="470" cy="300" r="6" fill="#D8C79C"/><circle cx="520" cy="320" r="6" fill="#D8C79C"/><circle cx="560" cy="300" r="6" fill="#D8C79C"/>';
      s += '<text x="500" y="470" text-anchor="middle" font-size="26" fill="#5C5344">sand blåser mot klippan</text>';
      return s;
    },
    glaciar: function () {
      var s = sky(false) + mark(300, '#C8B89A');
      s += '<path d="M0 300 Q300 220 1000 300 L1000 430 L0 430 Z" fill="#DCEBF5"/>';
      s += '<path d="M0 300 Q300 220 1000 300" fill="none" stroke="#9CC0D8" stroke-width="5"/>';
      s += '<line x1="250" y1="255" x2="250" y2="330" stroke="#7FA8C4" stroke-width="4"/>';
      s += '<line x1="500" y1="245" x2="500" y2="330" stroke="#7FA8C4" stroke-width="4"/>';
      s += '<line x1="750" y1="255" x2="750" y2="330" stroke="#7FA8C4" stroke-width="4"/>';
      s += pil(300, 380, 700, 380, '#2E6FA3', 9);
      s += '<text x="500" y="475" text-anchor="middle" font-size="26" fill="#5C5344">glaciären rör sig framåt</text>';
      return s;
    },
    rot: function () {
      var s = sky(false) + mark(340, '#C8B89A');
      s += '<polygon points="320,340 520,160 720,340" fill="#8A7A66"/>';
      s += '<line x1="520" y1="170" x2="520" y2="330" stroke="#4A4238" stroke-width="7"/>';
      s += '<path d="M520 250 q40 -10 60 30" fill="none" stroke="#6B4A2A" stroke-width="9"/>';
      s += '<circle cx="560" cy="150" r="42" fill="#4E7A3A"/><circle cx="610" cy="180" r="34" fill="#5C8C46"/>';
      s += '<rect x="512" y="200" width="16" height="60" fill="#6B4A2A"/>';
      s += '<text x="500" y="470" text-anchor="middle" font-size="26" fill="#5C5344">en rot växer i sprickan</text>';
      return s;
    },

    /* Nivå 3 – vad krafterna lämnar efter sig */
    delta: function () {
      var s = sky(false) + mark(240, '#C8B89A');
      s += vatten(320, 200, '#7FB4D6');
      s += '<path d="M420 240 L470 520 L560 520 L610 240 Z" fill="#7FB4D6"/>';
      s += '<polygon points="470,340 610,340 560,470 520,470" fill="#D8C79C"/>';
      s += '<path d="M520 400 L360 500 M520 400 L700 500 M520 400 L520 520" stroke="#5E93B8" stroke-width="7" fill="none"/>';
      s += '<text x="500" y="300" text-anchor="middle" font-size="26" fill="#2E4A63">floden når havet</text>';
      return s;
    },
    sanddyn: function () {
      var s = sky(true) + mark(340, '#E0CF9E');
      s += '<path d="M0 520 Q250 300 520 520 Z" fill="#D8C079"/>';
      s += '<path d="M480 520 Q750 320 1000 520 Z" fill="#D8C079"/>';
      s += '<path d="M0 520 Q250 300 520 520" fill="none" stroke="#C2A95F" stroke-width="5"/>';
      s += pil(150, 250, 400, 250, '#B45309');
      for (var i = 0; i < 3; i++) s += '<circle cx="' + (300 + i * 40) + '" cy="' + (300 + i * 12) + '" r="5" fill="#C2A95F"/>';
      s += '<text x="500" y="470" text-anchor="middle" font-size="26" fill="#5C5344">vinden tappar fart</text>';
      return s;
    },
    rullsten: function () {
      var s = sky(false) + mark(280, '#C8B89A');
      s += vatten(300, 220, '#7FB4D6');
      s += '<ellipse cx="250" cy="420" rx="46" ry="30" fill="#9A8A72"/>';
      s += '<ellipse cx="470" cy="400" rx="40" ry="28" fill="#9A8A72"/>';
      s += '<polygon points="700,430 760,370 720,440 780,400" fill="#9A8A72"/>';
      s += '<polygon points="850,440 900,380 880,450 930,410" fill="#9A8A72"/>';
      s += pil(200, 340, 500, 340, '#2E6FA3', 8);
      s += '<text x="500" y="475" text-anchor="middle" font-size="26" fill="#5C5344">stenar rullar i floden</text>';
      return s;
    },
    moran: function () {
      var s = sky(false) + mark(320, '#C8B89A');
      s += '<path d="M0 320 Q200 240 460 300 L460 320 L0 320 Z" fill="#DCEBF5"/>';
      s += '<circle cx="520" cy="360" r="14" fill="#8A7A66"/><circle cx="560" cy="380" r="10" fill="#9A8A72"/>';
      s += '<circle cx="600" cy="350" r="18" fill="#7A6A56"/><circle cx="650" cy="385" r="12" fill="#8A7A66"/>';
      s += '<circle cx="700" cy="360" r="15" fill="#9A8A72"/><circle cx="750" cy="390" r="9" fill="#7A6A56"/>';
      s += '<circle cx="810" cy="365" r="16" fill="#8A7A66"/><circle cx="860" cy="395" r="11" fill="#9A8A72"/>';
      s += '<text x="640" y="470" text-anchor="middle" font-size="26" fill="#5C5344">glaciären smälter bort</text>';
      return s;
    },
    dal: function () {
      var s = sky(false) + mark(200, '#C8B89A');
      s += '<polygon points="0,200 320,200 480,520 0,520" fill="#8A7A66"/>';
      s += '<polygon points="1000,200 680,200 520,520 1000,520" fill="#8A7A66"/>';
      s += '<path d="M480 520 Q500 360 500 200 L500 200 Q500 360 520 520 Z" fill="#B9A886"/>';
      s += '<text x="500" y="150" text-anchor="middle" font-size="26" fill="#5C5344">en djup dal med branta sidor</text>';
      return s;
    }
  };

  /* ---------- uppgifter ---------- */
  var UPPGIFTER = [
    /* Nivå 1 – endogena processer: plattgränser och vad de bildar */
    { niva: 1, scen: 'krock', fraga: 'Två plattor krockar med varandra. Vad bildas då?',
      ratt: 'En bergskedja', fel: ['En sanddyn', 'Ett floddelta'],
      forkl: 'När två plattor krockar pressas marken upp och en bergskedja bildas. Himalaya har uppstått så.' },
    { niva: 1, scen: 'isar', fraga: 'Två plattor glider isär. Vad händer i sprickan?',
      ratt: 'Magma stiger upp', fel: ['Vattnet fryser', 'Sanden blåser bort'],
      forkl: 'När plattorna glider isär öppnas en spricka och het magma stiger upp. Mittatlantiska ryggen har bildats så.' },
    { niva: 1, scen: 'forbi', fraga: 'Två plattor glider förbi varandra. Vad händer då?',
      ratt: 'Jordbävning', fel: ['En bergskedja bildas', 'Ett delta bildas'],
      forkl: 'När plattorna glider förbi varandra fastnar de, bygger upp spänning och släpper plötsligt – då skakar marken. Det är en jordbävning.' },
    { niva: 1, scen: 'havsgrav', fraga: 'En havsplatta glider in under en kontinentalplatta. Vad bildas?',
      ratt: 'En djuphavsgrav', fel: ['En sanddyn', 'Ett floddelta'],
      forkl: 'Där havsplattan böjer sig ned under kontinenten bildas en djup djuphavsgrav, till exempel Marianergraven.' },
    { niva: 1, scen: 'vulkan', fraga: 'Hett magma tränger upp genom en spricka i marken. Vad bildas?',
      ratt: 'En vulkan', fel: ['En glaciär', 'Ett delta'],
      forkl: 'När magma tränger upp genom en spricka byggs ett berg upp av lava och aska – en vulkan.' },

    /* Nivå 2 – exogena processer: krafter som nöter ned */
    { niva: 2, scen: 'frost', fraga: 'Vatten fryser i en spricka i berget. Vad gör frosten med berget?',
      ratt: 'Berget sprängs sönder', fel: ['Berget smälter', 'Berget blir högre'],
      forkl: 'Vatten tar större plats när det fryser. Isen pressar isär sprickan så att berget sprängs sönder – frostvittring.' },
    { niva: 2, scen: 'flod', fraga: 'En flod rinner utför i många år. Vad gör floden med marken?',
      ratt: 'Gräver ut en dal', fel: ['Bygger upp ett berg', 'Gör marken platt och torr'],
      forkl: 'Rinnande vatten nöter och gräver bort mark. Floden skär ut en dal – det kallas erosion.' },
    { niva: 2, scen: 'vind', fraga: 'Vind med sand blåser mot en klippa i många år. Vad händer?',
      ratt: 'Klippan slipas slät', fel: ['Klippan växer', 'Klippan blir våt'],
      forkl: 'Sandkornen som vinden bär med sig slipar klippan slät och rund. Det är vinderosion.' },
    { niva: 2, scen: 'glaciar', fraga: 'En glaciär rör sig långsamt över marken. Vad gör glaciären?',
      ratt: 'Skaver och slipar marken', fel: ['Bygger upp nya berg', 'Värmer upp marken'],
      forkl: 'Glaciärens is med sten i botten skaver mot marken och slipar den. Det är en mycket stark erosion.' },
    { niva: 2, scen: 'rot', fraga: 'En träds rot växer in i en spricka i berget. Vad händer?',
      ratt: 'Roten spränger berget', fel: ['Roten lagar berget', 'Roten smälter berget'],
      forkl: 'Roten pressar isär sprickan när den växer och spränger loss bitar av berget – biologisk vittring.' },

    /* Nivå 3 – vad krafterna lämnar efter sig: avlagring och landformer */
    { niva: 3, scen: 'delta', fraga: 'En flod når havet och tappar fart. Vad bildas?',
      ratt: 'Ett delta av sand och lera', fel: ['En bergskedja', 'En djuphavsgrav'],
      forkl: 'När floden saktar in sjunker sand och lera till botten och bygger upp ett delta – avlagring.' },
    { niva: 3, scen: 'sanddyn', fraga: 'Vinden tappar fart och sanden lägger sig. Vad bildas?',
      ratt: 'En sanddyn', fel: ['En djuphavsgrav', 'En bergskedja'],
      forkl: 'När vinden tappar fart faller sanden ned och bildar en sanddyn. Sanden har lagrats – avlagring.' },
    { niva: 3, scen: 'rullsten', fraga: 'Stenar rullar länge fram och tillbaka i en flod. Vad händer med dem?',
      ratt: 'De blir runda och släta', fel: ['De blir vassa och kantiga', 'De försvinner helt'],
      forkl: 'Stenar som rullar mot varandra nöts ned och blir runda och släta. Det ser du på stenar i en flodbädd.' },
    { niva: 3, scen: 'moran', fraga: 'En glaciär smälter och lämnar kvar grus och sten. Vad kallas det?',
      ratt: 'Morän', fel: ['Lava', 'Delta'],
      forkl: 'Grus och sten som en glaciär har fört med sig och lämnat kvar kallas morän. Mycket av Sveriges mark är morän.' },
    { niva: 3, scen: 'dal', fraga: 'En djup dal med branta sidor har grävts ut. Vilken kraft har gjort det?',
      ratt: 'En glaciär', fel: ['Vinden', 'En flod'],
      forkl: 'En glaciär skär ut en dal med branta, jämna sidor och en flat botten. En flod gräver i stället en smalare V-dal.' }
  ];

  /* ---------- fraser appen säger ---------- */
  var FRASER = {
    niva: [
      'Nivå ett. Jordens inre krafter. Titta på bilden och välj det som stämmer.',
      'Nivå två. Krafter som nöter ned. Titta på bilden och välj det som stämmer.',
      'Nivå tre. Vad krafterna lämnar efter sig. Titta på bilden och välj det som stämmer.'
    ],
    fel1: 'Inte riktigt. Titta på bilden en gång till och försök igen.',
    fel2: 'Titta på kortet som pulserar. Där står svaret.',
    klarniva: 'Nivån är klar. Bra jobbat!',
    klar: 'Alla nivåer är klara. Vilken geolog du är!',
    start: 'Plattorna. Jordens krafter formar landskapet. Titta på bilden och tryck på det som stämmer.'
  };

  function ritaScen(u) {
    var f = SCENER[u.scen];
    return f ? f() : sky(false);
  }

  /* Alla repliker appen säger, exakt som app.js säger dem. */
  function allaMeningar() {
    var ut = [], sedda = {};
    function l(f) { if (f && !sedda[f]) { sedda[f] = 1; ut.push({ text: f, röst: 'sv' }); } }
    l(FRASER.start);
    FRASER.niva.forEach(l);
    UPPGIFTER.forEach(function (u) { l(u.fraga); l(u.forkl); });
    l(FRASER.fel1); l(FRASER.fel2); l(FRASER.klarniva); l(FRASER.klar);
    return ut;
  }

  window.DL = {
    UPPGIFTER: UPPGIFTER, FRASER: FRASER, ritaScen: ritaScen,
    allaMeningar: allaMeningar, SCENER: SCENER,
    antalUppgifter: UPPGIFTER.length
  };
})();
