// The inventory strip: two slots at the bottom of the screen, the objects the
// keeper carries, and what happens when one is used on a hotspot.
import { ITEM_KEY, ITEM_LANTERN, SCREEN_LAMP, SCREEN_WIN, hasItem } from './state.js';
import { HOTSPOT_BRAM, HOTSPOT_DOOR, HOTSPOT_GREAT_LAMP } from './hotspots.js';
import { NARRATION } from './dialogue.js';

export const ITEM_NAMES = {
  [ITEM_LANTERN]: 'Brass lantern',
  [ITEM_KEY]: 'Rusty key',
};

/**
 * Use the selected inventory item on a hotspot. Returns the dialogue line to
 * show, or null when the hotspot handles a plain click instead. This is where
 * the story puzzle is solved: the key opens the door, the lantern lights the lamp.
 */
export function useItemOn(state, item, spot) {
  if (spot.id === HOTSPOT_DOOR) {
    if (item === ITEM_KEY && !state.doorUnlocked) {
      state.doorUnlocked = true;
      state.selected = null;
      return NARRATION.doorUnlocked;
    }
    if (item === ITEM_LANTERN) return NARRATION.wrongLanternOnDoor;
    return null;
  }
  if (spot.id === HOTSPOT_GREAT_LAMP) {
    if (item === ITEM_LANTERN && !state.lampLit) {
      state.lampLit = true;
      state.selected = null;
      state.screen = SCREEN_WIN;
      return NARRATION.lampLit;
    }
    if (item === ITEM_KEY) return NARRATION.wrongKeyOnLamp;
    return null;
  }
  if (spot.id === HOTSPOT_BRAM) return NARRATION.useOnBram;
  return null;
}

/** Clicking the great lamp with no item selected still works if you carry the lantern. */
export function plainClickOnLamp(state) {
  if (state.lampLit) return null;
  if (hasItem(state, ITEM_LANTERN)) {
    state.lampLit = true;
    state.selected = null;
    state.screen = SCREEN_WIN;
    return NARRATION.lampLit;
  }
  return NARRATION.lampNoLantern;
}

export { SCREEN_LAMP, SCREEN_WIN };
