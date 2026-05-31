import type { MissionBriefArchetype } from "../engine/types";
import { drawIntInclusive } from "../engine/rng";

export interface AreaEntryBrieferLine {
  speaker: string;
  line: string;
}

const AREA_ENTRY_LINES: Record<MissionBriefArchetype, readonly AreaEntryBrieferLine[]> = {
  generic: [
    {
      speaker: "{briefer}",
      line: "Sector's yours once you clear the trace. Keep intervals — I want {tank} moving, not stacked.",
    },
    {
      speaker: "{briefer}",
      line: "Hold the column tight through {place}. First contact sets the tone for the whole day.",
    },
  ],
  attack: [
    {
      speaker: "{briefer}",
      line: "Push on my signal. {tank} leads — nobody waits for permission once the lane opens.",
    },
    {
      speaker: "{briefer}",
      line: "We own {place} until the objective says otherwise. Aggressive intervals, eyes on the flanks.",
    },
    {
      speaker: "{briefer}",
      line: "Artillery window is thin. Move through {place} like the clock already hates you.",
    },
  ],
  defense: [
    {
      speaker: "{briefer}",
      line: "Dig in at {place} and make them pay for every meter. {tank} holds the key lane.",
    },
    {
      speaker: "{briefer}",
      line: "Nothing passes this sector without your say-so. Hold fire discipline until I call it.",
    },
  ],
  pursuit: [
    {
      speaker: "{briefer}",
      line: "They're bleeding ahead — keep pressure through {place}. Don't let them reorganize.",
    },
    {
      speaker: "{briefer}",
      line: "Stay on the trace. {tank} sets the pace; stragglers get left to the rear guard.",
    },
  ],
  patrol: [
    {
      speaker: "{briefer}",
      line: "Eyes open, triggers cold. Report anything that doesn't belong in {place}.",
    },
    {
      speaker: "{briefer}",
      line: "Patrol the sector clean. {tank} leads slow — we want information before contact.",
    },
  ],
  withdrawal: [
    {
      speaker: "{briefer}",
      line: "Pull through {place} on my mark. {tank} covers the column — no hero halts.",
    },
    {
      speaker: "{briefer}",
      line: "We leave {place} in order. Interval discipline — the rear guard is not optional.",
    },
  ],
  night_move: [
    {
      speaker: "{briefer}",
      line: "Blackout through {place}. {tank} follows the guide — one light and we lose the column.",
    },
    {
      speaker: "{briefer}",
      line: "Move on hand signals only. {timeOfDay} is on their side until we're through the sector.",
    },
  ],
  ammo_hold: [
    {
      speaker: "{briefer}",
      line: "Hold {place} and ration fire. {tank} doesn't spend rounds on noise.",
    },
    {
      speaker: "{briefer}",
      line: "Ammo is the mission today. Secure the sector and make every shot count.",
    },
  ],
  final_push: [
    {
      speaker: "{briefer}",
      line: "Last miles through {place}. {tank} leads — no stops unless I order them.",
    },
    {
      speaker: "{briefer}",
      line: "The column finishes here or nowhere. Push {place} like the war ends on the far side.",
    },
  ],
};

export function pickAreaEntryBrieferLine(
  seed: string,
  counter: number,
  missionIndex: number,
  dayIndex: number,
  archetype: MissionBriefArchetype,
): { line: AreaEntryBrieferLine; nextCounter: number } {
  const pool = AREA_ENTRY_LINES[archetype] ?? AREA_ENTRY_LINES.generic;
  const slot = counter + missionIndex * 13 + dayIndex * 3;
  const idx = drawIntInclusive(seed, slot, 0, pool.length - 1);
  return { line: pool[idx]!, nextCounter: counter + 1 };
}
