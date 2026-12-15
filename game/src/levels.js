// The four twin scenes of Lantern Twins, in rising difficulty. Each level
// names its painter, its clock, and every planted difference as data: the
// spot a player clicks (scene coordinates, 600 by 500), a fair hit radius,
// and what changed, in words the level-complete card can reveal. The right
// panel applies every difference; the left panel applies none.

export const SCENE_WIDTH = 600;
export const SCENE_HEIGHT = 500;

export const LEVELS = [
  {
    id: 'harbor-dusk',
    name: 'Harbor at Dusk',
    tagline: 'Fishing boats, one lighthouse, and a cat who may not be there.',
    seconds: 95,
    seed: 1501,
    differences: [
      { id: 'roof-cat', x: 158, y: 196, r: 34, label: 'the rooftop cat vanished' },
      { id: 'sail-stripe', x: 332, y: 372, r: 38, label: 'the sail stripe turned magenta' },
      { id: 'lighthouse-lamp', x: 74, y: 148, r: 32, label: 'the lighthouse lamp burns cyan' },
      { id: 'string-lantern', x: 457, y: 116, r: 30, label: 'a lantern left the string' },
      { id: 'mast-flag', x: 478, y: 328, r: 32, label: 'the mast flag flipped and reddened' },
    ],
  },
  {
    id: 'night-market',
    name: 'The Night Market',
    tagline: 'Three stalls of lantern light — count the jars, mind the cat.',
    seconds: 115,
    seed: 2718,
    differences: [
      { id: 'awning-stripes', x: 300, y: 240, r: 40, label: 'the middle awning changed its stripes' },
      { id: 'sign-glyph', x: 118, y: 198, r: 32, label: 'the fish sign became a moon' },
      { id: 'counter-jar', x: 152, y: 338, r: 30, label: 'a pickle jar walked away' },
      { id: 'shopper-hat', x: 398, y: 320, r: 32, label: 'the shopper swapped her hat' },
      { id: 'string-bulb', x: 535, y: 100, r: 28, label: 'one bulb went dark on the string' },
      { id: 'fruit-pile', x: 322, y: 390, r: 36, label: 'oranges became plums' },
      { id: 'stall-cat', x: 556, y: 456, r: 34, label: 'the stall cat slipped away' },
    ],
  },
  {
    id: 'glasshouse-morning',
    name: 'Glasshouse Morning',
    tagline: 'Nine small betrayals among the monstera leaves.',
    seconds: 140,
    seed: 3141,
    differences: [
      { id: 'butterfly', x: 458, y: 138, r: 30, label: 'a butterfly arrived (or left)' },
      { id: 'big-flower', x: 118, y: 302, r: 36, label: 'the big bloom turned yellow' },
      { id: 'watering-can', x: 502, y: 424, r: 34, label: 'the watering can is gone' },
      { id: 'wall-clock', x: 300, y: 104, r: 32, label: 'the glasshouse clock tells another time' },
      { id: 'branch-bird', x: 188, y: 162, r: 30, label: 'the little bird flew off' },
      { id: 'pot-stripe', x: 252, y: 434, r: 30, label: 'a plant pot changed its stripe' },
      { id: 'monstera-leaf', x: 52, y: 224, r: 36, label: 'one monstera leaf is missing' },
      { id: 'fountain-arc', x: 362, y: 296, r: 36, label: 'the fountain lost its arc of water' },
      { id: 'hanging-pot', x: 522, y: 196, r: 30, label: 'the hanging pot turned teal' },
    ],
  },
  {
    id: 'rooftop-festival',
    name: 'Rooftop Moon Festival',
    tagline: 'Eleven differences over the rooftops. The moon itself is suspect.',
    seconds: 170,
    seed: 4242,
    differences: [
      { id: 'kite-bows', x: 110, y: 198, r: 36, label: 'the kite tail lost its bows' },
      { id: 'chimney-smoke', x: 214, y: 186, r: 34, label: 'the chimney stopped smoking' },
      { id: 'antenna-light', x: 332, y: 148, r: 28, label: 'the antenna light turned green' },
      { id: 'laundry-shirt', x: 432, y: 238, r: 34, label: 'a festival shirt changed colour' },
      { id: 'roof-pigeon', x: 522, y: 302, r: 30, label: 'one pigeon left the roofline' },
      { id: 'telescope', x: 98, y: 362, r: 36, label: 'the telescope swung to a new star' },
      { id: 'rooftop-cat', x: 278, y: 330, r: 32, label: 'the rooftop cat is missing' },
      { id: 'banner-glyph', x: 382, y: 352, r: 32, label: 'the banner glyph changed' },
      { id: 'firework-star', x: 508, y: 96, r: 34, label: 'a firework star went out' },
      { id: 'window-curtain', x: 97, y: 384, r: 32, label: 'the curtains turned violet' },
      { id: 'moon-crater', x: 300, y: 72, r: 38, label: 'the moon grew a new crater' },
    ],
  },
];

export function levelByIndex(index) {
  return LEVELS[Math.max(0, Math.min(LEVELS.length - 1, index))];
}

export function differenceCount(level) {
  return level.differences.length;
}
