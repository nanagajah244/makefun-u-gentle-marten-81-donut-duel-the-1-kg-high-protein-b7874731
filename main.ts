// Donut Duel: The 1 kg High-Protein Recipe
// make.fun competition u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731
// Node 22, stdlib only. Writes one fixed, deterministic recipe to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `1 KG HIGH-PROTEIN DONUTS — 40 golden rings, soft inside.

Dough: 1000 g high-protein flour, 7 g instant yeast, 110 g sugar, 18 g salt, 2 eggs (100 g), 480 ml warm milk, 90 g butter. Liquid 580 g = 58% hydration.

1. Mix flour, yeast, sugar, salt. Add eggs and milk (35°C); rest 20 min to hydrate strong flour.
2. Knead 10 min, then work in butter 5 min until elastic and windowpane-thin.
3. Bulk proof 60 min at 28°C until doubled. Roll 1 cm thick, cut 8 cm rings, proof 30 min at 28°C.
4. Fry at 170–175°C, 1 min per side, until deep golden. Drain on a rack, not paper.

Toppings: (a) Vanilla glaze — 150 g icing sugar, 3 tbsp milk, 1 tsp vanilla. (b) Cinnamon sugar — 100 g sugar, 2 tsp cinnamon; toss while warm.

Fail-proof: (1) Oil under 170°C soaks in — hold 170–175°C, fry few at a time. (2) Under-proofed donuts stay dense — proof until a poke springs back. (3) Cool 5 min before glazing so it sets; store airtight to stay soft.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
