/* ═══════════════════════════════════════════════════
   AURUM Fine Dining — Menu Data
   Simulates a Firebase/dynamic menu system.
   In production, replace with Firestore fetch.
   ═══════════════════════════════════════════════════ */

const menuData = {
  starters: [
    { name: 'Sea Urchin Custard',      desc: 'Hokkaido uni, dashi, hazelnut oil',                        price: '$85'  },
    { name: 'Bluefin Tuna Tartare',    desc: 'Avocado, ponzu, micro shiso, sesame crisp',                price: '$75'  },
    { name: 'Foie Gras Torchon',       desc: 'Sauternes gel, toasted brioche, black cherry',             price: '$95'  },
    { name: 'White Asparagus Velouté', desc: 'Hollandaise foam, Périgord truffle, chive',                price: '$55'  },
    { name: 'Oyster Three Ways',       desc: 'Classic mignonette, kimchi granita, caviar',               price: '$65'  },
    { name: 'Burrata Classique',       desc: 'Heirloom tomato, basil oil, aged balsamic',                price: '$45'  },
  ],
  mains: [
    { name: 'A5 Wagyu Tenderloin',     desc: 'Black truffle jus, pomme purée, micro herbs',              price: '$185' },
    { name: 'Dover Sole Meunière',     desc: 'Capers, lemon, clarified butter, parsley',                 price: '$145' },
    { name: 'Duck Confit Royale',      desc: 'Cherry gastrique, foie gras, hazelnut',                    price: '$120' },
    { name: 'Truffle Risotto',         desc: 'Carnaroli, aged Parmigiano, summer truffle',               price: '$95'  },
    { name: 'Rack of Lamb',            desc: "Herb crust, ratatouille, jus d'agneau",                    price: '$135' },
    { name: 'Lobster Thermidor',       desc: 'Cognac cream, gruyère gratin, tarragon',                   price: '$165' },
  ],
  desserts: [
    { name: 'Chocolate Universe',      desc: 'Valrhona, passion fruit, praline, gold dust',              price: '$45'  },
    { name: 'Tarte Tatin',             desc: 'Caramelised apple, crème fraîche, calvados',               price: '$38'  },
    { name: 'Île Flottante',           desc: 'Floating meringue, crème anglaise, praline',               price: '$35'  },
    { name: 'Cheese Selection',        desc: 'Artisan cheeses, honey, quince, nuts',                     price: '$55'  },
    { name: 'Soufflé Grand Marnier',   desc: 'Please order at start of meal — 25 min',                   price: '$42'  },
    { name: 'Petit Fours',             desc: 'Assorted house confections, mignardises',                  price: '$28'  },
  ],
  wines: [
    { name: 'Château Margaux 2015',         desc: 'Margaux, Bordeaux — Full, complex, elegant',          price: '$480' },
    { name: 'Dom Pérignon 2010',            desc: 'Champagne — Prestige cuvée, toasty finish',           price: '$320' },
    { name: 'Puligny-Montrachet 1er Cru',   desc: 'Burgundy — Mineral, precise, long finish',            price: '$195' },
    { name: 'Barolo Brunate 2017',          desc: 'Piedmont — Nebbiolo, rose, tar, leather',             price: '$245' },
    { name: "Château d'Yquem 2016",         desc: 'Sauternes — Dessert, liquid gold, complex',           price: '$380' },
    { name: "Sommelier's Pairing",          desc: 'Per-course selection by Isabelle Fontaine',           price: '$195' },
  ],
};

// ── Tonight's reservations (in production: Firestore query) ──
const reservations = [
  { guest: 'James Holloway',      time: '6:30 PM', guests: 4, exp: 'Tasting Menu',   status: 'Confirmed' },
  { guest: 'Sarah Whitmore',      time: '7:00 PM', guests: 2, exp: 'À La Carte',     status: 'Confirmed' },
  { guest: 'Marie-Claire Dupont', time: '7:30 PM', guests: 6, exp: 'Private Dining', status: 'Confirmed' },
  { guest: 'Robert Chen',         time: '8:00 PM', guests: 2, exp: "Chef's Table",   status: 'Pending'   },
  { guest: 'Victoria Ashworth',   time: '8:30 PM', guests: 4, exp: 'Tasting Menu',   status: 'Confirmed' },
];
