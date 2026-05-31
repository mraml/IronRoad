import { describe, expect, it } from "vitest";
import { createNewCampaign } from "../engine/generator";
import { situationParagraph } from "./groundingProse";

const BANNED_AREA_ENTRY = [
  /meets you at/i,
  /\{briefingPlace\}/i,
  /Objective:/i,
  /\{approach\b/,
  /\{weather\b/,
  /\{light\b/,
];

describe("areaEntryProse", () => {
  it("generated area entry aligns with day grounding and resolves tokens", () => {
    const state = createNewCampaign({
      seed: "area-entry-prose-seed",
      difficulty: "green",
    });
    const day0 = state.missions[0]?.days[0];
    expect(day0).toBeDefined();
    const entry = day0!.areaEntry;
    const grounding = day0!.dayGrounding;

    expect(entry.placeName).toBe(grounding?.placeName);
    expect(entry.brieferLine?.speaker.length).toBeGreaterThan(2);
    expect(entry.brieferLine?.line.length).toBeGreaterThan(10);
    expect(entry.narrative).toContain(grounding!.approach.split(".")[0]!.slice(0, 20));

    const blob = [entry.atmosphere, entry.narrative, entry.brieferLine?.line].join("\n");
    for (const re of BANNED_AREA_ENTRY) {
      expect(blob, re.source).not.toMatch(re);
    }
  });

  it("first pool event does not repeat full area-entry approach opener", () => {
    const state = createNewCampaign({
      seed: "area-entry-continuity-seed",
      difficulty: "green",
    });
    const day0 = state.missions[0]?.days[0];
    expect(day0?.events.length).toBeGreaterThan(0);

    const fullApproach = day0!.dayGrounding!.approach;
    const firstSituation = situationParagraph(day0!.events[0]!.narrative);

    expect(firstSituation).not.toBe(fullApproach);
    expect(firstSituation.startsWith(fullApproach.slice(0, 24))).toBe(false);
  });
});
