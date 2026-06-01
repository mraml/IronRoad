import { describe, expect, it } from "vitest";
import { EVENT_CATALOG } from "./eventsCatalog";
import { GENERIC_POOL, GENERIC_POOL_TIER2 } from "./poolKinds";
import {
  inventorySituationCadenceIssues,
  isBulkApproachOpener,
  isTrailingGroundingSuffix,
  situationParagraph,
  validateSituationCadence,
} from "./groundingProse";

const POOL_IDS = [...GENERIC_POOL, ...GENERIC_POOL_TIER2];

describe("situationCadenceInventory", () => {
  it("pool events have no trailing grounding suffix on Situation", () => {
    const violations: string[] = [];
    for (const id of POOL_IDS) {
      const ev = EVENT_CATALOG[id];
      if (!ev) continue;
      const situation = situationParagraph(ev.narrative);
      if (isTrailingGroundingSuffix(situation)) {
        violations.push(`${id}: trailing suffix`);
      }
    }
    expect(violations, violations.join("\n")).toEqual([]);
  });

  it("pool events have no bulk approach opener on Situation", () => {
    const violations: string[] = [];
    for (const id of POOL_IDS) {
      const ev = EVENT_CATALOG[id];
      if (!ev) continue;
      const situation = situationParagraph(ev.narrative);
      if (isBulkApproachOpener(situation)) {
        violations.push(`${id}: bulk opener`);
      }
    }
    expect(violations, violations.join("\n")).toEqual([]);
  });

  it("pool events pass situation cadence validation", () => {
    const issues = inventorySituationCadenceIssues(EVENT_CATALOG, POOL_IDS);
    expect(issues.length, issues.slice(0, 25).join("\n")).toBe(0);
  });

  it("reports zero cadence violations on pool ids", () => {
    let count = 0;
    for (const id of POOL_IDS) {
      const ev = EVENT_CATALOG[id];
      if (!ev) continue;
      if (validateSituationCadence(ev) !== null) count++;
    }
    expect(count).toBe(0);
  });
});
