// Ribello: the ONE list of categories, used everywhere (search, uploads, interests in the profile).
// 18 categories taken from the main ones of eBay, adapted to a flea market. "Altri oggetti" catches the rest.
// [key, emoji, name, short name for the small buttons, words that point to it (for interests and guesses)]
window.RIBELLO_CATS = [
  ['libri', '📚', 'Libri e riviste', 'Libri', /libr|romanz|letter|giall|poesi|saggi|rivist/],
  ['fumetti', '🦸', 'Fumetti', 'Fumetti', /fumett|manga|comic|topolino|tex\b|dylan/],
  ['dischi', '💿', 'Musica e strumenti musicali', 'Musica', /disc|vinil|\bcd\b|music|jazz|rock|\blp\b|cassett|strument|chitarr|pianofort|tastier|batteri|violin|fisarmonic/],
  ['film', '🎬', 'Film e DVD', 'Film e DVD', /film|dvd|vhs|cinema|blu-?ray/],
  ['videogiochi', '🎮', 'Videogiochi e console', 'Videogiochi', /videog|console|nintendo|playstation|xbox|sega|gameboy/],
  ['giochi', '🧸', 'Giocattoli e giochi', 'Giocattoli', /giocatt|gioc|lego|puzzle|bambol|peluche|modellin/],
  ['abbigliamento', '👕', 'Abbigliamento e accessori', 'Abbigliamento', /abbigl|vestit|moda|scarp|borse|giacc|cappott/],
  ['bambini', '🍼', 'Bambini e premaman', 'Bambini', /bambin|neonat|premaman|passeggin|culla/],
  ['casa', '🛋️', 'Arredamento e casa', 'Arredamento', /casa|lampad|arred|design|ceramic|vetr|mobil|divan|sedi|tavol/],
  ['elettrodomestici', '🧺', 'Elettrodomestici', 'Elettrodomestici', /elettrodom|lavatric|frigo|forno|aspirapolv|frullat/],
  ['elettronica', '📺', 'Elettronica, TV e audio', 'Elettronica', /elettron|\btv\b|televis|radio|hi-?fi|stereo|computer|cuffi/],
  ['fotografia', '📷', 'Fotografia', 'Fotografia', /fotograf|fotocamer|obiettiv|reflex|polaroid/],
  ['antiquariato', '🏺', 'Antiquariato e arte', 'Antiquariato', /antic|antiquar|modernariato|quadr|dipint|stamp|arte\b/],
  ['collezionismo', '🪙', 'Collezionismo (monete, francobolli, figurine)', 'Collezionismo', /collez|monet|francob|figurin|cartolin|numismat/],
  ['gioielli', '💍', 'Gioielli e orologi', 'Gioielli', /gioiell|orolog|anell|collan|bracciale|orecchin/],
  ['hobby', '🛠️', 'Hobby e fai da te', 'Fai da te', /hobby|fai da te|diy|attrezz|utensil|trapan|cacciavit|bricolage|cucit|uncinett|modellism|giardinagg/],
  ['sport', '🚲', 'Sport, bici e tempo libero', 'Sport', /sport|bici|cicl|\bsci\b|pesca|calcio|tennis|campegg|palestr/],
  ['altro', '📦', 'ALTRO', 'ALTRO', /$^/]
];
// key -> [emoji, name]; old names of categories still found on older pieces
window.RIBELLO_CAT = Object.fromEntries(window.RIBELLO_CATS.map(c => [c[0], [c[1], c[2], c[3]]]));
window.RIBELLO_CAT.strumenti = ['🎸', 'Strumenti musicali', 'Strumenti'];     // now inside Musica: kept only for older pieces
// the categories in three columns of seven (search boxes): reading down each column
window.RIBELLO_COLUMNS = [
  ['libri', 'dischi', 'fumetti', 'film', 'videogiochi', 'giochi', 'bambini'],
  ['antiquariato', 'collezionismo', 'casa', 'elettrodomestici', 'elettronica', 'fotografia'],
  ['abbigliamento', 'hobby', 'sport', 'gioielli', 'altro']
];
// buttons for a 3-column grid (CSS grid with grid-auto-flow: column and 7 rows)
// the same grid everywhere: each category always in its own column (left: libri, fumetti, musica…; right: abbigliamento, fai da te, sport…)
window.ribelloCatGrid = (cell, off, cols) => {     // cols: a different layout for one place (e.g. big objects)
  let c = (cols || window.RIBELLO_COLUMNS).map(col => col.filter(k => !(off || []).includes(k)));
  // some left out: the columns are balanced again, in the same order (17 → 6 · 6 · 5), so they end level
  if ((off || []).length) {
    const all = c.flat(), n = all.length, per = [0, 1, 2].map(i => Math.floor(n / 3) + (i < n % 3 ? 1 : 0));
    let at = 0; c = per.map(m => all.slice(at, at += m));
  }
  return c.map(col => { const a = col.map(cell); while (a.length < 7) a.push('<span class="catgap"></span>'); return a.join(''); }).join('');
};
window.ribelloCatButtons = (cls, off) => window.ribelloCatGrid(k => '<button type="button" class="' + cls + '" data-cat="' + k + '">' + window.RIBELLO_CAT[k][2] + '</button>', off);

// sub-categories: chosen under a category (profile «In cosa sei esperto?»; later also search and upload)
window.RIBELLO_SUBS = {
  libri: ['Gialli', 'Narrativa', 'Saggi', 'Libri antichi', 'Ragazzi', 'Cucina', 'Viaggi'],
  fumetti: ['Bonelli', 'Disney', 'Manga', 'Supereroi', 'Albi rari'],
  dischi: ['Vinili', 'CD', 'Musicassette', 'DVD', 'VHS', 'Strumenti musicali'],
  film: ['DVD', 'Blu-ray', 'VHS', 'Locandine'],
  videogiochi: ['Retro gaming', 'Console', 'Nintendo', 'PlayStation', 'Giochi su cartuccia'],
  giochi: ['Giochi da tavolo', 'Lego', 'Modellismo', 'Trenini', 'Bambole'],
  abbigliamento: ['Vestiti', 'Pantaloni', 'Gonne', 'Magliette', 'Camicie', 'Maglioni', 'Giacche e cappotti', 'Scarpe', 'Borse', 'Accessori'],
  bambini: ['Vestiti', 'Passeggini', 'Giochi', 'Libri per bambini'],
  casa: ['Mobili', 'Sedie e tavoli', 'Cucine', 'Lampade', 'Ceramiche', 'Quadri', 'Tappeti', 'Oggettistica'],
  elettrodomestici: ['Cucina', 'Macchine da caffè', 'Macchine da cucire', 'Piccoli elettrodomestici'],
  elettronica: ["Radio d'epoca", 'Hi-fi', 'Telefoni', 'Computer', 'TV'],
  fotografia: ['Pellicola', 'Obiettivi', 'Digitali', 'Cineprese'],
  antiquariato: ['Mobili antichi', 'Argenteria', 'Dipinti', 'Stampe', 'Orologi'],
  collezionismo: ['Monete', 'Francobolli', 'Figurine', 'Cartoline antiche', 'Banconote', 'Militaria'],
  gioielli: ['Orologi', 'Bigiotteria', 'Oro e argento', 'Vintage'],
  hobby: ['Attrezzi', 'Utensili elettrici', 'Giardinaggio', 'Cucito e maglia', 'Modellismo', 'Bricolage'],
  sport: ['Bici', 'Calcio', 'Montagna', 'Pesca', 'Palestra']
};

// suggestions while typing: «orologi» → Gioielli › Orologi, Antiquariato › Orologi; «quadro» → Arredamento › Quadri
// returns up to 4 [categoryKey, subName or ''] — words are compared by their start (quadro ~ quadri)
window.ribelloSuggest = text => {
  const plain = t => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const stem = w => w.length > 5 ? w.slice(0, -2) : w.length > 3 ? w.slice(0, -1) : w;
  const raw = plain(text).split(/[^a-z0-9]+/).filter(w => w.length >= 3);
  const words = raw.map(stem);
  if (!words.length) return [];
  // the position of the first word of the text that matches the name (-1: none): «quadro antico» → Quadri before Libri antichi
  // a word still being typed («orol») matches the start of a name («Orologi») and comes first
  const at = name => { const full = plain(name).split(/\s+/).filter(n => n.length >= 3), ns = full.map(stem);
    const pre = raw.findIndex(w => w.length >= 4 && full.some(n => n.startsWith(w)));     // short words («con», «per») do not count
    if (pre >= 0) return pre;
    const i = words.findIndex(w => ns.some(n => n === w || (n.length >= 4 && w.length >= 4 && (n.startsWith(w) || w.startsWith(n)))));
    return i >= 0 ? i + 0.25 : -1; };
  const out = [];
  Object.entries(window.RIBELLO_SUBS || {}).forEach(([k, list]) => list.forEach(n => { const p = at(n); if (p >= 0) out.push([k, n, p]); }));
  // musical instruments are inside Musica: «chitarra», «pianoforte»… → Musica › Strumenti musicali
  const inst = raw.findIndex(w => /^(strument|chitarr|pianofort|piano$|tastier|batteri|violin|fisarmonic|flaut|sassofon|tromb|clarinett|basso$|amplificator|ukulel|mandolin|armonic)/.test(w));
  if (inst >= 0) out.push(['dischi', 'Strumenti musicali', inst]);
  window.RIBELLO_CATS.forEach(c => { const p = at(c[3]); if (c[0] !== 'altro' && p >= 0 && !out.some(x => x[0] === c[0])) out.push([c[0], '', p + 0.5]); });
  // if some names start with what is typed, keep only those («orol»: Orologi, not Oro e argento)
  const exact = out.filter(x => Number.isInteger(x[2]) || x[2] % 1 === 0.5);
  return (exact.length ? exact : out).sort((a, b) => a[2] - b[2]).slice(0, 4).map(x => [x[0], x[1]]);
};

// more choices for some categories, each one its own row and all usable together: Scarpe + Uomo + Vintage
// (in searches each row counts on its own: Scarpe AND Uomo AND Vintage)
window.RIBELLO_FACETS = { abbigliamento: [['per', ['Uomo', 'Donna', 'Bambino']], ['stile', ['Vintage', 'Elegante', 'Sportivo', 'Casual']]], casa: [['stile', ['Antico', 'Modernariato', 'Design', 'Moderno']]] };
window.RIBELLO_FOR = Object.fromEntries(Object.entries(window.RIBELLO_FACETS).map(([k, f]) => [k, f.flatMap(x => x[1])]));   // all the extra words of a category
// the specialties of a category, then each extra row with its title: ['Vestiti', …, '|per', 'Uomo', …, '|stile', 'Vintage', …]
window.ribelloSubList = k => ((window.RIBELLO_SUBS || {})[k] || []).concat(...((window.RIBELLO_FACETS || {})[k] || []).map(([l, v]) => ['|' + l].concat(v)));
