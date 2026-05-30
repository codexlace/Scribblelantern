const CACHE_VERSION = 'scribble-lantern-v1.0.0';

const prompts = [
  {
    title: 'Pocket Library Ghost', mode: 'Ghostlings', mood: 'A shy sheet-spirit trying to read a book larger than its emotional capacity.', startShape: 'soft jellybean blob', practiceFocus: 'prop attachment', faceZone: 'low third', propAnchor: 'book touches both arms', detailLimit: 'Keep only one book detail: page lines, bookmark, or tiny glasses.',
    steps: ['Draw one rounded jellybean ghost body.', 'Add two tiny blanket arms on the sides.', 'Place the face lower than feels normal.', 'Draw a small open book touching both arms.', 'Add one detail only, then stop before the ghost becomes a haunted craft drawer.'],
    layers: ['Layer 1: big body shape', 'Layer 2: face', 'Layer 3: book', 'Layer 4: one tiny detail'],
    redrawIdeas: ['Make the book too big.', 'Move the face even lower.', 'Tilt the ghost backward like the book is heavy.'],
    rescue: 'Keep ghost + book + one face. Remove shelves, candles, extra ghosts, and floating papers for now.',
    parts: {
      body: 'Use one soft blob first. Add the wavy bottom only after the body feels clear.', face: 'Low eyes make the ghost feel small, shy, and bookish.', arms: 'The arms should hug the prop. Tiny arms are enough.', prop: 'Make the book touch both arms so it feels held, not floating.', detail: 'One page line or bookmark gives flavor without clutter.', silhouette: 'The outline should read as ghost first, reader second.'
    }
  },
  {
    title: 'Teacup Ghost', mode: 'Ghostlings', mood: 'A vapor-soft ghost hiding inside a warm cup like it pays rent there.', startShape: 'short cup oval', practiceFocus: 'stacked shapes', faceZone: 'steam body center', propAnchor: 'ghost rises from cup rim', detailLimit: 'One cup mark only: stripe, dot, or tiny crack.',
    steps: ['Draw a small oval cup.', 'Add a curved cup body under it.', 'Float a soft ghost shape out of the rim.', 'Put the face in the ghost steam, not the cup.', 'Add one tiny handle and one cup detail.'],
    layers: ['Layer 1: cup', 'Layer 2: ghost steam', 'Layer 3: face', 'Layer 4: handle and tiny cup mark'],
    redrawIdeas: ['Make the cup huge and the ghost tiny.', 'Make the ghost sleepy.', 'Remove the handle and focus on the steam shape.'],
    rescue: 'Keep cup + ghost + one handle. Skip saucer, spoon, table, wallpaper, and extra steam curls.',
    parts: { body: 'Build the ghost as a steam blob, not a full sheet.', face: 'Place the face inside the steam so the cup stays a prop.', arms: 'No arms needed unless the ghost is waving.', prop: 'The cup rim is the anchor. Let the ghost emerge from it.', detail: 'A single stripe can make the cup feel designed.', silhouette: 'Cup below, ghost above. Two clear stacked forms.' }
  },
  {
    title: 'Candle Wick Spirit', mode: 'Ghostlings', mood: 'A tiny candle flame pretending to be brave in a very drafty room.', startShape: 'short tube plus teardrop', practiceFocus: 'simple stacked character', faceZone: 'wax body middle', propAnchor: 'flame sits on top center', detailLimit: 'One wax drip only.',
    steps: ['Draw a short rounded candle tube.', 'Add a little teardrop flame on top.', 'Place the face on the wax body.', 'Add one drooping wax drip.', 'Keep the flame simple and centered.'],
    layers: ['Layer 1: candle tube', 'Layer 2: flame', 'Layer 3: face', 'Layer 4: wax drip'],
    redrawIdeas: ['Make the flame nervous.', 'Make the candle leaning.', 'Draw it with only tube, flame, and eyes.'],
    rescue: 'Keep candle + flame + one drip. Remove smoke, holder, table, moon, and background.',
    parts: { body: 'The candle is a rounded tube. Do not overdraw wax yet.', face: 'Put the face on the candle body for readability.', arms: 'Skip arms first. Add them only on a redraw.', prop: 'The flame is the character crown, centered and simple.', detail: 'One wax drip is enough to say candle.', silhouette: 'Tube plus flame should be readable from far away.' }
  },
  {
    title: 'Blanket Phantom', mode: 'Ghostlings', mood: 'A square little haunt with the social confidence of a folded napkin.', startShape: 'rounded square sheet', practiceFocus: 'simple silhouette', faceZone: 'upper-middle', propAnchor: 'corners become hands', detailLimit: 'No props. Focus on the sheet corners.',
    steps: ['Draw a rounded square.', 'Pull the lower edge into two soft points.', 'Use the side corners as little hands.', 'Add a tiny nervous face.', 'Add one fold line near the top.'],
    layers: ['Layer 1: square sheet', 'Layer 2: bottom points', 'Layer 3: face', 'Layer 4: one fold line'],
    redrawIdeas: ['Make it flatter.', 'Make one corner wave.', 'Use only three shapes.'],
    rescue: 'Keep sheet + face + one fold. Remove extra folds, props, floor shadows, and patterns.',
    parts: { body: 'Think rounded square, not complicated fabric.', face: 'A tiny face leaves room for the blanket shape.', arms: 'Corners can act like hands without drawing arms.', prop: 'No prop needed. The sheet is the whole joke.', detail: 'One fold line explains the fabric.', silhouette: 'The squarish shape is what makes this one different from a normal ghost.' }
  },
  {
    title: 'Book With Little Feet', mode: 'Bookish Beasts', mood: 'A closed book scuttling away from responsibility on tiny loaf-feet.', startShape: 'rounded rectangle', practiceFocus: 'object character', faceZone: 'front cover lower third', propAnchor: 'feet attach under cover', detailLimit: 'One cover symbol only.',
    steps: ['Draw a rounded rectangle book cover.', 'Add a thin page block line on one side.', 'Place a small face low on the cover.', 'Attach two tiny feet under the book.', 'Add one simple cover symbol.'],
    layers: ['Layer 1: book cover', 'Layer 2: page edge', 'Layer 3: face', 'Layer 4: feet and symbol'],
    redrawIdeas: ['Make the feet too tiny.', 'Make the book leaning forward.', 'Replace the symbol with a moon.'],
    rescue: 'Keep book + feet + one symbol. Remove title text, many page lines, bookmark, and background stack.',
    parts: { body: 'The book body is just a rounded rectangle.', face: 'A low face makes the book feel shy and alive.', arms: 'No arms yet. Feet are the character detail.', prop: 'The feet must touch the bottom edge, not float below.', detail: 'One cover symbol beats a whole readable title.', silhouette: 'A rectangle with tiny feet should read instantly.' }
  },
  {
    title: 'Envelope Spirit', mode: 'Bookish Beasts', mood: 'A little message-creature holding dramatic news it cannot emotionally process.', startShape: 'rectangle with triangle flap', practiceFocus: 'turning an object into a face', faceZone: 'inside flap', propAnchor: 'arms grow from side edges', detailLimit: 'One stamp or one seal, not both.',
    steps: ['Draw a soft rectangle.', 'Add a triangle flap across the front.', 'Place the face inside or just under the flap.', 'Add tiny side arms.', 'Add one stamp or seal.'],
    layers: ['Layer 1: envelope rectangle', 'Layer 2: flap', 'Layer 3: face', 'Layer 4: arms and stamp'],
    redrawIdeas: ['Make the flap look like a worried mouth.', 'Tilt the envelope.', 'Make the stamp enormous.'],
    rescue: 'Keep envelope + face + one stamp. Remove letters, mailbox, wings, extra stickers, and confetti.',
    parts: { body: 'The rectangle is the anchor. Keep it soft, not perfectly stiff.', face: 'The flap can frame the expression.', arms: 'Attach arms at the side edges like paper tabs.', prop: 'The stamp is the prop detail, even though it sits on the body.', detail: 'One stamp creates scale and personality.', silhouette: 'Rectangle plus triangle flap is the readable object language.' }
  },
  {
    title: 'Bookmark Fairy', mode: 'Bookish Beasts', mood: 'A long paper sprite who believes dangling ribbons are a personality.', startShape: 'long rounded rectangle', practiceFocus: 'thin silhouette', faceZone: 'top third', propAnchor: 'ribbon tail attaches at bottom', detailLimit: 'No wings on first try. Ribbon only.',
    steps: ['Draw a long rounded rectangle.', 'Add a small face near the top.', 'Add a ribbon tail from the bottom.', 'Give the body one tiny pattern.', 'Bend the whole shape slightly to show movement.'],
    layers: ['Layer 1: bookmark body', 'Layer 2: face', 'Layer 3: ribbon', 'Layer 4: one pattern'],
    redrawIdeas: ['Make it curling midair.', 'Add wings only on redraw.', 'Make the ribbon too dramatic.'],
    rescue: 'Keep bookmark + ribbon + one pattern. Remove wings, wand, glitter cloud, and book background.',
    parts: { body: 'Use a long simple shape. Thin characters need clean proportions.', face: 'Top-third face leaves the body feeling bookmark-like.', arms: 'Skip arms until the silhouette is readable.', prop: 'The ribbon must attach at the bottom center.', detail: 'One pattern stripe is enough.', silhouette: 'Long and narrow is the point. Protect that shape.' }
  },
  {
    title: 'Pencil Kid', mode: 'Bookish Beasts', mood: 'A stubby pencil child with graphite thoughts and pointy opinions.', startShape: 'short tube with triangle cap', practiceFocus: 'basic construction', faceZone: 'wood body center', propAnchor: 'eraser or point defines top/bottom', detailLimit: 'One band line only.',
    steps: ['Draw a short tube.', 'Add a triangle pencil point.', 'Add a small eraser cap on the other end.', 'Put the face on the pencil body.', 'Add one band line near the eraser.'],
    layers: ['Layer 1: tube body', 'Layer 2: point and eraser', 'Layer 3: face', 'Layer 4: band line'],
    redrawIdeas: ['Make the pencil shorter.', 'Make the point too large.', 'Draw it sleepy with droopy eyes.'],
    rescue: 'Keep pencil + face + one band. Remove hands, notebook, shavings, text, and desk.',
    parts: { body: 'The tube carries the character. Keep the ends clear.', face: 'The face belongs on the main colored body.', arms: 'Tiny arms can come from the tube sides, but skip them first.', prop: 'The point and eraser are built-in props.', detail: 'One band line says pencil without clutter.', silhouette: 'Tube plus triangle point must stay obvious.' }
  },
  {
    title: 'Sleepy Moon With Shoes', mode: 'Mooncrumbs', mood: 'A crescent moon who got dressed only from the ankles down.', startShape: 'crescent banana shape', practiceFocus: 'curved silhouette', faceZone: 'inner curve', propAnchor: 'shoes attach to lower tips', detailLimit: 'No stars around it yet.',
    steps: ['Draw a soft crescent.', 'Put the sleepy face along the inner curve.', 'Add two tiny shoes to the lower points.', 'Round the tips so they feel friendly.', 'Stop before adding a sky.'],
    layers: ['Layer 1: crescent', 'Layer 2: face', 'Layer 3: shoes', 'Layer 4: tiny cheek marks'],
    redrawIdeas: ['Make the shoes comically tiny.', 'Make the crescent thicker.', 'Make the moon standing crooked.'],
    rescue: 'Keep moon + shoes + sleepy face. Remove stars, clouds, night sky, hat, and scarf.',
    parts: { body: 'Draw the crescent as one banana-like curve first.', face: 'The inner curve is a natural face nest.', arms: 'No arms needed. The shoes are the gag.', prop: 'Shoes must attach to the lower crescent tips.', detail: 'Tiny cheek marks are enough.', silhouette: 'The crescent outline must remain clean and recognizable.' }
  },
  {
    title: 'Comet Crumb', mode: 'Mooncrumbs', mood: 'A tiny space pebble zooming through life with crumbly confidence.', startShape: 'round pebble plus tail swoosh', practiceFocus: 'motion line', faceZone: 'front pebble', propAnchor: 'tail attaches behind body', detailLimit: 'One tail swoosh only.',
    steps: ['Draw a small uneven circle.', 'Add a face near the front edge.', 'Attach one curved tail behind it.', 'Add two tiny crumb dots on the body.', 'Angle the whole thing like it is moving.'],
    layers: ['Layer 1: pebble body', 'Layer 2: tail swoosh', 'Layer 3: face', 'Layer 4: crumb dots'],
    redrawIdeas: ['Make the tail huge.', 'Make the comet scared.', 'Draw it with no dots, only motion.'],
    rescue: 'Keep comet body + one tail + face. Remove planets, star trails, sparkles, and second tail.',
    parts: { body: 'The pebble should be simple and uneven.', face: 'Put the face on the front side, in the direction it travels.', arms: 'Skip arms. Motion is the personality.', prop: 'The tail attaches behind the body, like a scarf of speed.', detail: 'Two crumb dots give texture without noise.', silhouette: 'A dot with one swoosh reads as comet.' }
  },
  {
    title: 'Star Baby', mode: 'Mooncrumbs', mood: 'A soft star who has no idea it is technically luminous.', startShape: 'puffy five-point star', practiceFocus: 'rounded points', faceZone: 'center-low', propAnchor: 'tiny hands at side points', detailLimit: 'No extra sparkles on first try.',
    steps: ['Draw a five-point star with rounded points.', 'Soften every corner.', 'Place the face just below center.', 'Use side points as tiny hands.', 'Add one small blush or dot.'],
    layers: ['Layer 1: star silhouette', 'Layer 2: softened corners', 'Layer 3: face', 'Layer 4: one tiny detail'],
    redrawIdeas: ['Make one point droop.', 'Make the face tiny.', 'Make it look proud.'],
    rescue: 'Keep star + face + one tiny mark. Remove sparkles, clouds, wand, crown, and background.',
    parts: { body: 'Round the star points so it feels baby-soft.', face: 'A low center face adds charm.', arms: 'The side points already act like arms.', prop: 'No separate prop needed for the first version.', detail: 'One blush mark keeps it sweet without clutter.', silhouette: 'Five puffy points should read before any detail.' }
  },
  {
    title: 'Tiny Planet With Boots', mode: 'Mooncrumbs', mood: 'A round planet going somewhere important, probably three inches away.', startShape: 'circle with ring', practiceFocus: 'circle plus accessory', faceZone: 'lower planet body', propAnchor: 'boots under circle', detailLimit: 'One ring line, one boot shape repeated.',
    steps: ['Draw a round planet.', 'Add one ring behind and across the body.', 'Place the face low on the circle.', 'Attach two small boots underneath.', 'Keep surface marks to one dot.'],
    layers: ['Layer 1: planet circle', 'Layer 2: ring', 'Layer 3: face', 'Layer 4: boots and one dot'],
    redrawIdeas: ['Make the boots too chunky.', 'Make the ring tilted.', 'Make the planet very serious.'],
    rescue: 'Keep planet + ring + boots. Remove moons, stars, craters, scarf, and space background.',
    parts: { body: 'The circle is the planet. Draw it confidently, even if imperfect.', face: 'Low face leaves room for the ring.', arms: 'No arms yet. Boots give the character action.', prop: 'Boots attach directly under the circle.', detail: 'One crater dot is enough.', silhouette: 'Circle, ring, boots. That is the recipe.' }
  },
  {
    title: 'Wobbly Ink Blob', mode: 'Blob Friends', mood: 'A melted little thought with eyes and zero structural ambitions.', startShape: 'irregular puddle', practiceFocus: 'organic silhouette', faceZone: 'tiny face near bottom', propAnchor: 'one drip becomes foot', detailLimit: 'No props. Shape only.',
    steps: ['Draw an uneven puddle shape.', 'Make one drip longer like a tiny foot.', 'Place a tiny face near the bottom.', 'Add one shine mark near the top.', 'Leave the outline imperfect.'],
    layers: ['Layer 1: blob silhouette', 'Layer 2: face', 'Layer 3: shine mark', 'Layer 4: optional single drip'],
    redrawIdeas: ['Make it taller.', 'Make it leaning.', 'Give it one giant eye.'],
    rescue: 'Keep blob + face + one shine. Remove arms, props, background puddles, and patterns.',
    parts: { body: 'Let the shape be uneven. That is the entire charm.', face: 'A low tiny face makes the blob feel bigger and softer.', arms: 'No arms on first try. Use drips as implied limbs.', prop: 'No prop. The blob is the lesson.', detail: 'One shine mark gives texture.', silhouette: 'The lumpy outline carries the personality.' }
  },
  {
    title: 'Melty Sticker Blob', mode: 'Blob Friends', mood: 'A sticker that lost its rectangle and gained a suspicious little soul.', startShape: 'rounded sticker puddle', practiceFocus: 'edge character', faceZone: 'off-center', propAnchor: 'peeled corner at top edge', detailLimit: 'One peeled corner only.',
    steps: ['Draw a flat rounded blob.', 'Add one lifted sticker corner.', 'Put the face slightly off-center.', 'Add a tiny shadow under the lifted corner.', 'Keep the blob surface plain.'],
    layers: ['Layer 1: sticker blob', 'Layer 2: peeled corner', 'Layer 3: face', 'Layer 4: tiny shadow'],
    redrawIdeas: ['Make the corner huge.', 'Make the face annoyed.', 'Make the blob more square.'],
    rescue: 'Keep blob + peeled corner + face. Remove patterns, extra stickers, labels, and background page.',
    parts: { body: 'Flatten the blob slightly so it feels sticker-like.', face: 'Off-center faces make sticker characters feel oddly alive.', arms: 'Skip arms. The peeled corner is the gesture.', prop: 'The peeled corner attaches to the edge.', detail: 'A tiny shadow sells the lifted paper.', silhouette: 'Blob shape plus lifted corner should read as sticker.' }
  },
  {
    title: 'Button-Eyed Cloud', mode: 'Blob Friends', mood: 'A small cloud with one button eye and the patience of laundry day.', startShape: 'three connected circles', practiceFocus: 'combining round forms', faceZone: 'lower middle puff', propAnchor: 'button replaces one eye', detailLimit: 'One raindrop only.',
    steps: ['Draw three touching circles.', 'Connect them into one cloud outline.', 'Place the face on the lower middle puff.', 'Make one eye a button.', 'Add one tiny raindrop friend below.'],
    layers: ['Layer 1: circle guides', 'Layer 2: cloud outline', 'Layer 3: face and button eye', 'Layer 4: one raindrop'],
    redrawIdeas: ['Make the cloud heavier on one side.', 'Make the button huge.', 'Remove the raindrop.'],
    rescue: 'Keep cloud + button eye + one raindrop. Remove storm, rainbow, many drops, and background sky.',
    parts: { body: 'Build the cloud from three round puffs.', face: 'Lower face placement makes the cloud soft and awkward.', arms: 'No arms. The puffs are expressive enough.', prop: 'The button is part of the face, not a separate object.', detail: 'One raindrop creates story without scene clutter.', silhouette: 'The cloud must stay simple and puffy.' }
  },
  {
    title: 'Shy Triangle Creature', mode: 'Blob Friends', mood: 'A tiny triangle trying very hard not to be perceived.', startShape: 'soft triangle', practiceFocus: 'shape personality', faceZone: 'bottom corner', propAnchor: 'one tiny foot under base', detailLimit: 'No accessories yet.',
    steps: ['Draw a triangle with softened corners.', 'Place a tiny face near one bottom corner.', 'Add one little foot under the base.', 'Lean the triangle slightly.', 'Add one small cheek mark.'],
    layers: ['Layer 1: triangle body', 'Layer 2: face', 'Layer 3: foot', 'Layer 4: cheek mark'],
    redrawIdeas: ['Make it very wide.', 'Move the face to the top.', 'Make it look curious.'],
    rescue: 'Keep triangle + face + one foot. Remove hats, bags, wings, and background shapes.',
    parts: { body: 'A soft triangle has instant personality.', face: 'Corner faces make the creature feel shy or hidden.', arms: 'Skip arms. One foot is enough.', prop: 'The foot attaches under the base as a grounding detail.', detail: 'One cheek mark adds expression.', silhouette: 'The triangle should remain the obvious first read.' }
  }
];

const state = {
  currentIndex: 0,
  shelf: JSON.parse(localStorage.getItem('scribbleLanternShelf') || '[]'),
  stats: JSON.parse(localStorage.getItem('scribbleLanternStats') || '{"drawn":0,"redrawn":0}')
};

const $ = (id) => document.getElementById(id);

function pickPrompt(index = Math.floor(Math.random() * prompts.length)) {
  state.currentIndex = index;
  const p = prompts[index];
  $('modePill').textContent = p.mode;
  $('focusPill').textContent = p.practiceFocus;
  $('promptTitle').textContent = p.title;
  $('promptMood').textContent = p.mood;
  $('startShape').textContent = p.startShape;
  $('faceZone').textContent = p.faceZone;
  $('propAnchor').textContent = p.propAnchor;
  $('detailLimit').textContent = p.detailLimit;
  $('stepsList').innerHTML = p.steps.map(step => `<li>${step}</li>`).join('');
  $('layerTips').innerHTML = p.layers.map(layer => `<li>${layer}</li>`).join('');
  $('rescueBox').classList.add('hidden');
  setPartHelp('body');
  $('tinyStatus').textContent = 'Your lantern is warm. Start with the big shape first.';
  adaptBlueprint(p);
}

function adaptBlueprint(p) {
  const body = $('svgBody');
  const detail = $('svgDetail');
  if (p.startShape.includes('rectangle') || p.startShape.includes('book')) {
    body.setAttribute('d', 'M116 104 C116 86 132 74 152 76 L282 91 C302 93 315 111 312 132 L290 275 C287 296 267 309 245 305 L115 288 C96 285 84 268 88 249 L106 127 C108 113 110 108 116 104Z');
    $('svgSilhouette').setAttribute('d', body.getAttribute('d'));
    detail.setAttribute('d', 'M130 134 L292 153 M124 250 L268 270');
  } else if (p.startShape.includes('crescent')) {
    body.setAttribute('d', 'M251 65 C190 96 151 156 154 220 C157 275 194 317 252 330 C202 343 134 318 101 263 C60 195 83 107 144 67 C181 42 220 42 251 65Z');
    $('svgSilhouette').setAttribute('d', body.getAttribute('d'));
    detail.setAttribute('d', 'M167 256 C189 271 215 275 242 268');
  } else if (p.startShape.includes('circle') || p.startShape.includes('star')) {
    body.setAttribute('d', 'M208 68 C279 68 330 122 330 193 C330 266 277 318 208 318 C136 318 88 264 88 193 C88 122 137 68 208 68Z');
    $('svgSilhouette').setAttribute('d', body.getAttribute('d'));
    detail.setAttribute('d', 'M134 240 C169 262 238 267 282 235');
  } else {
    body.setAttribute('d', 'M140 93 C96 122 84 202 111 253 C137 302 190 316 240 298 C299 277 326 222 305 157 C286 99 196 58 140 93Z');
    $('svgSilhouette').setAttribute('d', body.getAttribute('d'));
    detail.setAttribute('d', 'M124 239 C148 252 171 250 194 238 C217 255 244 254 270 235');
  }
}

function setPartHelp(part) {
  const p = prompts[state.currentIndex];
  const text = p.parts[part] || p.parts.body;
  $('partHelp').innerHTML = `<strong>${part.charAt(0).toUpperCase() + part.slice(1)}</strong><p>${text}</p>`;
}

function saveShelf() {
  localStorage.setItem('scribbleLanternShelf', JSON.stringify(state.shelf));
  localStorage.setItem('scribbleLanternStats', JSON.stringify(state.stats));
  renderShelf();
}

function renderShelf() {
  const grid = $('shelfGrid');
  grid.innerHTML = '';
  if (!state.shelf.length) {
    grid.innerHTML = '<div class="empty-shelf">No saved relics yet. Save a tiny build and let the shelf start collecting little evidence.</div>';
    return;
  }
  const template = $('shelfItemTemplate');
  state.shelf.forEach((item, idx) => {
    const node = template.content.cloneNode(true);
    node.querySelector('.mode-pill').textContent = item.mode;
    node.querySelector('.status-pill').textContent = item.status;
    node.querySelector('h4').textContent = item.title;
    node.querySelector('p').textContent = `${item.practiceFocus} • ${item.date}`;
    node.querySelector('.mark-drawn').addEventListener('click', () => { state.shelf[idx].status = 'Drawn'; saveShelf(); });
    node.querySelector('.mark-redrawn').addEventListener('click', () => { state.shelf[idx].status = 'Redrawn'; saveShelf(); });
    node.querySelector('.remove-item').addEventListener('click', () => { state.shelf.splice(idx, 1); saveShelf(); });
    grid.appendChild(node);
  });
}

function currentPrompt() { return prompts[state.currentIndex]; }

$('newPromptBtn').addEventListener('click', () => pickPrompt());
$('surpriseBtn').addEventListener('click', () => {
  let next = Math.floor(Math.random() * prompts.length);
  if (prompts.length > 1) while (next === state.currentIndex) next = Math.floor(Math.random() * prompts.length);
  pickPrompt(next);
});
$('showStepsBtn').addEventListener('click', () => $('stepsPanel').scrollIntoView({ behavior: 'smooth', block: 'center' }));
$('drawnBtn').addEventListener('click', () => {
  state.stats.drawn += 1;
  localStorage.setItem('scribbleLanternStats', JSON.stringify(state.stats));
  $('tinyStatus').textContent = `StrokeDone. ${state.stats.drawn} tiny build${state.stats.drawn === 1 ? '' : 's'} drawn. The pencil goblin approves.`;
});
$('redrawBtn').addEventListener('click', () => {
  const p = currentPrompt();
  const idea = p.redrawIdeas[Math.floor(Math.random() * p.redrawIdeas.length)];
  state.stats.redrawn += 1;
  localStorage.setItem('scribbleLanternStats', JSON.stringify(state.stats));
  $('tinyStatus').textContent = `Re-Scribble: ${idea}`;
});
$('saveBtn').addEventListener('click', () => {
  const p = currentPrompt();
  if (state.shelf.some(item => item.title === p.title)) {
    $('tinyStatus').textContent = 'Already on your Scribble Shelf. The relic refuses to duplicate itself.';
    return;
  }
  state.shelf.unshift({ title: p.title, mode: p.mode, practiceFocus: p.practiceFocus, status: 'Not Drawn', date: new Date().toLocaleDateString() });
  saveShelf();
  $('tinyStatus').textContent = 'Saved to Scribble Shelf.';
});
$('messyBtn').addEventListener('click', () => {
  const box = $('rescueBox');
  box.innerHTML = `<strong>Simplify spell:</strong><br>${currentPrompt().rescue}`;
  box.classList.remove('hidden');
});
$('exportBtn').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify({ shelf: state.shelf, stats: state.stats }, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'scribble-lantern-shelf.json';
  a.click();
  URL.revokeObjectURL(url);
});
$('resetBtn').addEventListener('click', () => {
  const ok = confirm('Reset Scribble Lantern? This clears your shelf and local progress.');
  if (!ok) return;
  localStorage.removeItem('scribbleLanternShelf');
  localStorage.removeItem('scribbleLanternStats');
  state.shelf = [];
  state.stats = { drawn: 0, redrawn: 0 };
  renderShelf();
  $('tinyStatus').textContent = 'Fresh start. The lantern has been cleaned and re-lit.';
});

document.querySelectorAll('.clickable-zone').forEach(zone => {
  zone.addEventListener('click', () => setPartHelp(zone.dataset.part));
  zone.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setPartHelp(zone.dataset.part);
    }
  });
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('service-worker.js'));
}

pickPrompt(0);
renderShelf();
