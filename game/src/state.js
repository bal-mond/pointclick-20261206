// The whole game state: one plain object, so a screenshot can stage any real
// moment of play by setting flags and the scene can paint from it alone.
export const SCREEN_TITLE = 'title';
export const SCREEN_HUT = 'hut';
export const SCREEN_LAMP = 'lamp';
export const SCREEN_WIN = 'win';

export const ITEM_LANTERN = 'lantern';
export const ITEM_KEY = 'key';

export function newGameState() {
  return {
    screen: SCREEN_TITLE,
    // Story flags: Bram remembers each of these.
    hasLantern: false,
    hasKey: false,
    doorUnlocked: false,
    lampLit: false,
    metBram: false,
    talkedAfterKey: false,
    lookedOutWindow: false,
    // Inventory holds at most two objects, in the order they were found.
    inventory: [],
    selected: null, // ITEM_LANTERN | ITEM_KEY | null
    // The line shown in the dialogue bar, with who says it.
    speaker: 'Mira, keeper of Tidehollow',
    line: 'The fog fleet is out there, and our great lamp is cold. Light it before dawn.',
    hovered: null, // hotspot id under the cursor
    focused: null, // hotspot id focused by keyboard (Tab)
    moves: 0, // clicks so far, shown on the win screen
  };
}

/** Add an item to the inventory (no duplicates, at most two slots). */
export function giveItem(state, item) {
  if (!state.inventory.includes(item)) state.inventory.push(item);
}

/** True when the player carries the item. */
export function hasItem(state, item) {
  return state.inventory.includes(item);
}

/** Restart from the title screen, keeping nothing. */
export function resetState(state) {
  const fresh = newGameState();
  for (const key of Object.keys(fresh)) state[key] = fresh[key];
}
