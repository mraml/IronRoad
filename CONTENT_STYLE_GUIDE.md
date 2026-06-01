# Iron Road Content Style Guide

Companion to [`IRON_ROAD_SPEC.md`](IRON_ROAD_SPEC.md) §6.1. The spec owns STAR structure, grounding tokens, and cadence rules. This guide owns **prose quality**: what separates a sentence that sounds like a tank crew from one that sounds like a language model averaging across all WW2 fiction.

Use this guide when authoring new events, hand-fixing grammar, or reviewing AI-assisted prose.

---

## Quick test

Read the sentence aloud and ask: **"Could this appear in any WW2 novel, or only in a scene where this specific crew is in this specific situation right now?"**

If it could appear anywhere, rewrite it. If it names something physical, immediate, and specific to the beat, it passes.

---

## 1. Significance inflation — the #1 tell

LLMs pad stakes by framing ordinary tactical moments as historically important. In Iron Road prose this appears as thematic editorializing grafted onto a beat that should be concrete and immediate.

**Banned patterns:**

| Phrase                                          | Why it fails                                                     |
| ----------------------------------------------- | ---------------------------------------------------------------- |
| "This moment would prove pivotal…"              | Editorializes future significance instead of naming present fact |
| "A battle that underscored the brutal reality…" | Summary frame, not scene                                         |
| "The column's enduring resilience…"             | Abstract noun + abstract adjective; says nothing physical        |
| "A reminder of the cost of war"                 | Thematic caption; the player already knows the cost              |
| "Testament to the crew's bond"                  | Significance-pump; show the bond through action                  |
| "Reflects the broader struggle"                 | Contextualizes instead of grounding                              |
| "Contributing to the war effort"                | Institutional framing; no crew-level specificity                 |

**Good:** "The shell punches through the glacis. No options."
**Good:** "Three days without sleep on a tank that smells like burnt rubber and old sweat."

**Vocabulary to avoid:** `pivotal`, `crucial`, `testament to`, `underscores`, `highlights the importance`, `enduring legacy`, `indelible`, `reflects the broader`, `contributing to`, `shaping the`, `the weight of history`, `a reminder of`, `stands as a`, `serves as a`, `marks a turning point`.

---

## 2. Trailing -ing analysis clauses

LLMs append a present-participle clause to the end of a sentence to explain what the scene "means." This is the grammatical signature of significance inflation: it turns a physical fact into a lesson.

**Bad:** "The crew pushed forward, demonstrating their resolve and commitment to the mission."
**Bad:** "The tank rolled through the smoke, reflecting the chaos of the final offensive."
**Bad:** "The column halted, highlighting the vulnerability of armored units in urban terrain."

**Rule:** Situation ¶1 and atmosphere lines end on a concrete physical fact or a terse consequence — not on a clause naming an emotion, value, or historical category.

**Good:** "The tank rolls through the smoke. The far bank is anyone's guess."
**Good:** "The column halts. No street wide enough to turn around in."

---

## 3. Rule of three in descriptions

LLMs default to adjective and noun triplets because three items signals "thorough coverage." One triplet per beat is tolerable; a pattern across beats is a statistical tell.

**Bad:** "Blood, mud, and wire. Fear, exhaustion, and steel. Courage, duty, and sacrifice."
**Bad:** "The crew was tired, cold, and afraid."
**Bad (NPC):** "An experienced, weary, but resolute officer."

**Rule:** If a Situation ¶1 or atmosphere line contains an adjective or noun triplet, compress it to a single concrete image.

**Good:** "Three days without sleep on a tank that smells like burnt rubber and old sweat."
**Good (NPC):** "Collar tabs worn down to bare thread."

---

## 4. "Serves as" / "stands as" / "marks a" copula evasion

LLMs replace the verb "is" with constructions that signal significance. Watch for: `serves as`, `stands as`, `acts as`, `marks a`, `represents`, `functions as`.

**Bad:** "The crossroads serves as the main supply axis."
**Bad:** "This engagement marks a turning point in the sector."
**Bad:** "The farmhouse functions as the battalion's last covered position."

**Fix:** Use a direct verb or a physical description.

**Good:** "The crossroads runs through the main supply axis."
**Good:** "Infantry holds both sides of the crossroads."
**Good:** "The farmhouse is the last covered position before open ground."

---

## 5. Em-dash overuse

Iron Road uses em-dashes deliberately — as sharp cuts, scene pivots, and pressure breaks. The AI tell is multiple em-dashes in a single sentence, or an em-dash before a clause that only re-states what was just said.

**Bad:** "The gun — which the enemy crew had already loaded — pointed directly at the viewport — giving the driver no time to react."
**Bad:** "The column pushed forward — a desperate gamble — knowing that failure meant encirclement — and that encirclement meant death."

**Rule:** One em-dash per sentence maximum. Em-dashes cut; they do not pad.

**Good (Iron Road):** "Long gun, already dialed — your AP maybe not enough at this distance."
**Good:** "The gun is already loaded. The driver has no time." _(two clean sentences instead of padded one)_

When a sentence needs a second em-dash, split it into two sentences instead.

---

## 6. "Not just X, but also Y" negative parallelism

LLMs retroactively challenge an implied misconception to sound nuanced. This pattern is particularly out of place in terse military prose.

**Bad:** "This wasn't just a tactical retreat — it was a test of character."
**Bad:** "The crew wasn't following orders. They were making a choice."
**Bad:** "Not a vehicle. A weapon. Not a weapon. A coffin."

**Rule:** Don't pre-empt misreadings. State the fact; trust the player to feel the weight.

**Good:** "The crew pulled back. Orders or instinct — same result."

---

## 7. Synonym cycling (elegant variation)

LLMs avoid repeating nouns by rotating synonyms. In clipped military prose this reads as stilted because real crews use the same functional words.

**Bad:** "The hull... the vehicle... the machine... the iron beast..."
**Bad:** "The enemy... the Germans... the opposing force... the adversary..."

**Rule:** Pick the correct term for the beat and repeat it. Variation should serve clarity, not avoid repetition.

**Good:** "The tank" throughout a beat, not "the tank / the hull / the vehicle / the machine."
**Good:** "The gun crew" throughout, not "the gun crew / the artillerists / the enemy team."

---

## 8. Promotional / travel-guide tone

LLMs trained on marketing and tourism copy produce positively framed descriptions. In WW2 gritty prose this shows up as over-describing place beauty, over-praising crew qualities, or soft-pedaling violence.

**Bad:** "The village, nestled in the rolling hills, offered a picturesque backdrop to the grim events unfolding."
**Bad:** "The veteran crew — seasoned, skilled, and unbreakable — prepared for another engagement."
**Bad:** "The tank commanders showed remarkable adaptability in the face of overwhelming adversity."

**Rule:** Places are described by what they smell like, how they limit movement, or what hides behind them. Crew quality shows in what they do, not in adjective stacks.

**Good:** "The village smells like wet ash and something sweeter nobody names."
**Good:** "The crew has done this before. The gun is already swinging left."

---

## Iron Road voice principles — positive reference

The following examples are drawn from the current catalog and represent the target register.

| Principle                             | Catalog example                                                              |
| ------------------------------------- | ---------------------------------------------------------------------------- |
| **Physics before heroics**            | "barrel level with your belt line"                                           |
| **One sense, earned**                 | "A sharp chemical smell — someone loaded something mean."                    |
| **Consequence, not significance**     | "Brass jammed in the breech — the tank holds its breath."                    |
| **Dark humor through understatement** | "hundred-twenty-eight millimeter reasons to find another route"              |
| **Imperative choices**                | "Smoke, hull-down, or rush the emplacement before the sight picture clears." |
| **NPC: one physical tell**            | "His boots are cleaner than the road deserves."                              |
| **Short sentences for urgency**       | "The gun is already loaded. The driver has no time."                         |
| **Named specificity over category**   | "pak gun dug in at the bend" not "enemy anti-tank emplacement"               |

---

## Field-specific rules

### Situation ¶1

- One primary sense (§6.1 sensory rule)
- Ground in `{approach}` / `{place}` / `{light}` inline — no trailing token dumps (Wave 36 cadence rule)
- End on a physical fact or terse consequence; no trailing -ing analysis clause
- No significance framing ("this moment…", "a battle that…", "a scene reflecting…")
- No rule-of-three adjective stacks

### Task ¶2

- Concrete pressure: time, fuel, rounds, axis, objective woven as spoken pressure
- Do not write "the crew must decide" — the player decides; prose names the stake
- No "Objective:" label (Wave 35 rule)
- No trailing significance summary ("…or the column will fail its mission" is fine; "…underscoring the importance of the objective" is not)

### Choice labels

- Imperative mood: verb first
- Soldier vocabulary: tactical not rhetorical
- Max ~10 words; no explanatory clause after comma unless it names a concrete cost
- Bad: "Engage the enemy position to secure the route for the column."
- Good: "HE the position and push through."
- Bad: "Make the difficult decision to withdraw."
- Good: "Reverse out and regroup."

### Atmosphere (one-liner field)

- Sensory and specific; one observation
- No thematic abstractions ("the air was heavy with tension")
- Bad: "The weight of the mission hung over the crew."
- Bad: "A moment that tested resolve."
- Good: "Cordite and hot oil share the fighting compartment."
- Good: "Diesel hangs above the column — a smell you remember longer than town names."

### NPC `presenceNote`

- One physical observation: clothing condition, posture, hands, eyes, one object
- No three-part character summaries
- Bad: "An experienced, weary, but resolute officer who has seen better days."
- Good: "Collar tabs worn down to bare thread."
- Good: "Hands that haven't held a rifle this week — soft around the knuckles."

### Historical anchor Situation ¶1

- Named place as the grounding anchor (not token — the historical name is spelled out in atmosphere or narrative)
- One named tactical or geographic fact; avoid broad historical significance frames
- Bad: "A battle that would define the course of the Western Front."
- Good: "The bridge is intact. For now. Engineers are already wiring it."

---

## Enforcement summary

| Pattern                                                                                                                                                                               | Status                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Significance-inflation vocabulary (`testament to`, `underscores the`, `pivotal moment`, `serves as a`, `stands as a`, `reflects the broader`, `contributing to the`, `a reminder of`) | `BANNED_PROSE_FRAGMENTS` in `groundingProse.ts` + hard-fail in `catalogProseLint.test.ts` |
| Trailing -ing analysis clauses                                                                                                                                                        | Guidance only — not mechanically detectable without false positives                       |
| Rule of three / em-dash overuse                                                                                                                                                       | Guidance only                                                                             |
| Synonym cycling                                                                                                                                                                       | Guidance only                                                                             |
| Cursor agent prose authoring                                                                                                                                                          | `.cursor/rules/content-prose-quality.mdc`                                                 |

---

## What this guide does not own

- STAR paragraph structure → `IRON_ROAD_SPEC.md` §6.1
- Grounding token weaving and cadence → Wave 33/36 rules, `groundingProse.ts` validators
- Pool Task ¶2 `Objective:` ban → Wave 35 `validatePoolTaskProse`
- Grammar (dangling `.in {light}.`, duplicate `{place}`) → Wave 37 grammar pass
