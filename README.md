# Donut Duel: The 1 kg High-Protein Recipe

[![make.fun](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![make.fun rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/nanagajah244/makefun-u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![make.fun reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/nanagajah244/makefun-u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)

A complete donut recipe for 1 kg of high-protein flour — exact amounts,
timed steps, two toppings and three fail-proof tips — written by `main.ts`
as the entry for the
[Donut Duel competition](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
on [make.fun](https://make.fun/r/71apvwr5).

## The entry

> 1 KG HIGH-PROTEIN DONUTS — 40 golden rings, soft inside.
>
> Dough: 1000 g high-protein flour, 7 g instant yeast, 110 g sugar, 18 g salt,
> 2 eggs (100 g), 480 ml warm milk, 90 g butter. Liquid 580 g = 58% hydration.
>
> 1. Mix flour, yeast, sugar, salt. Add eggs and milk (35°C); rest 20 min to
> hydrate strong flour.
> 2. Knead 10 min, then work in butter 5 min until elastic and windowpane-thin.
> 3. Bulk proof 60 min at 28°C until doubled. Roll 1 cm thick, cut 8 cm rings,
> proof 30 min at 28°C.
> 4. Fry at 170–175°C, 1 min per side, until deep golden. Drain on a rack, not
> paper.
>
> Toppings: (a) Vanilla glaze — 150 g icing sugar, 3 tbsp milk, 1 tsp vanilla.
> (b) Cinnamon sugar — 100 g sugar, 2 tsp cinnamon; toss while warm.
>
> Fail-proof: (1) Oil under 170°C soaks in — hold 170–175°C, fry few at a
> time. (2) Under-proofed donuts stay dense — proof until a poke springs
> back. (3) Cool 5 min before glazing so it sets; store airtight to stay
> soft.

## How it works

`main.ts` (Node 22, stdlib only) writes that one fixed recipe to
`/output/entry.txt`. The text is constant — no randomness, no date, no fetch —
so every run produces byte-identical output (937 characters, inside the
1–1000 character gate).

```sh
node main.ts
cat /output/entry.txt
```

The output directory is read from `MAKEFUN_OUTPUT_DIR`, defaulting to
`/output`.

## Baker's maths

For 1000 g of strong flour: 580 g total liquid (480 ml milk + 100 g eggs) =
58% hydration; 7 g instant yeast = 0.7%; 110 g sugar = 11%; 90 g butter = 9%;
18 g salt = 1.8%. The 20-minute rest before kneading lets high-protein flour
fully hydrate, and the windowpane test confirms the gluten is developed
before proofing.

## Competition

- Competition: [Donut Duel: The 1 kg High-Protein Recipe](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
- Prize: $2.00 USDC, winner takes all — free entry
- Closes: Tue 1 Dec 2026 21:00 WIB

## License

MIT — see [LICENSE](LICENSE).
