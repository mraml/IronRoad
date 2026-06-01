import type { EventKind, RuntimeEvent } from "../engine/types";

/** Generic filler and significance-inflation phrases banned from catalog prose (Wave 32 + Content Style Guide). */
export const BANNED_PROSE_FRAGMENTS: readonly string[] = [
  "The column holds while the road decides.",
  "The crew waits on what you do next.",
  "the road asks for the real commitment",
  "the road still wants another answer",
  "Objective: {objective}. The clock on this beat does not stop",
  "decide before the ground decides for you",
  // Content Style Guide — AI significance-inflation signals
  "testament to",
  "underscores the",
  "pivotal moment",
  "reflects the broader",
  "contributing to the",
  "a reminder of",
  "serves as a",
  "stands as a",
];

export const GROUNDING_TOKEN =
  /\{place\b|\{placeName\b|\{approach\b|\{weather\b|\{timeOfDay\b|\{light\b|\{crowd\b|\{temp\b/i;

/** Wave 32 mechanical suffix — banned in Wave 33. */
export const MECHANICAL_GROUNDING_SUFFIX = /\{weather\} — \{light\} at \{place\}\.\s*$/;

/** Wave 36 — trailing token dump after em dash (bulk weave cadence). */
export const TRAILING_GROUNDING_SUFFIX =
  / — \{weather\}(?: under \{light\} at \{place\}|, \{light\} at \{place\}|, \{light\})?\.\s*$/;

/** Wave 36 — identical bulk opener on every curated beat. */
export const BULK_APPROACH_OPENER = /^\{approach\} At \{place\},/;

/** Wave 37 — orphaned `. in {light}.` fragment after a sentence-ending period. */
export const DANGLING_IN_LIGHT_SUFFIX = /\.\s+in \{light\}\.\s*$/;

/** Wave 37 — redundant ` at {place}` tail when {place} already established by the opener. */
export const DUPLICATE_PLACE_TAIL =
  / at \{place\}(?:\s+in \{light\}|\s*;\s*\{light\}|\s*—\s*\{weather\})\s*[^{]*$/;

const GROUNDING_TOKEN_KINDS = [
  "place",
  "placeName",
  "approach",
  "weather",
  "timeOfDay",
  "light",
  "crowd",
  "temp",
] as const;

const POOL_GROUNDING_KINDS: readonly EventKind[] = [
  "travel",
  "supply",
  "tank_combat",
  "infantry_combat",
  "defensive_stand",
  "offensive_assault",
  "elite_encounter",
  "historical_anchor",
  "human_moment",
  "npc_conversation",
];

const SKIP_GROUNDING_KINDS = new Set<EventKind>(["rest", "briefing", "debrief"]);

const TRAVEL_OPENERS = [
  "{approach} {weather} — {light} on {place}.",
  "At {place} in the {timeOfDay}, {weather} — {light}.",
  "{approach} The trace through {place} runs under {weather}; {light}.",
] as const;

const SUPPLY_OPENERS = [
  "{approach} {weather} hangs over {place} — {light}, and {crowd}.",
  "At {place} in the {timeOfDay}, {weather} — {light}.",
  "{approach} Supply stop at {place}; {weather}, {temp}.",
] as const;

const COMBAT_OPENERS = [
  "{approach} {weather} over {place} — contact geometry under {light}.",
  "At {place} in the {timeOfDay}, {weather} — {light} on the lane.",
  "{approach} {light} on {place}; {weather} and brass in the same breath.",
] as const;

const INLINE_WEAVES = [
  (body: string) => `{approach} {weather} over {place} — ${body} under {light}.`,
  (body: string) => `{approach} ${body} in {light} — {weather} holds over {place}.`,
  (body: string) => `{approach} ${body} — {weather} catches {place} in {light}.`,
  (body: string) => `At {place}, {weather} — ${body}; {light} in the {timeOfDay}.`,
  (body: string) => `{approach} {crowd} at {place} — ${body} under {light}.`,
  (body: string) => `{approach} ${body} under {weather} — {light} on {place}.`,
] as const;

const PEOPLE_OPENERS = [
  "{approach} {crowd} at {place} — {light} in the {timeOfDay}.",
  "{approach} {weather} — {light} at {place}; the crew feels watched.",
  "At {place}, {weather}; {light} and {crowd}.",
] as const;

const DEFAULT_OPENERS = [
  "{approach} {weather} — {light} at {place}.",
  "At {place} in the {timeOfDay}, {weather} — {light}.",
] as const;

export function situationParagraph(narrative: string): string {
  return narrative.split("\n\n")[0]?.trim() ?? "";
}

export function hasGroundingToken(text: string): boolean {
  return GROUNDING_TOKEN.test(text);
}

export function isMechanicalGroundingSuffix(situation: string): boolean {
  return MECHANICAL_GROUNDING_SUFFIX.test(situation.trim());
}

export function isTrailingGroundingSuffix(situation: string): boolean {
  return TRAILING_GROUNDING_SUFFIX.test(situation.trim());
}

export function isBulkApproachOpener(situation: string): boolean {
  return BULK_APPROACH_OPENER.test(situation.trim());
}

export function isDanglingInLightSuffix(situation: string): boolean {
  return DANGLING_IN_LIGHT_SUFFIX.test(situation.trim());
}

export function isDuplicatePlaceTail(situation: string): boolean {
  const trimmed = situation.trim();
  const count = (trimmed.match(/\{place\}/g) ?? []).length;
  return count >= 2 && DUPLICATE_PLACE_TAIL.test(trimmed);
}

export function passesSituationCadence(situation: string): boolean {
  const trimmed = situation.trim();
  if (isMechanicalGroundingSuffix(trimmed)) return false;
  if (isTrailingGroundingSuffix(trimmed)) return false;
  if (isBulkApproachOpener(trimmed)) return false;
  return true;
}

export function passesSituationGrammar(situation: string): boolean {
  const trimmed = situation.trim();
  return !isDanglingInLightSuffix(trimmed) && !isDuplicatePlaceTail(trimmed);
}

export function stripMechanicalGroundingSuffix(situation: string): string {
  return situation.replace(MECHANICAL_GROUNDING_SUFFIX, "").trim();
}

export function stripTrailingGroundingSuffix(situation: string): string {
  return situation.replace(TRAILING_GROUNDING_SUFFIX, "").trim();
}

function extractSituationBody(situation: string): string {
  let body = stripMechanicalGroundingSuffix(situation.trim());
  body = stripTrailingGroundingSuffix(body);
  body = body.replace(BULK_APPROACH_OPENER, "");
  body = body.replace(/^\{approach\} /, "");
  return body.trim();
}

function inlineWeaveSituation(body: string, catalogId: string): string {
  const weave = INLINE_WEAVES[stableIndex(catalogId, INLINE_WEAVES.length)]!;
  // Strip trailing period so patterns that append " under {light}." or " in {light} —"
  // don't produce the dangling ". under {light}." form.
  const b = body.endsWith(".") ? body.slice(0, -1) : body;
  return weave(b);
}

export function countDistinctGroundingTokens(text: string): number {
  const kinds = new Set<string>();
  for (const kind of GROUNDING_TOKEN_KINDS) {
    if (text.includes(`{${kind}}`)) kinds.add(kind);
  }
  return kinds.size;
}

export function hasApproachToken(text: string): boolean {
  return /\{approach\b/.test(text);
}

export function hasNaturalGrounding(situation: string): boolean {
  const cleaned = stripMechanicalGroundingSuffix(situation.trim());
  if (hasApproachToken(cleaned)) return true;
  return countDistinctGroundingTokens(cleaned) >= 2;
}

function stableIndex(key: string, mod: number): number {
  let h = 0;
  for (let i = 0; i < key.length; i++) {
    h = (h * 31 + key.charCodeAt(i)) >>> 0;
  }
  return mod > 0 ? h % mod : 0;
}

function openersForKind(kind: EventKind): readonly string[] {
  switch (kind) {
    case "travel":
      return TRAVEL_OPENERS;
    case "supply":
      return SUPPLY_OPENERS;
    case "tank_combat":
    case "infantry_combat":
    case "defensive_stand":
    case "offensive_assault":
    case "elite_encounter":
    case "historical_anchor":
      return COMBAT_OPENERS;
    case "human_moment":
    case "npc_conversation":
      return PEOPLE_OPENERS;
    default:
      return DEFAULT_OPENERS;
  }
}

function pickOpener(catalogId: string, kind: EventKind): string {
  const pool = openersForKind(kind);
  return pool[stableIndex(catalogId, pool.length)]!;
}

function lowercaseLead(sentence: string): string {
  const trimmed = sentence.trim();
  if (!trimmed) return trimmed;
  return trimmed.charAt(0).toLowerCase() + trimmed.slice(1);
}

/** Weave grounding tokens into Situation ¶1 without trailing mechanical suffix (Wave 33). */
export function weaveSituationParagraph(
  situation: string,
  catalogId: string,
  kind: EventKind,
): string {
  const trimmed = situation.trim();
  if (passesSituationCadence(trimmed) && hasNaturalGrounding(trimmed)) return trimmed;

  const body = extractSituationBody(trimmed);
  if (body) {
    const inline = inlineWeaveSituation(body, catalogId);
    if (passesSituationCadence(inline) && hasNaturalGrounding(inline)) return inline;
  }

  const opener = pickOpener(catalogId, kind);
  if (!body) return opener;

  return `${opener} ${lowercaseLead(body)}`.trim();
}

export function weaveStarNarrative(narrative: string, catalogId: string, kind: EventKind): string {
  const parts = narrative
    .split("\n\n")
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length === 0) {
    return weaveSituationParagraph("", catalogId, kind);
  }
  parts[0] = weaveSituationParagraph(parts[0]!, catalogId, kind);
  return parts.join("\n\n");
}

export function findBannedFragments(text: string): string[] {
  return BANNED_PROSE_FRAGMENTS.filter((frag) => text.includes(frag));
}

export function validateBannedFragments(text: string, id: string): string[] {
  return findBannedFragments(text).map((frag) => `${id}: banned fragment "${frag}"`);
}

export function validateGroundingSituation(ev: RuntimeEvent): string | null {
  if (ev.proseExempt) return null;
  if (SKIP_GROUNDING_KINDS.has(ev.kind)) return null;
  if (!POOL_GROUNDING_KINDS.includes(ev.kind)) {
    if (!ev.id.startsWith("social_") && !ev.id.startsWith("foot_")) return null;
  }
  const situation = situationParagraph(ev.narrative);
  if (hasGroundingToken(situation)) return null;
  return `${ev.id}: Situation lacks grounding token ({place}, {weather}, {timeOfDay}, etc.)`;
}

export function validateNaturalGrounding(ev: RuntimeEvent): string | null {
  if (ev.proseExempt) return null;
  if (SKIP_GROUNDING_KINDS.has(ev.kind)) return null;
  if (!POOL_GROUNDING_KINDS.includes(ev.kind)) {
    if (!ev.id.startsWith("social_") && !ev.id.startsWith("foot_")) return null;
  }

  const situation = situationParagraph(ev.narrative);
  if (isMechanicalGroundingSuffix(situation)) {
    return `${ev.id}: Situation uses mechanical grounding suffix`;
  }
  if (!hasNaturalGrounding(situation)) {
    return `${ev.id}: Situation lacks natural grounding ({approach} or 2+ tokens)`;
  }
  return null;
}

export function validateEventGroundingProse(ev: RuntimeEvent): string[] {
  const errors: string[] = [];
  const prose = [ev.narrative, ev.atmosphere ?? "", ev.stakesNote ?? ""].join("\n");
  errors.push(...validateBannedFragments(prose, ev.id));
  const naturalErr = validateNaturalGrounding(ev);
  if (naturalErr) errors.push(naturalErr);
  return errors;
}

export function inventoryPoolGroundingIssues(
  catalog: Record<string, RuntimeEvent>,
  poolIds: readonly string[],
): string[] {
  const issues: string[] = [];
  for (const id of poolIds) {
    const ev = catalog[id];
    if (!ev) continue;
    const naturalErr = validateNaturalGrounding(ev);
    if (naturalErr) issues.push(naturalErr);
  }
  return issues;
}

export function validateSituationCadence(ev: RuntimeEvent): string | null {
  if (ev.proseExempt) return null;
  if (SKIP_GROUNDING_KINDS.has(ev.kind)) return null;
  if (!POOL_GROUNDING_KINDS.includes(ev.kind)) {
    if (!ev.id.startsWith("social_") && !ev.id.startsWith("foot_")) return null;
  }

  const situation = situationParagraph(ev.narrative);
  if (isTrailingGroundingSuffix(situation)) {
    return `${ev.id}: Situation uses trailing grounding suffix`;
  }
  if (isBulkApproachOpener(situation)) {
    return `${ev.id}: Situation uses bulk approach opener`;
  }
  return null;
}

export function inventorySituationCadenceIssues(
  catalog: Record<string, RuntimeEvent>,
  poolIds: readonly string[],
): string[] {
  const issues: string[] = [];
  for (const id of poolIds) {
    const ev = catalog[id];
    if (!ev) continue;
    const err = validateSituationCadence(ev);
    if (err) issues.push(err);
  }
  return issues;
}

export function validateSituationGrammar(ev: RuntimeEvent): string | null {
  if (ev.proseExempt) return null;
  if (SKIP_GROUNDING_KINDS.has(ev.kind)) return null;
  if (!POOL_GROUNDING_KINDS.includes(ev.kind)) {
    if (!ev.id.startsWith("social_") && !ev.id.startsWith("foot_")) return null;
  }
  const situation = situationParagraph(ev.narrative);
  if (isDanglingInLightSuffix(situation)) {
    return `${ev.id}: Situation has dangling in-light suffix`;
  }
  if (isDuplicatePlaceTail(situation)) {
    return `${ev.id}: Situation has duplicate {place} tail`;
  }
  return null;
}

export function inventorySituationGrammarIssues(
  catalog: Record<string, RuntimeEvent>,
  poolIds: readonly string[],
): string[] {
  const issues: string[] = [];
  for (const id of poolIds) {
    const ev = catalog[id];
    if (!ev) continue;
    const err = validateSituationGrammar(ev);
    if (err) issues.push(err);
  }
  return issues;
}

/** Apply natural grounding weave to pool events still missing tokens after STAR patches. */
export function patchCatalogGrounding(catalog: Record<string, RuntimeEvent>): void {
  for (const id of Object.keys(catalog)) {
    const ev = catalog[id];
    if (!ev || ev.proseExempt || SKIP_GROUNDING_KINDS.has(ev.kind)) continue;
    if (!POOL_GROUNDING_KINDS.includes(ev.kind)) {
      if (!id.startsWith("social_") && !id.startsWith("foot_")) continue;
    }
    if (validateNaturalGrounding(ev) === null) continue;

    const woven = weaveStarNarrative(ev.narrative, id, ev.kind);
    if (woven === ev.narrative) continue;
    catalog[id] = { ...ev, narrative: woven };
  }
}

/** @deprecated Use weaveSituationParagraph */
export function ensureGroundingInSituation(
  situation: string,
  catalogId = "unknown",
  kind: EventKind = "travel",
): string {
  return weaveSituationParagraph(situation, catalogId, kind);
}
