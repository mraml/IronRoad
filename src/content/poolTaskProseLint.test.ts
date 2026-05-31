import { describe, expect, it } from "vitest";
import { EVENT_CATALOG } from "./eventsCatalog";
import { GENERIC_POOL, GENERIC_POOL_TIER2 } from "./poolKinds";
import { inventoryPoolTaskProseIssues, validatePoolTaskProse } from "./starProseLint";

const POOL_IDS = [...GENERIC_POOL, ...GENERIC_POOL_TIER2];

describe("poolTaskProseLint", () => {
  it("pool events have no Objective: label in narrative", () => {
    const issues = inventoryPoolTaskProseIssues(EVENT_CATALOG, POOL_IDS);
    expect(issues.length, issues.slice(0, 25).join("\n")).toBe(0);
  });

  it("reports zero Objective: violations on pool ids", () => {
    let count = 0;
    for (const id of POOL_IDS) {
      const ev = EVENT_CATALOG[id];
      if (!ev) continue;
      if (validatePoolTaskProse(ev) !== null) count++;
    }
    expect(count).toBe(0);
  });
});
