// Every line anyone says. Bram the mariner remembers what you have done: his
// next line depends on the flags in state, never on a fresh roll.
import { ITEM_KEY, ITEM_LANTERN, giveItem } from './state.js';

/**
 * What Bram says when you talk to him, and what changes because of it.
 * Returns { speaker, line }. Giving the key is the story's one gift.
 */
export function bramSpeaks(state) {
  if (!state.hasLantern) {
    state.metBram = true;
    return {
      speaker: 'Bram, the old mariner',
      line: 'The lamp’s gone cold, keeper. Take the brass lantern off the table first — you’ll need its flame.',
    };
  }
  if (!state.hasKey) {
    state.metBram = true;
    giveItem(state, ITEM_KEY);
    state.hasKey = true;
    return {
      speaker: 'Bram, the old mariner',
      line: 'Aye, that’s the one. Here — the rusty key. The lamp-room door’s been stuck since the storm of ’49. Mind the stairs.',
    };
  }
  if (!state.doorUnlocked) {
    state.talkedAfterKey = true;
    return {
      speaker: 'Bram, the old mariner',
      line: 'The key’s yours now. The door waits, keeper. And when the great lamp wakes, the fleet will see us.',
    };
  }
  return {
    speaker: 'Bram, the old mariner',
    line: 'Go on, then. Up the stairs, and light her up. I’ll keep the stove warm for your return.',
  };
}

/** Narrator lines for the things you can look at and touch. */
export const NARRATION = {
  takeLantern: {
    speaker: 'Mira, keeper of Tidehollow',
    line: 'You lift the brass lantern. Its glass is still warm from the stove’s breath.',
  },
  windowFirst: {
    speaker: 'Mira, keeper of Tidehollow',
    line: 'Fog swallows the bay. Somewhere out there, three ships wait for a light that isn’t lit.',
  },
  windowAgain: {
    speaker: 'Mira, keeper of Tidehollow',
    line: 'The fog hasn’t lifted. The ships are still waiting — and so is the lamp.',
  },
  doorLocked: {
    speaker: 'Mira, keeper of Tidehollow',
    line: 'Locked. The keyhole is rusted shut. Bram must have the key — he keeps everything.',
  },
  doorUnlocked: {
    speaker: 'Mira, keeper of Tidehollow',
    line: 'The key turns with a groan. The lamp-room door stands open, and cold sea air pours in.',
  },
  doorOpen: {
    speaker: 'Mira, keeper of Tidehollow',
    line: 'Up the stairs, then. The great lamp is waiting.',
  },
  lampNoLantern: {
    speaker: 'Mira, keeper of Tidehollow',
    line: 'The great lamp is dark and cold. Its wick needs a living flame — the brass lantern’s.',
  },
  lampLit: {
    speaker: 'Mira, keeper of Tidehollow',
    line: 'The flame catches — and the great lamp wakes, turning night into morning.',
  },
  wrongKeyOnLamp: {
    speaker: 'Mira, keeper of Tidehollow',
    line: 'A rusty key won’t light a lamp. What the great lamp wants is flame.',
  },
  wrongLanternOnDoor: {
    speaker: 'Mira, keeper of Tidehollow',
    line: 'The lantern’s glass taps the keyhole. Light doesn’t open doors — keys do.',
  },
  useOnBram: {
    speaker: 'Bram, the old mariner',
    line: 'Easy, keeper. Talk to me — don’t wave things at me.',
  },
  backToHut: {
    speaker: 'Mira, keeper of Tidehollow',
    line: 'Down the stairs, back to the warm hut. Bram is still by the stove.',
  },
};

export { ITEM_LANTERN };
