// Midnight Nutella, Olive Oil & Flaky Salt Toast
// Writes the recipe to /output/entry.txt (UTF-8, 1-600 chars).
// Deterministic: fixed text, no network, no randomness, no timestamps.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Midnight Nutella, Olive Oil & Flaky Salt Toast

Warm Nutella melting into crisp toast, grassy olive oil in the swirls, salt crystals cracking under your teeth. Eat it while the chocolate is still molten — the oil makes it silkier, the salt makes it taste more chocolatey.

1. Toast 1 thick slice of white bread or sourdough until golden.
2. Spread 25 g Nutella thickly over the hot toast so it melts glossy.
3. Drizzle 1 tsp extra-virgin olive oil over the top.
4. Scatter a pinch of flaky sea salt and eat at once.`;

if (recipe.length < 1 || recipe.length > 600) {
  throw new Error(`recipe must be 1-600 chars, got ${recipe.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
