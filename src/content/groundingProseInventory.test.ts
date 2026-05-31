import { describe, expect, it } from "vitest";
import { EVENT_CATALOG } from "./eventsCatalog";
import { GENERIC_POOL, GENERIC_POOL_TIER2 } from "./poolKinds";
import {
  inventoryPoolGroundingIssues,
  isMechanicalGroundingSuffix,
  situationParagraph,
  validateNaturalGrounding,
} from "./groundingProse";

const POOL_IDS = [...GENERIC_POOL, ...GENERIC_POOL_TIER2];

describe("groundingProseInventory", () => {
  it("pool events have no mechanical grounding suffix", () => {
    const violations: string[] = [];
    for (const id of POOL_IDS) {
      const ev = EVENT_CATALOG[id];
      if (!ev) continue;
      const situation = situationParagraph(ev.narrative);
      if (isMechanicalGroundingSuffix(situation)) {
        violations.push(`${id}: mechanical suffix`);
      }
    }
    expect(violations, violations.join("\n")).toEqual([]);
  });

  it("pool events pass natural grounding validation", () => {
    const issues = inventoryPoolGroundingIssues(EVENT_CATALOG, POOL_IDS);
    expect(issues.length, issues.slice(0, 25).join("\n")).toBe(0);
  });

  it("reports zero patchCatalogGrounding candidates on pool ids", () => {
    let needsPatch = 0;
    for (const id of POOL_IDS) {
      const ev = EVENT_CATALOG[id];
      if (!ev) continue;
      if (validateNaturalGrounding(ev) !== null) needsPatch++;
    }
    expect(needsPatch).toBe(0);
  });
});
