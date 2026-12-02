// Sell Sunscreen to a Vampire — u-azazex-sell-sunscreen-to-a-vampire-77171bae
// One line, at most 199 chars, that sells sunscreen to a vampire.
// Judge brief (RULES.txt, verbatim order): 1 on-subject (sunscreen AND vampire
// unmistakable) 2 funnier (sharp twist on the vampire's problem, not a bolted-on
// pun) 3 more convincing (vampire would actually buy by the end) 4 more original
// (no coffin / mirror / garlic stock) 5 tighter craft (one breath, every word earns).
// The twist here: the sun is not out to kill the vampire — it is out to TAN him.
// A tan ruins the one thing a vampire's look depends on: the pallor. SPF 100 is
// the product that protects the pallor and buys back daylight. No banned stock.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  text: string;
  // Scores 0-5 per judge criterion, in brief order:
  // [onSubject, funny, convincing, original, tight]
  scores: [number, number, number, number, number];
};

// Weights follow the brief's "most important first" order.
const WEIGHTS: [number, number, number, number, number] = [5, 4, 3, 2, 1];

const candidates: Candidate[] = [
  {
    text: "The sun isn't trying to kill you, it's trying to tan you; SPF 100 keeps a vampire pale and out past sunrise.",
    scores: [5, 5, 4, 5, 5],
  },
  {
    text: "You're not allergic to the sun, you're just underdressed for it: SPF 100 is the only outfit a vampire needs to eat lunch outdoors.",
    scores: [5, 4, 3, 4, 3],
  },
  {
    text: "Immortal is no excuse for a sunburn: one layer of SPF 100 and the vampire is back on the beach before the lifeguard clocks in.",
    scores: [5, 4, 4, 3, 4],
  },
  {
    text: "The sun has never hated vampires, it just has no off switch for tanning; SPF 100 is the dimmer, and daylight is finally negotiable.",
    scores: [5, 3, 3, 4, 3],
  },
  {
    text: "Every vampire dreads the sunrise; SPF 100 turns it into a mild inconvenience, twenty minutes before the vampire steps out to brunch.",
    scores: [5, 3, 4, 3, 3],
  },
  {
    text: "Vampires don't burn in the sun, they bronze, and a bronze vampire is just a tourist; SPF 100 keeps the pallor and buys back the morning.",
    scores: [5, 4, 4, 4, 3],
  },
];

function weighted(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

function pick(list: Candidate[]): Candidate {
  const valid = list.filter((c) => {
    const t = c.text.trim();
    return t.length >= 1 && t.length <= 199 && !t.includes("\n");
  });
  if (valid.length === 0) throw new Error("no candidate passes the 1-199 char gate");
  // Highest weighted score wins; ties go to the shorter text (fewer bytes wins ties).
  return valid.sort((a, b) => weighted(b) - weighted(a) || a.text.length - b.text.length)[0];
}

const winner = pick(candidates);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");
console.log(`winner (${winner.text.length} chars, score ${weighted(winner)}): ${winner.text}`);
