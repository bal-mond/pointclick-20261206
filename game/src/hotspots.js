// Hotspots: the usable things in each scene. Each one knows its rectangle, the
// label the cursor shows, and the verb a plain click performs.
export const HOTSPOT_LANTERN = 'lantern';
export const HOTSPOT_BRAM = 'bram';
export const HOTSPOT_DOOR = 'door';
export const HOTSPOT_WINDOW = 'window';
export const HOTSPOT_GREAT_LAMP = 'great-lamp';
export const HOTSPOT_STAIRS = 'stairs';

/** Hotspots of the hut scene, in the order Tab cycles them. */
export function hutHotspots(state) {
  const spots = [];
  if (!state.hasLantern) {
    spots.push({
      id: HOTSPOT_LANTERN, x: 742, y: 392, w: 128, h: 96,
      label: 'Brass lantern', verb: 'Take',
    });
  }
  spots.push(
    {
      id: HOTSPOT_BRAM, x: 438, y: 372, w: 178, h: 268,
      label: 'Bram, the old mariner', verb: 'Talk',
    },
    {
      id: HOTSPOT_DOOR, x: 46, y: 168, w: 172, h: 452,
      label: state.doorUnlocked ? 'Lamp-room door (open)' : 'Lamp-room door', verb: state.doorUnlocked ? 'Climb' : 'Open',
    },
    {
      id: HOTSPOT_WINDOW, x: 1008, y: 88, w: 226, h: 312,
      label: 'Foggy window', verb: 'Look',
    },
  );
  return spots;
}

/** Hotspots of the lamp room. */
export function lampHotspots(state) {
  const spots = [{
    id: HOTSPOT_GREAT_LAMP, x: 528, y: 108, w: 224, h: 420,
    label: state.lampLit ? 'The great lamp (lit)' : 'The great lamp', verb: state.lampLit ? 'Admire' : 'Light',
  }];
  spots.push({
    id: HOTSPOT_STAIRS, x: 58, y: 470, w: 190, h: 170,
    label: 'Stairs down to the hut', verb: 'Go down',
  });
  return spots;
}

/** Hotspots of the current screen (none on title or win screens). */
export function currentHotspots(state) {
  if (state.screen === 'hut') return hutHotspots(state);
  if (state.screen === 'lamp') return lampHotspots(state);
  return [];
}

/** The hotspot whose rectangle holds (x, y), or null. */
export function hotspotAt(state, x, y) {
  for (const spot of currentHotspots(state)) {
    if (x >= spot.x && x <= spot.x + spot.w && y >= spot.y && y <= spot.y + spot.h) return spot;
  }
  return null;
}

/** The hotspot whose rectangle holds the inventory slot at (x, y), or null. */
export function inventorySlotAt(x, y) {
  if (y < 730 || y > 790) return null;
  if (x >= 24 && x <= 100) return 0;
  if (x >= 112 && x <= 188) return 1;
  return null;
}
