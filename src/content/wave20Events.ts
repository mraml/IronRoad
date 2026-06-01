import type { RuntimeEvent } from "../engine/types";
import type { PoolKindBuckets } from "./poolKinds";
import { registerPoolKindsAndRebuildPool, registerTier2PoolKinds } from "./poolKinds";

/** Wave 20 — thin bucket fill: rest ×11, defensive ×10, offensive ×10, elite ×7 (§2.9 toward 210+ combined). */
export const WAVE20_EVENTS: Record<string, RuntimeEvent> = {
  // ─── REST TIER-1 ───────────────────────────────────────────────────────────

  gen_rest_boots_dry: {
    id: "gen_rest_boots_dry",
    kind: "rest",
    atmosphere:
      "Engine heat turns wet leather into something almost wearable.",
    narrative:
      "The driver has his boots upside-down on the engine deck. Socks pinned to the gun barrel. Nobody mentions the smell.\n\nEvery man has one boot ritual. They don't explain them to each other. That's fine.",
    choices: [
      {
        id: "rest_crew",
        label: "Rest the crew — rotate watch, let everyone sleep.",
        role: "commander",
        outcomeText: "Sleep arrives in slices. Good enough.",
        effects: [{ op: "mod_all_constitution", delta: 8 }],
      },
      {
        id: "check_engine",
        label: "Check the engine while it's warm — driver.",
        role: "driver",
        outcomeText: "Oil dark but not thick. Another hour in it.",
        effects: [
          { op: "mod_constitution", role: "driver", delta: 5 },
          { op: "mod_tank_health", delta: 3 },
        ],
      },
      {
        id: "write_letter",
        label: "Write something while it's quiet — loader.",
        role: "loader",
        outcomeText:
          "Two pages. The words come easier than they should.",
        effects: [
          { op: "mod_constitution", role: "loader", delta: 6 },
          { op: "journal", text: "Wrote home during a quiet hour.", kind: "moment" },
        ],
      },
      {
        id: "stand_watch",
        label: "Keep watch — someone should stay sharp.",
        role: "asst_driver",
        outcomeText: "Two hours of nothing. Nothing is good.",
        effects: [
          { op: "mod_constitution", role: "asst_driver", delta: -3 },
          { op: "mod_all_constitution", delta: 3 },
        ],
      },
    ],
  },

  gen_rest_ration_trade: {
    id: "gen_rest_ration_trade",
    kind: "rest",
    atmosphere:
      "Nobody wants the tinned pork. The tinned pork always comes back.",
    narrative:
      "The pork appears again. The gunner slides it to the loader without eye contact. The loader already has three from Belgium he has been trading upward for two weeks.\n\nThis is a small economy. It has its own currency and its own honour code.",
    choices: [
      {
        id: "trade",
        label: "Trade hard — loader.",
        role: "loader",
        outcomeText: "Crackers secured. The pork finds a new owner down the line.",
        effects: [
          { op: "mod_resource", key: "waterCanteens", delta: 1 },
          { op: "mod_constitution", role: "loader", delta: 4 },
        ],
      },
      {
        id: "eat_it",
        label: "Eat what you're issued — commander.",
        role: "commander",
        outcomeText: "Cold. Greasy. Done.",
        effects: [{ op: "mod_all_constitution", delta: 5 }],
      },
      {
        id: "share",
        label: "Share your extras — asst driver.",
        role: "asst_driver",
        outcomeText: "Small generosity. The crew notices without saying so.",
        effects: [{ op: "mod_all_constitution", delta: 7 }],
      },
      {
        id: "skip",
        label: "Skip the meal — gunner.",
        role: "gunner",
        dialogueLine: "I've seen what's in those tins. I'll wait.",
        outcomeText: "One less can opened. One less reminder.",
        effects: [{ op: "mod_resource", key: "waterCanteens", delta: 1 }],
      },
    ],
  },

  gen_rest_dice_game: {
    id: "gen_rest_dice_game",
    kind: "rest",
    atmosphere:
      "Foreign coins, strange dice, rules nobody agrees on. Standard procedure.",
    narrative:
      "The driver pulls a set of Panzerjäger dice from a captured satchel. Nobody speaks enough German to know the original game. They invent one on the spot.\n\nThe stakes are cigarettes. Nobody has cigarettes. The stakes are now pride. Everyone has too much of that.",
    choices: [
      {
        id: "play",
        label: "Play — commander.",
        role: "commander",
        outcomeText: "Three rounds. Two won, one a fraud. Nobody cares.",
        effects: [{ op: "mod_all_constitution", delta: 6 }],
      },
      {
        id: "referee",
        label: "Referee — set the rules — gunner.",
        role: "gunner",
        dialogueLine: "The house makes the rules. I am the house.",
        outcomeText: "Impartial. Slightly. Nobody objects.",
        effects: [
          { op: "mod_constitution", role: "gunner", delta: 5 },
          { op: "mod_all_constitution", delta: 3 },
        ],
      },
      {
        id: "sit_out",
        label: "Clean the gun while they play — asst driver.",
        role: "asst_driver",
        outcomeText: "Barrel cleaned. Conscience clear.",
        effects: [
          { op: "mod_constitution", role: "asst_driver", delta: 6 },
          { op: "mod_tank_health", delta: 2 },
        ],
      },
      {
        id: "raise_stakes",
        label: "Raise the stakes — loader.",
        role: "loader",
        outcomeText: "The pot gets interesting. So does the argument afterward.",
        effects: [
          { op: "mod_all_constitution", delta: 8 },
          { op: "mod_constitution", role: "loader", delta: -4 },
        ],
      },
    ],
  },

  gen_rest_letter_rain: {
    id: "gen_rest_letter_rain",
    kind: "rest",
    atmosphere:
      "Three weeks of post arrives at once. Rain and ink have their own opinions on what survives.",
    narrative:
      "The gunner reads his letter standing in the rain before anyone can see his face. The loader's envelope was opened and re-sealed. The censor's name is blacked out.\n\nNobody asks. Some things aren't your business even in a tank.",
    choices: [
      {
        id: "give_space",
        label: "Give everyone room — commander.",
        role: "commander",
        outcomeText: "Privacy in a four-foot hull. You do what you can.",
        effects: [{ op: "mod_all_constitution", delta: 8 }],
      },
      {
        id: "write_back",
        label: "Write back immediately — loader.",
        role: "loader",
        outcomeText: "Two pages before the rain stops. Not enough. Never enough.",
        effects: [
          { op: "mod_constitution", role: "loader", delta: 7 },
          { op: "journal", text: "Mail call in the rain.", kind: "moment" },
        ],
      },
      {
        id: "save_it",
        label: "Read yours later — asst driver.",
        role: "asst_driver",
        outcomeText: "Still sealed. You'll know when you need it.",
        effects: [{ op: "mod_constitution", role: "asst_driver", delta: 5 }],
      },
      {
        id: "read_aloud",
        label: "Read the good parts aloud — gunner.",
        role: "gunner",
        outcomeText:
          "Three jokes from his sister. One of them lands. It's enough.",
        effects: [{ op: "mod_all_constitution", delta: 9 }],
      },
    ],
  },

  gen_rest_breach_clean: {
    id: "gen_rest_breach_clean",
    kind: "rest",
    atmosphere:
      "Breach block in forty pieces. The gunner considers this a rest.",
    narrative:
      "The gunner has the breach apart on a cloth spread across the hull. A toothbrush from an abandoned farmhouse. Forty pieces, each cleaned in order, not because it needs it.\n\nThe others leave him to it. Every man has one thing that makes the war manageable. This is his.",
    choices: [
      {
        id: "leave_him",
        label: "Leave him to it — commander.",
        role: "commander",
        outcomeText: "Forty pieces become one clean mechanism.",
        effects: [
          { op: "mod_constitution", role: "gunner", delta: 8 },
          { op: "mod_all_constitution", delta: 2 },
        ],
      },
      {
        id: "help",
        label: "Hold parts — loader.",
        role: "loader",
        outcomeText: "Two men, forty pieces, no conversation needed.",
        effects: [
          { op: "mod_constitution", role: "loader", delta: 5 },
          { op: "mod_constitution", role: "gunner", delta: 5 },
        ],
      },
      {
        id: "check_oil",
        label: "Check oil levels while the engine's off — driver.",
        role: "driver",
        outcomeText: "Low but not critical. You have time.",
        effects: [
          { op: "mod_constitution", role: "driver", delta: 5 },
          { op: "mod_tank_health", delta: 4 },
        ],
      },
      {
        id: "sleep",
        label: "Sleep against the hull — asst driver.",
        role: "asst_driver",
        outcomeText: "The warm metal is better than a pillow.",
        effects: [{ op: "mod_constitution", role: "asst_driver", delta: 10 }],
      },
    ],
  },

  gen_rest_card_find: {
    id: "gen_rest_card_find",
    kind: "rest",
    atmosphere:
      "German Skat deck from a farmhouse. Seventy-two cards. No rules. That's fine.",
    narrative:
      "Skat deck. German suits. No English instructions. The asst driver spends ten minutes studying the card backs as though the rules are on the wrong side.\n\nThey play something. Probably not Skat. The argument about the rules is more entertaining than any game would be.",
    choices: [
      {
        id: "figure_it_out",
        label: "Figure out the rules — asst driver.",
        role: "asst_driver",
        outcomeText: "Close enough. Good enough. Nobody admits they lost.",
        effects: [
          { op: "mod_constitution", role: "asst_driver", delta: 6 },
          { op: "mod_all_constitution", delta: 4 },
        ],
      },
      {
        id: "make_up_game",
        label: "Invent something new — driver.",
        role: "driver",
        outcomeText: "The game has seven rules and none of them consistent. Perfect.",
        effects: [{ op: "mod_all_constitution", delta: 8 }],
      },
      {
        id: "intel_drill",
        label: "Use them for rank and recognition drill — commander.",
        role: "commander",
        outcomeText: "The gunner gets three out of five on German tank markings. Better than yesterday.",
        effects: [
          { op: "mod_all_constitution", delta: 3 },
          { op: "mod_constitution", role: "gunner", delta: 5 },
        ],
      },
      {
        id: "bet",
        label: "Bet the last cigarettes — gunner.",
        role: "gunner",
        outcomeText: "He wins two. The argument continues.",
        effects: [{ op: "mod_all_constitution", delta: 7 }],
      },
    ],
  },

  gen_rest_mud_scrape: {
    id: "gen_rest_mud_scrape",
    kind: "rest",
    atmosphere:
      "Road wheel mud. Forty pounds per side. Nobody's job and everyone's job.",
    narrative:
      "Grey clay packed tight in the track runs. Wire brush, tent peg, bare hands when the tools are gone. You work front to rear. You don't talk much.\n\nThe mud doesn't care about rank. The work takes as long as it takes.",
    choices: [
      {
        id: "systematic",
        label: "Work front-to-rear — driver.",
        role: "driver",
        outcomeText: "Every wheel clear. The tank moves lighter.",
        effects: [
          { op: "mod_tank_health", delta: 6 },
          { op: "mod_constitution", role: "driver", delta: -3 },
        ],
      },
      {
        id: "worst_first",
        label: "Hit the worst-packed wheels — asst driver.",
        role: "asst_driver",
        outcomeText: "Not perfect. Better than it was. That's something.",
        effects: [
          { op: "mod_tank_health", delta: 4 },
          { op: "mod_constitution", role: "asst_driver", delta: -2 },
        ],
      },
      {
        id: "rotate",
        label: "Rotate the crew — no one exhausts themselves — commander.",
        role: "commander",
        outcomeText: "Thirty minutes each. Everyone complains equally.",
        effects: [
          { op: "mod_tank_health", delta: 5 },
          { op: "mod_all_constitution", delta: 2 },
        ],
      },
      {
        id: "check_while_clearing",
        label: "Check roadwheels for cracks while you clear — loader.",
        role: "loader",
        outcomeText: "One cracked flange caught before it cost you a track.",
        effects: [
          { op: "mod_tank_health", delta: 8 },
          { op: "mod_constitution", role: "loader", delta: -5 },
        ],
      },
    ],
  },

  // ─── REST TIER-2 ───────────────────────────────────────────────────────────

  gen2_rest_boot_repair: {
    id: "gen2_rest_boot_repair",
    kind: "rest",
    atmosphere:
      "Leather, wire, a bent nail, and patience. The loader has been carrying all four.",
    narrative:
      "The loader pulls a finishing nail and some wire from his breast pocket. He has been carrying them since a cobbler's shop two towns back, waiting for a slow hour.\n\nThe sole goes back on. It will hold a week. Better than barefoot, which was becoming a real possibility.",
    choices: [
      {
        id: "fix_right",
        label: "Fix it properly — loader.",
        role: "loader",
        outcomeText: "One solid weld of leather and wire. It holds.",
        effects: [{ op: "mod_constitution", role: "loader", delta: 9 }],
      },
      {
        id: "jury_rig",
        label: "Jury-rig it fast — asst driver.",
        role: "asst_driver",
        outcomeText: "Five minutes. Two days of walking. Probably.",
        effects: [
          { op: "mod_constitution", role: "asst_driver", delta: 3 },
          { op: "mod_constitution", role: "loader", delta: 5 },
        ],
      },
      {
        id: "supply",
        label: "Draw replacement boots from supply — commander.",
        role: "commander",
        outcomeText: "Paperwork. Two hours. Clean soles.",
        effects: [
          { op: "mod_resource", key: "waterCanteens", delta: -1 },
          { op: "mod_constitution", role: "loader", delta: 10 },
        ],
      },
      {
        id: "leave_it",
        label: "Leave it — gunner.",
        role: "gunner",
        outcomeText: "No time spent. Same boots. Same problem tomorrow.",
        effects: [{ op: "mod_constitution", role: "gunner", delta: 4 }],
      },
    ],
  },

  gen2_rest_old_newspaper: {
    id: "gen2_rest_old_newspaper",
    kind: "rest",
    atmosphere:
      "Stars and Stripes, six weeks old. The funnies are still funny. The scores mean nothing.",
    narrative:
      "A stack of back issues from somewhere down the supply chain. The gunner reads the sports scores for games already played and outcomes already closed. The driver does the crossword wrong on purpose.\n\nOld news is still news if you haven't seen it. The crossword is still personal.",
    choices: [
      {
        id: "read_quiet",
        label: "Read in peace — driver.",
        role: "driver",
        outcomeText: "Forty minutes of yesterday. It helps.",
        effects: [{ op: "mod_constitution", role: "driver", delta: 8 }],
      },
      {
        id: "read_aloud",
        label: "Read the headlines aloud — commander.",
        role: "commander",
        outcomeText: "Three cheers and one argument. Good enough.",
        effects: [{ op: "mod_all_constitution", delta: 6 }],
      },
      {
        id: "fire",
        label: "Use it for fire-starting — asst driver.",
        role: "asst_driver",
        outcomeText: "Warmth for twenty minutes. Worth it.",
        effects: [
          { op: "mod_all_constitution", delta: 4 },
          { op: "mod_constitution", role: "asst_driver", delta: 3 },
        ],
      },
      {
        id: "keep_crossword",
        label: "Keep the crossword — loader.",
        role: "loader",
        outcomeText: "Eleven across, still blank. He'll get back to it.",
        effects: [
          { op: "mod_constitution", role: "loader", delta: 6 },
          { op: "journal", text: "Six-week-old paper. Crossword still blank.", kind: "moment" },
        ],
      },
    ],
  },

  gen2_rest_horizon_watch: {
    id: "gen2_rest_horizon_watch",
    kind: "rest",
    atmosphere:
      "Nothing on the horizon. That is enough for right now.",
    narrative:
      "The commander stands on the hull for ten minutes. No binoculars. No map. Just the treeline doing nothing unusual.\n\nThe crew doesn't call him down. They've learned the rhythm. Some commanders need to look at nothing for a while before they can see the rest clearly.",
    choices: [
      {
        id: "watch_alone",
        label: "Stand watch alone — commander.",
        role: "commander",
        outcomeText: "Ten minutes of nothing. He comes back better.",
        effects: [{ op: "mod_constitution", role: "commander", delta: 10 }],
      },
      {
        id: "join_him",
        label: "Join him — gunner.",
        role: "gunner",
        outcomeText: "Two men watching nothing together. Nobody says a word.",
        effects: [
          { op: "mod_constitution", role: "gunner", delta: 7 },
          { op: "mod_constitution", role: "commander", delta: 6 },
        ],
      },
      {
        id: "rest_below",
        label: "Sleep below while he watches — driver.",
        role: "driver",
        outcomeText: "He watches. You sleep. That's the deal.",
        effects: [{ op: "mod_constitution", role: "driver", delta: 10 }],
      },
      {
        id: "stay_busy",
        label: "Keep your hands occupied — loader.",
        role: "loader",
        outcomeText: "Small tasks. Quiet hands. Clear head.",
        effects: [
          { op: "mod_constitution", role: "loader", delta: 6 },
          { op: "mod_tank_health", delta: 2 },
        ],
      },
    ],
  },

  gen2_rest_shave_water: {
    id: "gen2_rest_shave_water",
    kind: "rest",
    atmosphere:
      "Warm water. One razor between five. Forty minutes of standing in line.",
    narrative:
      "The loader heated a mess tin over the exhaust pipe. Forty minutes. One razor passed around in rank order, then reverse order, until nobody could remember what the original sequence was.\n\nA proper shave is a small civilization. They hold onto it while they can.",
    choices: [
      {
        id: "enforce_rotation",
        label: "Keep the order fair — commander.",
        role: "commander",
        outcomeText: "Everyone shaves. Nobody complains. Briefly.",
        effects: [{ op: "mod_all_constitution", delta: 8 }],
      },
      {
        id: "skip",
        label: "Skip it — asst driver.",
        role: "asst_driver",
        outcomeText: "He saves the time. The stubble stays.",
        effects: [{ op: "mod_constitution", role: "asst_driver", delta: 3 }],
      },
      {
        id: "more_water",
        label: "Heat a second tin — driver.",
        role: "driver",
        outcomeText: "Second round. Warmer water. Better result.",
        effects: [
          { op: "mod_all_constitution", delta: 10 },
          { op: "mod_constitution", role: "driver", delta: -2 },
        ],
      },
      {
        id: "go_first",
        label: "Go first — gunner.",
        role: "gunner",
        dialogueLine: "Rank has its privileges. One of them is warm water.",
        outcomeText: "Cleanest shave of the week. Worth the argument.",
        effects: [{ op: "mod_constitution", role: "gunner", delta: 8 }],
      },
    ],
  },

  // ─── DEFENSIVE TIER-1 ──────────────────────────────────────────────────────

  gen_defensive_dawn_probe: {
    id: "gen_defensive_dawn_probe",
    kind: "defensive_stand",
    atmosphere:
      "The stillness just before it breaks has a sound of its own.",
    stakes: "elevated",
    stakesNote: "First contact tempo sets everything that follows.",
    narrative:
      "{approach} {weather} over {place} — shapes at the wire — dawn probe, testing your discipline under {light}.\n\nHold and count numbers, or break contact before the main body learns what you have.",
    useDice: true,
    choices: [
      {
        id: "hold",
        label: "Hold fire — wait for numbers — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "cautious",
        outcomeText: "Shapes resolve. Numbers confirmed. You fire when you know.",
        effects: [{ op: "mod_all_constitution", delta: -4 }],
      },
      {
        id: "fire_early",
        label: "HE on movement — don't let them settle — gunner.",
        role: "gunner",
        modifierBonus: -1,
        choiceRisk: "aggressive",
        outcomeText: "The wire catches fire. They scatter or they don't.",
        effects: [{ op: "spend_ammo", ammo: "HE", amount: 1 }],
      },
      {
        id: "illuminate",
        label: "Pop illumination — see before you shoot — asst driver.",
        role: "asst_driver",
        modifierBonus: 0,
        choiceRisk: "tactical",
        outcomeText: "Light bleeds over the wire. Now you know.",
        effects: [{ op: "mod_resource", key: "smallArmsMags", delta: -1 }],
      },
      {
        id: "pre_stage",
        label: "Pre-stage rounds for rapid fire — loader.",
        role: "loader",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "Three rounds in nine seconds. That's the window you need.",
        effects: [
          { op: "mod_constitution", role: "loader", delta: -4 },
          { op: "mod_all_constitution", delta: 3 },
        ],
      },
    ],
  },

  gen_defensive_reverse_slope: {
    id: "gen_defensive_reverse_slope",
    kind: "defensive_stand",
    atmosphere:
      "The hill eats the line of sight. Good for you. Good for them.",
    stakes: "elevated",
    stakesNote: "Blind country cuts both ways — discipline decides the advantage.",
    narrative:
      "{approach} {crowd} at {place} — reverse slope defense — high ground breaks contact geometry under {light}.\n\nFire from blind country or let them crest and show numbers first. Both answers cost something.",
    useDice: true,
    choices: [
      {
        id: "wait_crest",
        label: "Wait for the crest — identify before committing — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "cautious",
        outcomeText: "They crest. You fire. The advantage was worth the wait.",
        effects: [{ op: "mod_all_constitution", delta: -3 }],
      },
      {
        id: "shift_hull",
        label: "Shift up-slope — give the gunner a better angle — driver.",
        role: "driver",
        modifierBonus: -1,
        choiceRisk: "aggressive",
        outcomeText: "Twenty feet up. Better angle. Exposed hull.",
        effects: [{ op: "mod_tank_health", delta: -6 }],
      },
      {
        id: "pre_range",
        label: "Pre-range the probable approach — gunner.",
        role: "gunner",
        modifierBonus: 0,
        choiceRisk: "tactical",
        outcomeText: "Range cards done. When they appear, you are already on them.",
        effects: [{ op: "spend_ammo", ammo: "HE", amount: 1 }],
      },
      {
        id: "steady_crew",
        label: "Steady the crew — keep them quiet — loader.",
        role: "loader",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "Quiet hull. Steady hands. That is the only edge you have here.",
        effects: [
          { op: "mod_constitution", role: "loader", delta: -3 },
          { op: "mod_all_constitution", delta: 4 },
        ],
      },
    ],
  },

  gen_defensive_smoke_wall: {
    id: "gen_defensive_smoke_wall",
    kind: "defensive_stand",
    atmosphere:
      "White smoke turns the field into a guessing game. Both sides are guessing.",
    stakes: "elevated",
    stakesNote: "Smoke blind — the attack is in there somewhere.",
    narrative:
      "{approach} {crowd} at {place} — enemy WP wall — visibility down, contact geometry gone under {light}.\n\n{objective} is behind you. The attack is inside the smoke.",
    useDice: true,
    choices: [
      {
        id: "hold_pos",
        label: "Hold position — let smoke clear — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "cautious",
        outcomeText: "You wait. They come out of the white. You are ready.",
        effects: [{ op: "mod_all_constitution", delta: -2 }],
      },
      {
        id: "reposition",
        label: "Reposition while blind — driver.",
        role: "driver",
        modifierBonus: -1,
        choiceRisk: "aggressive",
        outcomeText: "Movement in smoke. You find the new line.",
        effects: [
          { op: "mod_tank_health", delta: -5 },
          { op: "mod_all_constitution", delta: 2 },
        ],
      },
      {
        id: "blind_he",
        label: "HE on fixed lines into the smoke — gunner.",
        role: "gunner",
        modifierBonus: 0,
        choiceRisk: "tactical",
        outcomeText: "Rounds land on where they should be. Something responds.",
        effects: [{ op: "spend_ammo", ammo: "HE", amount: 2 }],
      },
      {
        id: "mg_fixed",
        label: "Machine gun on fixed lines — asst driver.",
        role: "asst_driver",
        modifierBonus: 0,
        choiceRisk: "tactical",
        outcomeText: "Tracers stitch the smoke. The sound changes.",
        effects: [{ op: "mod_resource", key: "smallArmsMags", delta: -2 }],
      },
    ],
  },

  gen_defensive_arty_walk: {
    id: "gen_defensive_arty_walk",
    kind: "defensive_stand",
    atmosphere:
      "Walking artillery. Each burst is the next one's range card.",
    stakes: "elevated",
    stakesNote: "Move and lose ground, hold and eat the next bracket.",
    narrative:
      "{approach} artillery walking the ridge under {weather} — {light} on {place}. Each burst closer than the last.\n\nMove and lose the position. Hold and wait for the bracket to land on you.",
    useDice: true,
    choices: [
      {
        id: "move_between",
        label: "Move after each burst — driver.",
        role: "driver",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "Treads grind. Shells hit empty ground.",
        effects: [{ op: "mod_tank_health", delta: -5 }],
      },
      {
        id: "hold_pray",
        label: "Hold the position — commander.",
        role: "commander",
        modifierBonus: -1,
        choiceRisk: "cautious",
        outcomeText: "You hold. The bracket lands close. Close is not on.",
        effects: [{ op: "mod_all_constitution", delta: -6 }],
      },
      {
        id: "dig_in",
        label: "Dig the crew into shell scrapes — loader.",
        role: "loader",
        modifierBonus: 0,
        choiceRisk: "cautious",
        outcomeText: "Scraped earth. Shrapnel whispers overhead.",
        effects: [
          { op: "mod_all_constitution", delta: -4 },
          { op: "mod_constitution", role: "loader", delta: -4 },
        ],
      },
      {
        id: "counter_battery",
        label: "Call counter-battery — get air on the guns — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "aggressive",
        outcomeText: "Net call goes through. Artillery stops after the third bracket.",
        effects: [{ op: "mod_all_constitution", delta: 5 }],
      },
    ],
  },

  gen_defensive_infantry_surge: {
    id: "gen_defensive_infantry_surge",
    kind: "defensive_stand",
    atmosphere:
      "Faces in the wire. More faces behind them.",
    stakes: "elevated",
    stakesNote: "Ammunition and nerve burn at the same rate here.",
    narrative:
      "{approach} {crowd} at {place} — infantry surge without armour support — mass approach under {light}.\n\n{objective} keeps you here. How much ammunition that is worth is your call.",
    useDice: true,
    choices: [
      {
        id: "he_mass",
        label: "HE into the mass — gunner.",
        role: "gunner",
        modifierBonus: 0,
        choiceRisk: "aggressive",
        outcomeText: "The field clears. The cost is visible in the brass.",
        effects: [
          { op: "spend_ammo", ammo: "HE", amount: 2 },
          { op: "mod_all_constitution", delta: -5 },
        ],
      },
      {
        id: "mg_sustained",
        label: "Sustained machine gun — hold the wave — asst driver.",
        role: "asst_driver",
        modifierBonus: 0,
        choiceRisk: "tactical",
        outcomeText: "The gun overheats before they stop coming.",
        effects: [{ op: "mod_resource", key: "smallArmsMags", delta: -3 }],
      },
      {
        id: "withdraw",
        label: "Withdraw to better ground — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "cautious",
        outcomeText: "Ground traded for time. Both are renewable.",
        effects: [{ op: "mod_all_constitution", delta: 3 }],
      },
      {
        id: "hull_down",
        label: "Hold hull-down and make them pay for every metre — driver.",
        role: "driver",
        modifierBonus: 1,
        choiceRisk: "cautious",
        outcomeText: "The slope costs them. The hull stays below the sightline.",
        effects: [
          { op: "mod_tank_health", delta: -4 },
          { op: "mod_all_constitution", delta: 4 },
        ],
      },
    ],
  },

  gen_defensive_fallback_call: {
    id: "gen_defensive_fallback_call",
    kind: "defensive_stand",
    atmosphere:
      "The order says pull back. The ground says make them pay first.",
    stakes: "elevated",
    stakesNote: "Timing the withdrawal matters as much as the decision itself.",
    narrative:
      "{approach} fallback ordered under {weather} — {light} on {place}. The line is thin and they know it.\n\nThe order came from above. The timing is still yours.",
    useDice: true,
    choices: [
      {
        id: "comply",
        label: "Execute the withdrawal now — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "cautious",
        outcomeText: "Clean. Disciplined. The rear element has a lane.",
        effects: [{ op: "mod_all_constitution", delta: 3 }],
      },
      {
        id: "delay",
        label: "Hold one more minute — driver.",
        role: "driver",
        modifierBonus: -1,
        choiceRisk: "aggressive",
        outcomeText: "One more minute. Salvage and a story, if you make it.",
        effects: [
          { op: "add_salvage", amount: 4 },
          { op: "mod_tank_health", delta: -8 },
        ],
      },
      {
        id: "cover",
        label: "Cover the infantry withdrawal with HE — loader.",
        role: "loader",
        modifierBonus: 0,
        choiceRisk: "tactical",
        outcomeText: "They move. You cover. Everyone gets out.",
        effects: [{ op: "spend_ammo", ammo: "HE", amount: 2 }],
      },
      {
        id: "long_suppression",
        label: "Long-range suppression while backing — gunner.",
        role: "gunner",
        modifierBonus: 0,
        choiceRisk: "tactical",
        outcomeText: "AP at max range. Keep their heads down while treads reverse.",
        effects: [{ op: "spend_ammo", ammo: "AP", amount: 2 }],
      },
    ],
  },

  // ─── DEFENSIVE TIER-2 ──────────────────────────────────────────────────────

  gen2_defensive_tank_ditch: {
    id: "gen2_defensive_tank_ditch",
    kind: "defensive_stand",
    atmosphere:
      "Anti-tank ditch. Clean geometry. Fatal if you lose it.",
    stakes: "elevated",
    stakesNote: "Hold the near bank or lose the chokepoint.",
    narrative:
      "{approach} tank ditch line under {weather} — {light} on {place}. The ditch cuts the approach.\n\nHold the near bank or let them fill it; neither answer is free.",
    useDice: true,
    choices: [
      {
        id: "hold_bank",
        label: "Hold the near bank — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "cautious",
        outcomeText: "The ditch holds. They pay to cross it.",
        effects: [{ op: "mod_all_constitution", delta: -3 }],
      },
      {
        id: "ap_crossing",
        label: "AP on crossing attempts — gunner.",
        role: "gunner",
        modifierBonus: 0,
        choiceRisk: "aggressive",
        outcomeText: "Each attempt answered. The ditch buys time.",
        effects: [{ op: "spend_ammo", ammo: "AP", amount: 2 }],
      },
      {
        id: "reposition",
        label: "Shift position along the bank — driver.",
        role: "driver",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "New angle. Unpredictable. Good.",
        effects: [{ op: "mod_tank_health", delta: -4 }],
      },
    ],
  },

  gen2_defensive_churchyard: {
    id: "gen2_defensive_churchyard",
    kind: "defensive_stand",
    atmosphere:
      "Stone walls thick enough to matter. Old ground that keeps secrets.",
    stakes: "elevated",
    stakesNote: "Good field of fire. High cost to abandon.",
    narrative:
      "{approach} stone churchyard defense — wall and elevation — {weather} catches {place} in {light}.\n\nThe field of fire is clean. What it costs to hold it is not written on any map.",
    useDice: true,
    choices: [
      {
        id: "wall_anchor",
        label: "Anchor behind the wall — driver.",
        role: "driver",
        modifierBonus: 1,
        choiceRisk: "cautious",
        outcomeText: "Stone between you and the gun. Good stone.",
        effects: [{ op: "mod_tank_health", delta: 3 }],
      },
      {
        id: "he_approach",
        label: "HE on the approach before they set — gunner.",
        role: "gunner",
        modifierBonus: 0,
        choiceRisk: "aggressive",
        outcomeText: "They scatter. Some come back. You wait.",
        effects: [{ op: "spend_ammo", ammo: "HE", amount: 2 }],
      },
      {
        id: "hold_fire",
        label: "Hold fire until they commit — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "Discipline holds. They commit. You answer.",
        effects: [{ op: "mod_all_constitution", delta: -3 }],
      },
      {
        id: "wp_screen",
        label: "WP screen on the flank — loader.",
        role: "loader",
        modifierBonus: 0,
        choiceRisk: "tactical",
        outcomeText: "Grey flank. They cannot see what you are doing.",
        effects: [{ op: "spend_ammo", ammo: "WP", amount: 1 }],
      },
    ],
  },

  gen2_defensive_crossfire_set: {
    id: "gen2_defensive_crossfire_set",
    kind: "defensive_stand",
    atmosphere:
      "Three positions, two sight lines, one overlapping field of fire. Clean.",
    stakes: "elevated",
    stakesNote: "Geometry is good — hold long enough to use it.",
    narrative:
      "{approach} {crowd} at {place} — crossfire geometry — three positions with overlapping arcs under {light}.\n\n{objective} anchors you here. The geometry is good. The question is how long you stay in it.",
    useDice: true,
    choices: [
      {
        id: "coordinate",
        label: "Coordinate all three positions — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "Three guns speak at once. The approach collapses.",
        effects: [{ op: "mod_all_constitution", delta: -4 }],
      },
      {
        id: "primary_arc",
        label: "Take the primary arc — gunner.",
        role: "gunner",
        modifierBonus: 0,
        choiceRisk: "aggressive",
        outcomeText: "Your arc. Your rounds. The others cover the flanks.",
        effects: [
          { op: "spend_ammo", ammo: "HE", amount: 2 },
          { op: "mod_constitution", role: "gunner", delta: -4 },
        ],
      },
      {
        id: "hold_angle",
        label: "Hold hull angle for the flanking arc — driver.",
        role: "driver",
        modifierBonus: 1,
        choiceRisk: "cautious",
        outcomeText: "The hull holds the line. The flank stays clean.",
        effects: [{ op: "mod_constitution", role: "driver", delta: -4 }],
      },
    ],
  },

  gen2_defensive_flare_wire: {
    id: "gen2_defensive_flare_wire",
    kind: "defensive_stand",
    atmosphere:
      "Wire and flares on the defensive line. Someone did good work here.",
    stakes: "elevated",
    stakesNote: "Wire buys seconds. Seconds buy choices.",
    narrative:
      "{approach} wire and flare line under {weather} — {light} on {place}. Trip-lines across the approach.\n\nThe line fires when they move. Hold your nerve and let the wire do its job.",
    useDice: true,
    choices: [
      {
        id: "wait_wire",
        label: "Hold fire until the wire fires — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "cautious",
        outcomeText: "Flare pops. Target illuminated. Fire.",
        effects: [{ op: "mod_all_constitution", delta: -3 }],
      },
      {
        id: "mg_on_flare",
        label: "MG burst on every flare — asst driver.",
        role: "asst_driver",
        modifierBonus: 0,
        choiceRisk: "aggressive",
        outcomeText: "Tracers answer every light. Something stops moving.",
        effects: [{ op: "mod_resource", key: "smallArmsMags", delta: -2 }],
      },
      {
        id: "he_early",
        label: "HE before they reach the wire — gunner.",
        role: "gunner",
        modifierBonus: -1,
        choiceRisk: "aggressive",
        outcomeText: "Early round. They scatter. Some reach the wire anyway.",
        effects: [{ op: "spend_ammo", ammo: "HE", amount: 1 }],
      },
    ],
  },

  // ─── OFFENSIVE TIER-1 ──────────────────────────────────────────────────────

  gen_offensive_village_push: {
    id: "gen_offensive_village_push",
    kind: "offensive_assault",
    atmosphere:
      "A village. Houses. None of them empty.",
    stakes: "elevated",
    stakesNote: "Infantry and tank need each other here — neither works alone.",
    narrative:
      "{approach} {crowd} at {place} — village push — infantry tight on the flanks, every window an argument under {light}.\n\n{objective} past the square. The infantry needs you close; you need them to clear what you cannot see.",
    useDice: true,
    choices: [
      {
        id: "support_by_fire",
        label: "Support by fire — let infantry take the near buildings — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "cautious",
        outcomeText: "Your gun covers the street. Their boots clear the rooms.",
        effects: [{ op: "spend_ammo", ammo: "HE", amount: 2 }],
      },
      {
        id: "drive_center",
        label: "Drive the main street — force the issue — driver.",
        role: "driver",
        modifierBonus: -1,
        choiceRisk: "aggressive",
        outcomeText: "Buildings close on both sides. Speed is the only armour.",
        effects: [
          { op: "mod_tank_health", delta: -8 },
          { op: "add_salvage", amount: 3 },
        ],
      },
      {
        id: "he_window",
        label: "HE on active window positions — gunner.",
        role: "gunner",
        modifierBonus: 0,
        choiceRisk: "tactical",
        outcomeText: "Three windows silenced. Two more open.",
        effects: [{ op: "spend_ammo", ammo: "HE", amount: 2 }],
      },
      {
        id: "loader_smoke",
        label: "WP smoke on the crossroads — loader.",
        role: "loader",
        modifierBonus: 0,
        choiceRisk: "tactical",
        outcomeText: "Grey square. Infantry moves through the gap.",
        effects: [{ op: "spend_ammo", ammo: "WP", amount: 1 }],
      },
    ],
  },

  gen_offensive_open_ground: {
    id: "gen_offensive_open_ground",
    kind: "offensive_assault",
    atmosphere:
      "Flat ground. Nowhere to hide. The geometry is honest about it.",
    stakes: "elevated",
    stakesNote: "Speed is armour here — nothing else is.",
    narrative:
      "{approach} {weather} over {place} — open field assault — no cover, full visibility, everyone exposed under {light}.\n\n{objective} on the far side of the worst ground on the map today.",
    useDice: true,
    choices: [
      {
        id: "drive_hard",
        label: "Drive hard and fast — no hesitation — driver.",
        role: "driver",
        modifierBonus: -1,
        choiceRisk: "aggressive",
        outcomeText: "Treads hammer flat ground. Speed is the argument.",
        effects: [
          { op: "mod_tank_health", delta: -7 },
          { op: "add_salvage", amount: 4 },
        ],
      },
      {
        id: "smoke_screen",
        label: "Smoke screen — lay it and move — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "Grey wall. You move through it. Most of you.",
        effects: [{ op: "spend_ammo", ammo: "WP", amount: 2 }],
      },
      {
        id: "suppress_far",
        label: "Suppress far tree line — gunner.",
        role: "gunner",
        modifierBonus: 0,
        choiceRisk: "tactical",
        outcomeText: "HE keeps heads down while the column crosses.",
        effects: [
          { op: "spend_ammo", ammo: "HE", amount: 2 },
          { op: "mod_constitution", role: "gunner", delta: -4 },
        ],
      },
      {
        id: "loader_stages",
        label: "Stage rounds for sustained fire — loader.",
        role: "loader",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "Six rounds in twenty seconds. The tree line quiets.",
        effects: [
          { op: "spend_ammo", ammo: "HE", amount: 3 },
          { op: "mod_constitution", role: "loader", delta: -6 },
          { op: "add_salvage", amount: 3 },
        ],
      },
    ],
  },

  gen_offensive_junction_grab: {
    id: "gen_offensive_junction_grab",
    kind: "offensive_assault",
    atmosphere:
      "Road junction. Whoever holds it routes the rest of the campaign.",
    stakes: "elevated",
    stakesNote: "Contested, close, expensive — but the objective owns three roads.",
    narrative:
      "{approach} {crowd} at {place} — road junction — contested, close, and the regiment needs it today under {light}.\n\n{objective} means three roads. Seize it or the column detours for a week.",
    useDice: true,
    choices: [
      {
        id: "rapid_assault",
        label: "Rapid assault — take it before they consolidate — driver.",
        role: "driver",
        modifierBonus: 0,
        choiceRisk: "aggressive",
        outcomeText: "Fast is right. The junction is yours before anyone argues.",
        effects: [
          { op: "mod_tank_health", delta: -6 },
          { op: "add_salvage", amount: 3 },
        ],
      },
      {
        id: "coordinated",
        label: "Coordinate with infantry — cover both approaches — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "Both lanes. Clean sweep. Nobody left to contest it.",
        effects: [
          { op: "spend_ammo", ammo: "HE", amount: 2 },
          { op: "mod_all_constitution", delta: -3 },
        ],
      },
      {
        id: "he_center",
        label: "HE on the central position — gunner.",
        role: "gunner",
        modifierBonus: 0,
        choiceRisk: "aggressive",
        outcomeText: "The centre clears. The flanks still argue.",
        effects: [{ op: "spend_ammo", ammo: "HE", amount: 2 }],
      },
      {
        id: "wp_approach",
        label: "WP on the near approach — loader.",
        role: "loader",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "Grey smoke at the junction. Infantry moves through clean.",
        effects: [{ op: "spend_ammo", ammo: "WP", amount: 1 }],
      },
    ],
  },

  gen_offensive_rubble_street: {
    id: "gen_offensive_rubble_street",
    kind: "offensive_assault",
    atmosphere:
      "Every window above you. Every doorway a decision.",
    stakes: "elevated",
    stakesNote: "Rubble fighting — no clean lines, no safe ground.",
    narrative:
      "{approach} rubble street — broken walls and fighting geometry — {weather} catches {place} in {light}.\n\n{objective} past the next intersection. Infantry clears; you follow or you cover.",
    useDice: true,
    choices: [
      {
        id: "follow_infantry",
        label: "Follow infantry through the rubble — driver.",
        role: "driver",
        modifierBonus: 0,
        choiceRisk: "cautious",
        outcomeText: "Boots first. Tank second. It works, mostly.",
        effects: [{ op: "mod_tank_health", delta: -5 }],
      },
      {
        id: "overwatch",
        label: "Hold overwatch — gun on the far intersection — gunner.",
        role: "gunner",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "The crossing stays quiet while your gun watches it.",
        effects: [{ op: "mod_constitution", role: "gunner", delta: -4 }],
      },
      {
        id: "he_walls",
        label: "HE on suspected wall positions — commander.",
        role: "commander",
        modifierBonus: -1,
        choiceRisk: "aggressive",
        outcomeText: "Rubble becomes more rubble. Resistance drops.",
        effects: [
          { op: "spend_ammo", ammo: "HE", amount: 3 },
          { op: "add_salvage", amount: 2 },
        ],
      },
      {
        id: "asst_mg",
        label: "Machine gun on every muzzle flash — asst driver.",
        role: "asst_driver",
        modifierBonus: 0,
        choiceRisk: "aggressive",
        outcomeText: "You answer every flash. The rubble gets quieter.",
        effects: [{ op: "mod_resource", key: "smallArmsMags", delta: -3 }],
      },
    ],
  },

  gen_offensive_canal_bank: {
    id: "gen_offensive_canal_bank",
    kind: "offensive_assault",
    atmosphere:
      "The canal is a door without a handle. Someone will find one.",
    stakes: "elevated",
    stakesNote: "Assault stalled — engineers working, everyone exposed.",
    narrative:
      "{approach} {crowd} at {place} — canal bank — engineers on the bridge approach, assault stalled under {light}.\n\n{objective} is across. Who goes first sets the terms for everyone behind them.",
    useDice: true,
    choices: [
      {
        id: "fire_support",
        label: "Suppress the far bank — cover the engineers — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "HE on the far bank. Engineers work. Bridge holds.",
        effects: [{ op: "spend_ammo", ammo: "HE", amount: 3 }],
      },
      {
        id: "swim",
        label: "Find a ford — driver.",
        role: "driver",
        modifierBonus: -1,
        choiceRisk: "aggressive",
        outcomeText: "The ford is soft but passable. First across.",
        effects: [
          { op: "mod_tank_health", delta: -8 },
          { op: "add_salvage", amount: 4 },
        ],
      },
      {
        id: "wp_bank",
        label: "WP on the far bank — blind their observation — gunner.",
        role: "gunner",
        modifierBonus: 0,
        choiceRisk: "tactical",
        outcomeText: "Grey bank. The engineers get thirty seconds.",
        effects: [{ op: "spend_ammo", ammo: "WP", amount: 2 }],
      },
      {
        id: "loader_ap",
        label: "AP on any armour showing on the far side — loader.",
        role: "loader",
        modifierBonus: 1,
        choiceRisk: "aggressive",
        outcomeText: "One shot. One answer. The far bank goes quiet.",
        effects: [{ op: "spend_ammo", ammo: "AP", amount: 2 }],
      },
    ],
  },

  gen_offensive_flank_arc: {
    id: "gen_offensive_flank_arc",
    kind: "offensive_assault",
    atmosphere:
      "Wide arc. Hard march. Clean shot at the flank if you reach it.",
    stakes: "elevated",
    stakesNote: "Get there before they turn to face you — the flank only lasts seconds.",
    narrative:
      "{approach} {weather} over {place} — flanking arc — wide movement away from the main advance under {light}.\n\n{objective} from the unguarded side. Get there before they adjust.",
    useDice: true,
    choices: [
      {
        id: "hard_drive",
        label: "Drive hard on the arc — driver.",
        role: "driver",
        modifierBonus: 0,
        choiceRisk: "aggressive",
        outcomeText: "You reach the flank position before they see the angle.",
        effects: [
          { op: "mod_tank_health", delta: -6 },
          { op: "mod_constitution", role: "driver", delta: -4 },
        ],
      },
      {
        id: "coordinate_timing",
        label: "Time the arc with the main assault — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "Two forces. One moment. The line breaks.",
        effects: [
          { op: "spend_ammo", ammo: "HE", amount: 2 },
          { op: "mod_all_constitution", delta: -3 },
        ],
      },
      {
        id: "ap_flank",
        label: "AP on the exposed flank armour — gunner.",
        role: "gunner",
        modifierBonus: 0,
        choiceRisk: "aggressive",
        outcomeText: "The flank is unarmoured where it matters. Your round finds it.",
        effects: [{ op: "spend_ammo", ammo: "AP", amount: 2 }],
      },
      {
        id: "asst_mg_suppress",
        label: "MG to suppress infantry on the arc — asst driver.",
        role: "asst_driver",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "Infantry keeps its head down while the tank gets into position.",
        effects: [{ op: "mod_resource", key: "smallArmsMags", delta: -2 }],
      },
    ],
  },

  // ─── OFFENSIVE TIER-2 ──────────────────────────────────────────────────────

  gen2_offensive_factory_block: {
    id: "gen2_offensive_factory_block",
    kind: "offensive_assault",
    atmosphere:
      "Factory district. Brick thick enough to stop everything, including light.",
    stakes: "elevated",
    stakesNote: "Cover everywhere — they have it too.",
    narrative:
      "{approach} {weather} over {place} — factory district — brick cover everywhere, no clean angles under {light}.\n\n{objective} in the compound. Every wall is a weapon until you own the building.",
    useDice: true,
    choices: [
      {
        id: "breach_wall",
        label: "HE through the factory wall — gunner.",
        role: "gunner",
        modifierBonus: 0,
        choiceRisk: "aggressive",
        outcomeText: "Brick falls. Infantry goes through the hole.",
        effects: [{ op: "spend_ammo", ammo: "HE", amount: 3 }],
      },
      {
        id: "enter_gate",
        label: "Drive through the main gate — driver.",
        role: "driver",
        modifierBonus: -1,
        choiceRisk: "aggressive",
        outcomeText: "The gate comes down. So does a section of wall.",
        effects: [{ op: "mod_tank_health", delta: -8 }],
      },
      {
        id: "wp_yard",
        label: "WP in the yard — smoke the compound — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "Grey yard. You move through the smoke before it clears.",
        effects: [{ op: "spend_ammo", ammo: "WP", amount: 2 }],
      },
    ],
  },

  gen2_offensive_woods_clear: {
    id: "gen2_offensive_woods_clear",
    kind: "offensive_assault",
    atmosphere:
      "Tree line. Your visibility ends where theirs begins.",
    stakes: "elevated",
    stakesNote: "Nothing in woods clears fast or clean.",
    narrative:
      "{approach} {crowd} at {place} — woods edge — infantry probing the line while you hold the open ground under {light}.\n\n{objective} past the tree line. Woods fighting is slow and never goes the way it's planned.",
    useDice: true,
    choices: [
      {
        id: "he_edge",
        label: "HE on the tree line — soften it — gunner.",
        role: "gunner",
        modifierBonus: 0,
        choiceRisk: "aggressive",
        outcomeText: "Trees fall. Resistance falls maybe.",
        effects: [{ op: "spend_ammo", ammo: "HE", amount: 2 }],
      },
      {
        id: "infantry_first",
        label: "Infantry enters first — tank covers the exit — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "Boots in first. You watch the far side.",
        effects: [{ op: "mod_all_constitution", delta: -4 }],
      },
      {
        id: "wp_edge",
        label: "WP along the tree line edge — flush them into the open — loader.",
        role: "loader",
        modifierBonus: 0,
        choiceRisk: "tactical",
        outcomeText: "White smoke runs the edge. Things move into the open.",
        effects: [{ op: "spend_ammo", ammo: "WP", amount: 1 }],
      },
    ],
  },

  gen2_offensive_bridgehead_push: {
    id: "gen2_offensive_bridgehead_push",
    kind: "offensive_assault",
    atmosphere:
      "The bridgehead is a gift. They will try to take it back.",
    stakes: "elevated",
    stakesNote: "Expand or get squeezed off the far bank.",
    narrative:
      "{approach} {weather} over {place} — bridgehead perimeter — thin line on the far bank, pressure building under {light}.\n\n{objective} anchors the crossing. Expand now or wait for a counter-attack to set the terms.",
    useDice: true,
    choices: [
      {
        id: "expand_fast",
        label: "Push the perimeter immediately — driver.",
        role: "driver",
        modifierBonus: 0,
        choiceRisk: "aggressive",
        outcomeText: "Ground taken. The perimeter widens. Breathing room.",
        effects: [
          { op: "mod_tank_health", delta: -6 },
          { op: "add_salvage", amount: 3 },
        ],
      },
      {
        id: "consolidate",
        label: "Consolidate the near side first — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "cautious",
        outcomeText: "Perimeter tightened. The counter-attack hits something solid.",
        effects: [{ op: "mod_all_constitution", delta: 3 }],
      },
      {
        id: "ap_far",
        label: "AP on any concentration forming — gunner.",
        role: "gunner",
        modifierBonus: 0,
        choiceRisk: "tactical",
        outcomeText: "You break it up before it can form properly.",
        effects: [{ op: "spend_ammo", ammo: "AP", amount: 2 }],
      },
    ],
  },

  gen2_offensive_gun_nest: {
    id: "gen2_offensive_gun_nest",
    kind: "offensive_assault",
    atmosphere:
      "Elevation. Clear fire. A position you want until you have to take it from someone else.",
    stakes: "elevated",
    stakesNote: "The high ground commands the approach — take it or stay below it.",
    narrative:
      "{approach} high-ground gun nest — commanding field of fire — {weather} catches {place} in {light}.\n\n{objective} past the crest. The nest owns the approach until someone changes the geometry.",
    useDice: true,
    choices: [
      {
        id: "ap_direct",
        label: "AP direct on the nest — gunner.",
        role: "gunner",
        modifierBonus: 0,
        choiceRisk: "aggressive",
        outcomeText: "Shot lands on the position. The gun falls quiet.",
        effects: [{ op: "spend_ammo", ammo: "AP", amount: 2 }],
      },
      {
        id: "flank_low",
        label: "Flank low and approach from the dead ground — driver.",
        role: "driver",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "Below their arc. You come up under the gun.",
        effects: [{ op: "mod_tank_health", delta: -5 }],
      },
      {
        id: "wp_crest",
        label: "WP on the crest — blind them — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "White crest. Infantry moves through the smoke.",
        effects: [{ op: "spend_ammo", ammo: "WP", amount: 2 }],
      },
    ],
  },

  // ─── ELITE TIER-1 ──────────────────────────────────────────────────────────

  elite_panther_corner: {
    id: "elite_panther_corner",
    kind: "elite_encounter",
    atmosphere:
      "The Panther is around the corner. You will know this when you are already inside its kill zone.",
    stakes: "critical",
    stakesNote: "Long gun at close range — frontal is not an option.",
    narrative:
      "{approach} {crowd} at {place} — panther at the corner — long gun already angled, waiting for something to show under {light}.\n\n{objective} beyond it. Side shot or smoke. Frontal is a wager you cannot afford.",
    useDice: true,
    enemy: { idealAmmo: "AP", combatMod: -2, label: "Panther" },
    choices: [
      {
        id: "smoke_flank",
        label: "WP and flank immediately — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "Grey corner. You move before it clears.",
        effects: [{ op: "spend_ammo", ammo: "WP", amount: 2 }],
      },
      {
        id: "ap_flank",
        label: "AP at the flank plate — gunner.",
        role: "gunner",
        modifierBonus: 0,
        choiceRisk: "aggressive",
        outcomeText: "Side shot if the angle is right. It might be right.",
        effects: [{ op: "spend_ammo", ammo: "AP", amount: 3 }],
      },
      {
        id: "reverse",
        label: "Reverse before the gun fires — driver.",
        role: "driver",
        modifierBonus: 1,
        choiceRisk: "cautious",
        outcomeText: "Treads backward. The round hits where you were.",
        effects: [{ op: "mod_tank_health", delta: -6 }],
      },
      {
        id: "heat",
        label: "HEAT at the mantlet — loader.",
        role: "loader",
        modifierBonus: -1,
        choiceRisk: "aggressive",
        outcomeText: "Shaped charge on the front plate. Something changes inside it.",
        effects: [{ op: "spend_ammo", ammo: "HEAT", amount: 2 }],
      },
    ],
  },

  elite_88_hill_fixed: {
    id: "elite_88_hill_fixed",
    kind: "elite_encounter",
    atmosphere:
      "Emplaced 88 on high ground. The gunner sees you before you see the muzzle.",
    stakes: "critical",
    stakesNote: "Pre-sighted approaches — there is no safe line in its arc.",
    narrative:
      "{approach} {weather} over {place} — emplaced 88 on the crest — fixed arc, pre-ranged, waiting under {light}.\n\n{objective} beyond the hill. Every approach is in the arc.",
    useDice: true,
    enemy: { idealAmmo: "AP", combatMod: -2, label: "88mm Flak (emplaced)" },
    choices: [
      {
        id: "smoke_and_rush",
        label: "WP and rush the dead ground — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "Smoke covers fifty metres. Treads bite the slope.",
        effects: [{ op: "spend_ammo", ammo: "WP", amount: 2 }],
      },
      {
        id: "ap_direct",
        label: "AP direct on the emplacement — gunner.",
        role: "gunner",
        modifierBonus: -1,
        choiceRisk: "aggressive",
        outcomeText: "Long shot uphill. Shot traded. Someone wins.",
        effects: [{ op: "spend_ammo", ammo: "AP", amount: 3 }],
      },
      {
        id: "call_air",
        label: "Call for air support — commander.",
        role: "commander",
        modifierBonus: 0,
        choiceRisk: "cautious",
        outcomeText: "Radio prayer. Thirty minutes. Maybe less.",
        effects: [{ op: "mod_all_constitution", delta: 4 }],
      },
      {
        id: "dead_ground",
        label: "Find the dead ground below the hill — driver.",
        role: "driver",
        modifierBonus: 1,
        choiceRisk: "cautious",
        outcomeText: "Below the arc. Close enough that the gun cannot depress further.",
        effects: [{ op: "mod_tank_health", delta: -7 }],
      },
    ],
  },

  elite_assault_gun_pair: {
    id: "elite_assault_gun_pair",
    kind: "elite_encounter",
    atmosphere:
      "Two assault guns in mutual support. One of them is always watching.",
    stakes: "critical",
    stakesNote: "Engage one and the other answers — both at once is the only option.",
    narrative:
      "{approach} paired assault guns under {weather} — {light} on {place}. Each position covers the other.\n\n{objective} behind both of them. Engage one and the second answers before you reload.",
    useDice: true,
    enemy: { idealAmmo: "AP", combatMod: -1, label: "Assault gun pair" },
    choices: [
      {
        id: "simultaneous",
        label: "Engage both simultaneously — coordinate fire — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "Both guns fire at the same moment. One answer, two targets.",
        effects: [{ op: "spend_ammo", ammo: "AP", amount: 3 }],
      },
      {
        id: "near_first",
        label: "Near gun first — AP fast — gunner.",
        role: "gunner",
        modifierBonus: -1,
        choiceRisk: "aggressive",
        outcomeText: "Near gun dead. Far gun answers before you traverse.",
        effects: [{ op: "spend_ammo", ammo: "AP", amount: 3 }],
      },
      {
        id: "wp_one",
        label: "WP on one, AP on the other — loader.",
        role: "loader",
        modifierBonus: 0,
        choiceRisk: "tactical",
        outcomeText: "One blind, one answering. Better odds.",
        effects: [
          { op: "spend_ammo", ammo: "WP", amount: 1 },
          { op: "spend_ammo", ammo: "AP", amount: 2 },
        ],
      },
      {
        id: "flank_gap",
        label: "Find the gap between their arcs — driver.",
        role: "driver",
        modifierBonus: 1,
        choiceRisk: "cautious",
        outcomeText: "The dead ground between them is narrow. You find it.",
        effects: [{ op: "mod_tank_health", delta: -8 }],
      },
    ],
  },

  elite_flak_vierling: {
    id: "elite_flak_vierling",
    kind: "elite_encounter",
    atmosphere:
      "Quad 20mm, depressed muzzle. It was designed for aircraft. That is no longer its concern.",
    stakes: "critical",
    stakesNote: "Four barrels at ground level — light armour and crew are what it was built for.",
    narrative:
      "{approach} {crowd} at {place} — flak vierling with muzzle depressed — four barrels at road level under {light}.\n\n{objective} past it. Light armour and crew at ground level are exactly what this weapon was designed for.",
    useDice: true,
    enemy: { idealAmmo: "AP", combatMod: -1, label: "Flak 38 Vierling" },
    choices: [
      {
        id: "ap_mount",
        label: "AP direct on the mount — gunner.",
        role: "gunner",
        modifierBonus: 0,
        choiceRisk: "aggressive",
        outcomeText: "Round on the base. Four barrels go quiet.",
        effects: [{ op: "spend_ammo", ammo: "AP", amount: 2 }],
      },
      {
        id: "smoke_rush",
        label: "WP and rush past — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "Grey wall. Four barrels fire blind.",
        effects: [{ op: "spend_ammo", ammo: "WP", amount: 2 }],
      },
      {
        id: "mg_crew",
        label: "Machine gun on the crew — asst driver.",
        role: "asst_driver",
        modifierBonus: 0,
        choiceRisk: "aggressive",
        outcomeText: "Gun stays. Crew doesn't.",
        effects: [{ op: "mod_resource", key: "smallArmsMags", delta: -3 }],
      },
      {
        id: "detour",
        label: "Wide detour — driver.",
        role: "driver",
        modifierBonus: 1,
        choiceRisk: "cautious",
        outcomeText: "Half a kilometre. Out of the arc. Still alive.",
        effects: [{ op: "mod_tank_health", delta: -4 }],
      },
    ],
  },

  // ─── ELITE TIER-2 ──────────────────────────────────────────────────────────

  gen2_elite_sturmtiger: {
    id: "gen2_elite_sturmtiger",
    kind: "elite_encounter",
    atmosphere:
      "Storm mortar. Every round deletes a city block.",
    stakes: "critical",
    stakesNote: "One round clears the street you are standing on.",
    narrative:
      "{approach} {weather} over {place} — sturmtiger — 380mm storm mortar at close range under {light}.\n\n{objective} is through the same street. One round removes the block. You are in the block.",
    useDice: true,
    enemy: { idealAmmo: "AP", combatMod: -2, label: "Sturmtiger" },
    choices: [
      {
        id: "ap_before_reload",
        label: "AP between reloads — gunner.",
        role: "gunner",
        modifierBonus: 0,
        choiceRisk: "aggressive",
        outcomeText: "Thirty seconds between rounds. You use twenty of them.",
        effects: [{ op: "spend_ammo", ammo: "AP", amount: 3 }],
      },
      {
        id: "smoke_flank",
        label: "WP and flank through rubble — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "Grey alley. Narrow. The mortar cannot depress.",
        effects: [{ op: "spend_ammo", ammo: "WP", amount: 2 }],
      },
      {
        id: "call_air",
        label: "Call for air — the monster is too close for anything else — commander.",
        role: "commander",
        modifierBonus: 0,
        choiceRisk: "cautious",
        outcomeText: "Radio prayer sent. The pilots will be interested.",
        effects: [{ op: "mod_all_constitution", delta: 5 }],
      },
    ],
  },

  gen2_elite_panther_ridge: {
    id: "gen2_elite_panther_ridge",
    kind: "elite_encounter",
    atmosphere:
      "Panther on a ridgeline. Turret visible. Hull protected. The angle is not yours.",
    stakes: "critical",
    stakesNote: "Turret-down means only one part of it can be hit — and it fires first.",
    narrative:
      "{approach} panther hull-down on the ridge — turret exposed, hull below the crest — {weather} catches {place} in {light}.\n\n{objective} on the far slope. The ridge belongs to it until someone changes the math.",
    useDice: true,
    enemy: { idealAmmo: "AP", combatMod: -2, label: "Panther (ridge)" },
    choices: [
      {
        id: "ap_turret",
        label: "AP on the exposed turret — gunner.",
        role: "gunner",
        modifierBonus: 0,
        choiceRisk: "aggressive",
        outcomeText: "Turret ring hit. It stops traversing.",
        effects: [{ op: "spend_ammo", ammo: "AP", amount: 3 }],
      },
      {
        id: "smoke_close",
        label: "WP and close the range — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "At close range the slope is gone. Different fight.",
        effects: [{ op: "spend_ammo", ammo: "WP", amount: 2 }],
      },
      {
        id: "heat_mantlet",
        label: "HEAT at the mantlet — loader.",
        role: "loader",
        modifierBonus: -1,
        choiceRisk: "aggressive",
        outcomeText: "Shaped charge on the front face. Result unknown.",
        effects: [{ op: "spend_ammo", ammo: "HEAT", amount: 2 }],
      },
      {
        id: "flank_under_ridge",
        label: "Flank under the ridge — find the dead ground — driver.",
        role: "driver",
        modifierBonus: 1,
        choiceRisk: "cautious",
        outcomeText: "Below its arc. Close enough that the hull shows.",
        effects: [{ op: "mod_tank_health", delta: -9 }],
      },
    ],
  },

  gen2_elite_pak40_sunken: {
    id: "gen2_elite_pak40_sunken",
    kind: "elite_encounter",
    atmosphere:
      "PAK 40 in a sunken lane. Invisible until it fires. Then it is very close.",
    stakes: "critical",
    stakesNote: "It fires first — the only question is whether it fires accurately.",
    narrative:
      "{approach} pak 40 in a sunken lane under {weather} — {light} on {place}. The lane hides the gun until it speaks.\n\n{objective} beyond the lane. Smoke or speed. Both are gambles.",
    useDice: true,
    enemy: { idealAmmo: "AP", combatMod: -2, label: "PAK 40" },
    choices: [
      {
        id: "wp_lane",
        label: "WP into the lane — blind it — commander.",
        role: "commander",
        modifierBonus: 1,
        choiceRisk: "tactical",
        outcomeText: "White smoke fills the cut. The crew fires blind.",
        effects: [{ op: "spend_ammo", ammo: "WP", amount: 2 }],
      },
      {
        id: "rush",
        label: "Rush through — speed over exposure — driver.",
        role: "driver",
        modifierBonus: -1,
        choiceRisk: "aggressive",
        outcomeText: "Too fast to aim at properly. Probably.",
        effects: [{ op: "mod_tank_health", delta: -10 }],
      },
      {
        id: "ap_at_flash",
        label: "AP at the muzzle flash — gunner.",
        role: "gunner",
        modifierBonus: 0,
        choiceRisk: "aggressive",
        outcomeText: "Flash traded. You see the result before the smoke clears.",
        effects: [{ op: "spend_ammo", ammo: "AP", amount: 2 }],
      },
      {
        id: "infantry_clear",
        label: "Infantry into the lane — asst driver.",
        role: "asst_driver",
        modifierBonus: 1,
        choiceRisk: "cautious",
        outcomeText: "Boots in the cut. Slow. Certain.",
        effects: [{ op: "mod_resource", key: "smallArmsMags", delta: -3 }],
      },
    ],
  },
};

// ─── POOL REGISTRATION ─────────────────────────────────────────────────────

export const WAVE20_POOL_KIND_BUCKETS: Partial<PoolKindBuckets> = {
  rest: [
    "gen_rest_boots_dry",
    "gen_rest_ration_trade",
    "gen_rest_dice_game",
    "gen_rest_letter_rain",
    "gen_rest_breach_clean",
    "gen_rest_card_find",
    "gen_rest_mud_scrape",
  ],
  defensive: [
    "gen_defensive_dawn_probe",
    "gen_defensive_reverse_slope",
    "gen_defensive_smoke_wall",
    "gen_defensive_arty_walk",
    "gen_defensive_infantry_surge",
    "gen_defensive_fallback_call",
  ],
  offensive: [
    "gen_offensive_village_push",
    "gen_offensive_open_ground",
    "gen_offensive_junction_grab",
    "gen_offensive_rubble_street",
    "gen_offensive_canal_bank",
    "gen_offensive_flank_arc",
  ],
  elite: [
    "elite_panther_corner",
    "elite_88_hill_fixed",
    "elite_assault_gun_pair",
    "elite_flak_vierling",
  ],
};

export const WAVE20_TIER2_BUCKETS: Partial<PoolKindBuckets> = {
  rest: [
    "gen2_rest_boot_repair",
    "gen2_rest_old_newspaper",
    "gen2_rest_horizon_watch",
    "gen2_rest_shave_water",
  ],
  defensive: [
    "gen2_defensive_tank_ditch",
    "gen2_defensive_churchyard",
    "gen2_defensive_crossfire_set",
    "gen2_defensive_flare_wire",
  ],
  offensive: [
    "gen2_offensive_factory_block",
    "gen2_offensive_woods_clear",
    "gen2_offensive_bridgehead_push",
    "gen2_offensive_gun_nest",
  ],
  elite: [
    "gen2_elite_sturmtiger",
    "gen2_elite_panther_ridge",
    "gen2_elite_pak40_sunken",
  ],
};

export function applyWave20PoolRegistration(): string[] {
  const t1 = registerPoolKindsAndRebuildPool(WAVE20_POOL_KIND_BUCKETS);
  const t2 = registerTier2PoolKinds(WAVE20_TIER2_BUCKETS);
  return [...t1, ...t2];
}
