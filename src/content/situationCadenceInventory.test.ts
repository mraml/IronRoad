import { describe, expect, it } from "vitest";
import { EVENT_CATALOG } from "./eventsCatalog";
import { GENERIC_POOL, GENERIC_POOL_TIER2 } from "./poolKinds";
import {
  inventorySituationCadenceIssues,
  inventorySituationGrammarIssues,
  isBulkApproachOpener,
  isDanglingInLightSuffix,
  isDuplicatePlaceTail,
  isTrailingGroundingSuffix,
  situationParagraph,
  validateSituationCadence,
  validateSituationGrammar,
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

  it("pool events have no dangling in-light suffix on Situation", () => {
    const violations: string[] = [];
    for (const id of POOL_IDS) {
      const ev = EVENT_CATALOG[id];
      if (!ev) continue;
      const situation = situationParagraph(ev.narrative);
      if (isDanglingInLightSuffix(situation)) {
        violations.push(`${id}: dangling in-light suffix`);
      }
    }
    expect(violations, violations.join("\n")).toEqual([]);
  });

  it("pool events have no duplicate {place} tail on Situation", () => {
    const violations: string[] = [];
    for (const id of POOL_IDS) {
      const ev = EVENT_CATALOG[id];
      if (!ev) continue;
      const situation = situationParagraph(ev.narrative);
      if (isDuplicatePlaceTail(situation)) {
        violations.push(`${id}: duplicate {place} tail`);
      }
    }
    expect(violations, violations.join("\n")).toEqual([]);
  });

  it("pool events pass situation grammar validation", () => {
    const issues = inventorySituationGrammarIssues(EVENT_CATALOG, POOL_IDS);
    expect(issues.length, issues.slice(0, 30).join("\n")).toBe(0);
  });

  it("reports zero grammar violations on pool ids", () => {
    let count = 0;
    for (const id of POOL_IDS) {
      const ev = EVENT_CATALOG[id];
      if (!ev) continue;
      if (validateSituationGrammar(ev) !== null) count++;
    }
    expect(count).toBe(0);
  });
});
