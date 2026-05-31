import type {
  AreaEntryBeat,
  EnvironmentId,
  MissionBriefArchetype,
  SeasonPhase,
} from "../engine/types";
import { pickAreaEntryBrieferLine } from "./areaEntryLines";
import { drawIntInclusive } from "../engine/rng";
import { substituteTemplate } from "../engine/template";

interface AreaEntryTemplate {
  atmosphere: string;
  narrative: string;
  sensoryFocus: AreaEntryBeat["sensoryFocus"];
}

/** Area-entry prose — location approach + env atmosphere + briefer order (Wave 34). */
const AREA_POOLS: Record<EnvironmentId, readonly AreaEntryTemplate[]> = {
  clear: [
    {
      sensoryFocus: "sight",
      atmosphere: "Sun on bare fields — every hedge throws a shadow long enough to hide a gun.",
      narrative:
        "{approach} — {weather}, {light}.\n\nThe column stages with {tank} forward. {crowd} — and the sector waits on your first move.",
    },
    {
      sensoryFocus: "sound",
      atmosphere: "Wind through broken poplars — a dry rattle like bones in a sack.",
      narrative:
        "{approach} — {weather}, {light}.\n\nIntervals tighten before the trace opens. Clear skies mean the enemy sees you as far as you see them.",
    },
  ],
  scorching_heat: [
    {
      sensoryFocus: "touch",
      atmosphere: "Heat rises off the glacis — metal you feel through boot soles.",
      narrative:
        "{approach} — {weather}, {temp}.\n\n{tank} idles with hatches cracked while the column catches its breath before pushing deeper.",
    },
    {
      sensoryFocus: "smell",
      atmosphere: "Rotting fruit under dust — sweet decay that turns the stomach.",
      narrative:
        "{approach} — {light} in the {timeOfDay}.\n\nScorching heat turns patience into a casualty before contact — the crew knows it.",
    },
  ],
  dust_storm: [
    {
      sensoryFocus: "touch",
      atmosphere: "Grit on lips and in the teeth — dust that finds every seal the tank owns.",
      narrative:
        "{approach} — {weather}, {light}.\n\nVisibility shrinks to the hull ahead. {tank} trusts the driver; the column trusts {tank}.",
    },
    {
      sensoryFocus: "sight",
      atmosphere: "Brown air that turns {timeOfDay} into a single flat color.",
      narrative:
        "{approach} — {weather}.\n\nThe trace disappears into grit. Intervals close until treads nearly kiss the stern ahead.",
    },
  ],
  heavy_rain: [
    {
      sensoryFocus: "sound",
      atmosphere: "Rain hammering steel — a drumroll that drowns orders unless you shout.",
      narrative:
        "{approach} — {weather}, {light}.\n\nWater finds hatches and maps turn to pulp. The column bunches because spreading out means losing the man ahead.",
    },
    {
      sensoryFocus: "smell",
      atmosphere: "Wet earth and diesel — mud that smells like a grave opened early.",
      narrative:
        "{approach} — {weather}.\n\nEvery halt in {place} becomes a gamble with the clock before the trace washes out.",
    },
  ],
  deep_mud: [
    {
      sensoryFocus: "touch",
      atmosphere: "Mud sucks at treads with a wet kiss that steals inches every second.",
      narrative:
        "{approach} — {weather}, {light}.\n\nDeep mud wins by minutes, not bullets. Winch cables groan before the column moves again.",
    },
    {
      sensoryFocus: "smell",
      atmosphere: "Rotting leaves under tread — a sweet stink that clings to boot leather.",
      narrative:
        "{approach} — {timeOfDay}.\n\n{place} holds the column longer than the enemy ever could when the ground refuses to carry weight.",
    },
  ],
  thick_fog: [
    {
      sensoryFocus: "sight",
      atmosphere: "Grey so thick the turret disappears from the driver's seat.",
      narrative:
        "{approach} — {weather}, {light}.\n\nSound carries wrong in fog. {tank} creeps on brake levers while guides walk beside hulls.",
    },
    {
      sensoryFocus: "sound",
      atmosphere: "Damp silence that swallows shouted orders after three meters.",
      narrative:
        "{approach} — {timeOfDay}.\n\nFog turns the sector into guesswork with live rounds waiting somewhere in the grey.",
    },
  ],
  light_snow: [
    {
      sensoryFocus: "sight",
      atmosphere: "Fresh snow erases tire marks — a clean page that hides old mines.",
      narrative:
        "{approach} — {weather}, {light}.\n\nLight snow is pretty until the first burst turns it pink. The column keeps gloves on inside the turret.",
    },
    {
      sensoryFocus: "touch",
      atmosphere: "Cold that finds every gap in hatch seals and collar wool.",
      narrative:
        "{approach} — {temp}.\n\nPines drop clumps when exhaust hits them. The trace narrows between trunks at {timeOfDay}.",
    },
  ],
  blizzard: [
    {
      sensoryFocus: "touch",
      atmosphere: "Needle ice on skin wherever the hatch opens.",
      narrative:
        "{approach} — {weather}, {light}.\n\nBlizzard entry is survival math. Compasses lie; the column risks losing itself to weather.",
    },
    {
      sensoryFocus: "sound",
      atmosphere: "Wind that screams through antenna wire like a bad radio net.",
      narrative:
        "{approach} — {timeOfDay}.\n\nEngines labor. Men share heat in the lee of hulls that offer little shelter.",
    },
  ],
  hard_freeze: [
    {
      sensoryFocus: "sound",
      atmosphere: "Metal pings as it contracts — the tank speaking its own cold language.",
      narrative:
        "{approach} — {weather}, {temp}.\n\nFuel gels in lines if you stop too long. Every start is a dice roll with the day.",
    },
    {
      sensoryFocus: "touch",
      atmosphere: "Breath freezes on the hatch rim before it can fall.",
      narrative:
        "{approach} — {timeOfDay}.\n\nFrozen ground looks solid until weight proves otherwise. The column waits on {cmd}'s call to move.",
    },
  ],
  ice: [
    {
      sensoryFocus: "touch",
      atmosphere: "Glass-smooth ruts under tread — traction that exists only in memory.",
      narrative:
        "{approach} — {weather}, {light}.\n\nIce punishes hurry. One degree of slope becomes a slide the driver feels in his spine.",
    },
    {
      sensoryFocus: "sight",
      atmosphere: "Sun on ice throws glare into every periscope until eyes water.",
      narrative:
        "{approach} — {timeOfDay}.\n\nInfantry walks ahead marking the lane with chalk while {tank} climbs like a drunk on skates.",
    },
  ],
  thaw_mud: [
    {
      sensoryFocus: "smell",
      atmosphere: "Rot and diesel mixing as ice gives up the dead ground underneath.",
      narrative:
        "{approach} — {weather}.\n\nThaw is the ground arguing with spring — tracks cut trenches that fill with brown water.",
    },
    {
      sensoryFocus: "touch",
      atmosphere: "Ground that gives underfoot like a sponge full of yesterday's snow.",
      narrative:
        "{approach} — {light}, {temp}.\n\nEvery halt leaves a trench that fills before the column clears {place}.",
    },
  ],
  overcast: [
    {
      sensoryFocus: "sight",
      atmosphere: "Flat light that kills depth — every ditch looks the same distance away.",
      narrative:
        "{approach} — {weather}, {light}.\n\nOvercast country hides nothing and forgives nothing. {tank} leads a column moving in a washed photograph.",
    },
    {
      sensoryFocus: "sound",
      atmosphere: "Distant artillery rolls under cloud cover like weather you cannot outrun.",
      narrative:
        "{approach} — {crowd}.\n\nSmoke from cook fires hangs low. The sector feels watched at {timeOfDay}.",
    },
  ],
};

export function seasonProseTag(season: SeasonPhase): string {
  switch (season) {
    case "summer":
      return "late summer";
    case "autumn":
      return "autumn";
    case "winter":
      return "winter";
    case "spring":
      return "spring thaw";
  }
}

/** Deterministic fictional grid reference for mission/area templating. */
export function placeGridLabel(runSeed: string, missionIndex: number, dayIndex: number): string {
  const slot = missionIndex * 31 + dayIndex * 7 + 11;
  return String(drawIntInclusive(runSeed, slot, 210, 599));
}

export function pickAreaEntryTemplate(
  seed: string,
  counter: number,
  environment: EnvironmentId,
): { template: AreaEntryTemplate; nextCounter: number } {
  const pool = AREA_POOLS[environment] ?? AREA_POOLS.clear;
  const idx = drawIntInclusive(seed, counter, 0, pool.length - 1);
  return { template: pool[idx]!, nextCounter: counter + 1 };
}

export interface BuildAreaEntryBeatArgs {
  seed: string;
  counter: number;
  missionIndex: number;
  dayIndex: number;
  archetype: MissionBriefArchetype;
}

/** Merge env atmosphere with day location vars and briefer sector order (Wave 34). */
export function buildAreaEntryBeat(
  envTemplate: AreaEntryTemplate,
  vars: Record<string, string>,
  pick: BuildAreaEntryBeatArgs,
): { beat: AreaEntryBeat; nextCounter: number } {
  const brieferPick = pickAreaEntryBrieferLine(
    pick.seed,
    pick.counter,
    pick.missionIndex,
    pick.dayIndex,
    pick.archetype,
  );
  return {
    beat: {
      placeName: vars.placeName ?? substituteTemplate("{placeName}", vars),
      atmosphere: substituteTemplate(envTemplate.atmosphere, vars),
      narrative: substituteTemplate(envTemplate.narrative, vars),
      sensoryFocus: envTemplate.sensoryFocus,
      brieferLine: brieferPick.line,
    },
    nextCounter: brieferPick.nextCounter,
  };
}
