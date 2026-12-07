// Seeded random numbers (mulberry32): every flicker, star and spark in the game
// comes from a fixed seed, so a screenshot taken twice is the same picture.
export function makeRng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Deterministic pick from an array with a seeded rng. */
export function pick(rng, items) {
  return items[Math.floor(rng() * items.length)];
}
