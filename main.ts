// One Pan, One Perfect Omelette — written by a tiny program for the make.fun contest.
// The program writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { writeFileSync } from "node:fs";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

function entry(): string {
  return "THE ONE-PAN PERFECT OMELETTE \u2014 Serves 1, 8 minutes.\n\nIngredients: 3 eggs, 1 tbsp butter, 2 tbsp milk, 30g grated cheddar, a pinch of salt, pepper and chives.\n\n1. Whisk the eggs, milk and salt for 30 seconds until streak-free. Melt the butter in a non-stick pan over medium heat until it foams.\n2. Pour in the eggs. Stir slowly with a spatula for 20 seconds, then stop and let the base set for 40 seconds.\n3. Scatter the cheese over one half, fold the other half over, and slide onto a warm plate. Rest 30 seconds.\n\nVariations: (1) Mushroom and Swiss: fry sliced mushrooms first, then swap the cheddar. (2) Smoked salmon and dill: add after folding, never cook the salmon.\n\nTips: (1) Take it off the heat while it still looks slightly wet; it finishes on the plate. (2) Warm cold eggs in a bowl of hot water first, or they set unevenly. (3) Whisk in a quiet bowl, not a metal one clanging with a fork; a calm bowl makes a fluffier egg.";
}

function main(): void {
  const outputDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const text = entry();
  writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
}

main();
