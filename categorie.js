// Ribello: the ONE list of categories, used everywhere (search, uploads, interests in the profile).
// 18 categories taken from the main ones of eBay, adapted to a flea market. "Altri oggetti" catches the rest.
// [key, emoji, name, short name for the small buttons, words that point to it (for interests and guesses)]
window.RIBELLO_CATS = [
  ['libri', '📚', 'Libri e riviste', 'Libri', /libr|romanz|letter|giall|poesi|saggi|rivist/],
  ['fumetti', '🦸', 'Fumetti', 'Fumetti', /fumett|manga|comic|topolino|tex\b|dylan/],
  ['dischi', '💿', 'Musica (vinili, CD, musicassette)', 'Musica', /disc|vinil|\bcd\b|music|jazz|rock|\blp\b|cassett/],
  ['film', '🎬', 'Film e DVD', 'Film e DVD', /film|dvd|vhs|cinema|blu-?ray/],
  ['videogiochi', '🎮', 'Videogiochi e console', 'Videogiochi', /videog|console|nintendo|playstation|xbox|sega|gameboy/],
  ['giochi', '🧸', 'Giocattoli e giochi', 'Giocattoli', /giocatt|gioc|lego|puzzle|bambol|peluche|modellin/],
  ['abbigliamento', '👕', 'Abbigliamento e accessori', 'Abbigliamento', /abbigl|vestit|moda|scarp|borse|giacc|cappott/],
  ['bambini', '🍼', 'Bambini e premaman', 'Bambini', /bambin|neonat|premaman|passeggin|culla/],
  ['casa', '🛋️', 'Arredamento e casa', 'Arredamento', /casa|lampad|arred|design|ceramic|vetr|mobil|divan|sedi|tavol/],
  ['elettrodomestici', '🧺', 'Elettrodomestici', 'Elettrodomestici', /elettrodom|lavatric|frigo|forno|aspirapolv|frullat/],
  ['elettronica', '📺', 'Elettronica, TV e audio', 'Elettronica', /elettron|\btv\b|televis|radio|hi-?fi|stereo|computer|cuffi/],
  ['fotografia', '📷', 'Fotografia', 'Fotografia', /fotograf|fotocamer|obiettiv|reflex|polaroid/],
  ['strumenti', '🎸', 'Strumenti musicali', 'Strumenti', /strument|chitarr|pianofort|tastier|batteri|violin|fisarmonic/],
  ['antiquariato', '🏺', 'Antiquariato e arte', 'Antiquariato', /antic|antiquar|modernariato|quadr|dipint|stamp|arte\b/],
  ['collezionismo', '🪙', 'Collezionismo (monete, francobolli, figurine)', 'Collezionismo', /collez|monet|francob|figurin|cartolin|numismat/],
  ['gioielli', '💍', 'Gioielli e orologi', 'Gioielli', /gioiell|orolog|anell|collan|bracciale|orecchin/],
  ['sport', '🚲', 'Sport, bici e tempo libero', 'Sport', /sport|bici|cicl|\bsci\b|pesca|calcio|tennis|campegg|palestr/],
  ['altro', '📦', 'Altri oggetti', 'Altri oggetti', /$^/]
];
// key -> [emoji, name]; old names of categories still found on older pieces
window.RIBELLO_CAT = Object.fromEntries(window.RIBELLO_CATS.map(c => [c[0], [c[1], c[2], c[3]]]));
// the categories in three columns of six (search boxes): reading down each column
window.RIBELLO_COLUMNS = [
  ['libri', 'fumetti', 'dischi', 'film', 'videogiochi', 'giochi'],
  ['antiquariato', 'collezionismo', 'gioielli', 'elettrodomestici', 'elettronica', 'bambini'],
  ['abbigliamento', 'casa', 'fotografia', 'sport', 'strumenti', 'altro']
];
// buttons for a 3-column grid (CSS grid with grid-auto-flow: column and 6 rows)
window.ribelloCatButtons = cls => window.RIBELLO_COLUMNS.flat().map(k => '<button type="button" class="' + cls + '" data-cat="' + k + '">' + window.RIBELLO_CAT[k][2] + '</button>').join('');
