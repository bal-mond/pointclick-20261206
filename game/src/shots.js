// Screenshot scenes: each one stages a real moment of play — a fresh state
// with the story flags a player would have at that moment — and returns the
// screen to draw and whether hotspot labels should be shown.
import { SCREEN_HUT, SCREEN_LAMP, SCREEN_TITLE, SCREEN_WIN, ITEM_KEY, ITEM_LANTERN, giveItem } from './state.js';

/**
 * Stage the named shot on `state` and return { showLabels }.
 * cover: the hut with both objects carried, Bram mid-story, three hotspots
 *   labelled and the dialogue line showing — the complete game at a glance.
 * title: the title screen. lamp: the lamp room, great lamp unlit.
 * win: the ending, beam lit and fleet coming home.
 */
export function stageShot(name, state) {
  if (name === 'title') {
    state.screen = SCREEN_TITLE;
    return { showLabels: false };
  }
  if (name === 'lamp') {
    state.screen = SCREEN_LAMP;
    state.hasLantern = true;
    state.hasKey = true;
    state.doorUnlocked = true;
    giveItem(state, ITEM_LANTERN);
    giveItem(state, ITEM_KEY);
    state.speaker = 'Mira, keeper of Tidehollow';
    state.line = 'The great lamp is dark and cold. Its wick needs a living flame — the brass lantern’s.';
    state.moves = 4;
    return { showLabels: true };
  }
  if (name === 'win') {
    state.screen = SCREEN_WIN;
    state.hasLantern = true;
    state.hasKey = true;
    state.doorUnlocked = true;
    state.lampLit = true;
    giveItem(state, ITEM_LANTERN);
    giveItem(state, ITEM_KEY);
    state.speaker = 'Mira, keeper of Tidehollow';
    state.line = 'The flame catches — and the great lamp wakes, turning night into morning.';
    state.moves = 7;
    return { showLabels: false };
  }
  // cover (and any unknown name): the hut at its most complete.
  state.screen = SCREEN_HUT;
  state.hasLantern = true;
  state.hasKey = true;
  state.doorUnlocked = false;
  state.metBram = true;
  state.talkedAfterKey = true;
  giveItem(state, ITEM_LANTERN);
  giveItem(state, ITEM_KEY);
  state.speaker = 'Bram, the old mariner';
  state.line = 'The key’s yours now. The door waits, keeper. And when the great lamp wakes, the fleet will see us.';
  state.moves = 3;
  return { showLabels: true };
}
