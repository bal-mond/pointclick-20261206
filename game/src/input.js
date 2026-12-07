// Input: mouse and keyboard. A click answers at once — the cursor always says
// what will answer back, and nothing in the game makes the player wait.
import {
  ITEM_KEY, ITEM_LANTERN, SCREEN_HUT, SCREEN_LAMP, SCREEN_TITLE, SCREEN_WIN,
  giveItem, hasItem, resetState,
} from './state.js';
import { hotspotAt, inventorySlotAt, currentHotspots, HOTSPOT_BRAM, HOTSPOT_DOOR, HOTSPOT_GREAT_LAMP, HOTSPOT_LANTERN, HOTSPOT_STAIRS, HOTSPOT_WINDOW } from './hotspots.js';
import { bramSpeaks, NARRATION } from './dialogue.js';
import { useItemOn, plainClickOnLamp } from './inventory.js';
import { sfx } from './sound.js';

export const VIEW_W = 1280;
export const VIEW_H = 800;

/** Convert a client (page) point to game coordinates on the canvas. */
export function toGameCoords(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * VIEW_W,
    y: ((clientY - rect.top) / rect.height) * VIEW_H,
  };
}

/** Wire mouse and keyboard onto the canvas. Returns a detach function. */
export function attachInput(canvas, state, say) {
  const onMove = (event) => {
    const p = toGameCoords(canvas, event.clientX, event.clientY);
    state.mouse = p;
    const spot = hotspotAt(state, p.x, p.y);
    state.hovered = spot ? spot.id : null;
    const slot = inventorySlotAt(p.x, p.y);
    canvas.style.cursor = spot || slot !== null ? 'pointer' : 'default';
  };

  const onClick = (event) => {
    const p = toGameCoords(canvas, event.clientX, event.clientY);
    handleClick(state, p.x, p.y, say);
  };

  const onKey = (event) => {
    handleKey(state, event, say);
  };

  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('click', onClick);
  window.addEventListener('keydown', onKey);
  return () => {
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('click', onClick);
    window.removeEventListener('keydown', onKey);
  };
}

/** One click, resolved in full: inventory, hotspot, or screen change. */
export function handleClick(state, x, y, say) {
  if (state.screen === SCREEN_TITLE) {
    sfx.click();
    state.screen = SCREEN_HUT;
    say('Mira, keeper of Tidehollow', 'The fog fleet is out there, and our great lamp is cold. Light it before dawn.');
    return;
  }
  if (state.screen === SCREEN_WIN) {
    sfx.click();
    resetState(state);
    return;
  }

  // Inventory slots select and deselect.
  const slot = inventorySlotAt(x, y);
  if (slot !== null) {
    const item = state.inventory[slot];
    if (item) {
      sfx.click();
      state.selected = state.selected === item ? null : item;
    }
    return;
  }

  const spot = hotspotAt(state, x, y);
  if (!spot) {
    state.selected = null;
    return;
  }
  state.moves += 1;

  // An object in hand is used on the hotspot first.
  if (state.selected) {
    const result = useItemOn(state, state.selected, spot);
    if (result) {
      if (state.screen === SCREEN_WIN) sfx.win();
      else if (state.doorUnlocked) sfx.unlock();
      else sfx.click();
      say(result.speaker, result.line);
      return;
    }
    // The object does not apply here: fall through to the plain verb.
    state.selected = null;
  }

  switch (spot.id) {
    case HOTSPOT_LANTERN: {
      giveItem(state, ITEM_LANTERN);
      state.hasLantern = true;
      sfx.pickup();
      say(NARRATION.takeLantern.speaker, NARRATION.takeLantern.line);
      break;
    }
    case HOTSPOT_BRAM: {
      sfx.click();
      const said = bramSpeaks(state);
      if (state.hasKey) sfx.pickup();
      say(said.speaker, said.line);
      break;
    }
    case HOTSPOT_DOOR: {
      if (state.doorUnlocked) {
        sfx.click();
        state.screen = SCREEN_LAMP;
        say(NARRATION.doorOpen.speaker, NARRATION.doorOpen.line);
      } else {
        sfx.click();
        say(NARRATION.doorLocked.speaker, NARRATION.doorLocked.line);
      }
      break;
    }
    case HOTSPOT_WINDOW: {
      sfx.click();
      const said = state.lookedOutWindow ? NARRATION.windowAgain : NARRATION.windowFirst;
      state.lookedOutWindow = true;
      say(said.speaker, said.line);
      break;
    }
    case HOTSPOT_GREAT_LAMP: {
      const said = plainClickOnLamp(state);
      if (said) {
        if (state.screen === SCREEN_WIN) sfx.win();
        else sfx.click();
        say(said.speaker, said.line);
      }
      break;
    }
    case HOTSPOT_STAIRS: {
      sfx.click();
      state.screen = SCREEN_HUT;
      say(NARRATION.backToHut.speaker, NARRATION.backToHut.line);
      break;
    }
    default:
      break;
  }
}

/** Keyboard: 1/2 pick an object, Tab looks around, Enter uses, Esc puts away. */
export function handleKey(state, event, say) {
  const key = event.key;
  if (key === '1' || key === '2') {
    const item = state.inventory[Number(key) - 1];
    if (item) {
      state.selected = state.selected === item ? null : item;
      sfx.click();
    }
    return;
  }
  if (key === 'Escape') {
    state.selected = null;
    return;
  }
  if (key === 'r' || key === 'R') {
    if (state.screen === SCREEN_WIN) resetState(state);
    return;
  }
  if (key === 'Tab') {
    event.preventDefault();
    const spots = currentHotspots(state);
    if (spots.length === 0) return;
    const index = spots.findIndex((s) => s.id === state.focused);
    const next = spots[(index + 1) % spots.length];
    state.focused = next.id;
    state.hovered = next.id;
    return;
  }
  if (key === 'Enter' || key === ' ') {
    if (state.screen === SCREEN_TITLE) {
      state.screen = SCREEN_HUT;
      say('Mira, keeper of Tidehollow', 'The fog fleet is out there, and our great lamp is cold. Light it before dawn.');
      return;
    }
    if (state.screen === SCREEN_WIN) {
      resetState(state);
      return;
    }
    const target = state.focused
      ? currentHotspots(state).find((s) => s.id === state.focused)
      : null;
    if (target) {
      handleClick(state, target.x + target.w / 2, target.y + target.h / 2, say);
    }
  }
}

export { ITEM_KEY, ITEM_LANTERN, hasItem };
