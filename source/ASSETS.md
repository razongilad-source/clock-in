# 3D assets in "Your world"

All 3D models are CC0 (public domain); credit is not required, but given gladly.

| File | What | Source | Licence |
|---|---|---|---|
| `people.glb` | Regular man and woman, 10 hairstyles and beards | [Quaternius, Universal Base Characters](https://quaternius.com/packs/universalbasecharacters.html) | CC0 1.0 |
| `people.glb` | 17 animation clips | [Quaternius, Universal Animation Library](https://quaternius.com/packs/universalanimationlibrary.html) | CC0 1.0 |
| `kit.glb` | Furniture, kitchen, food | [KayKit Furniture Bits, Restaurant Bits, City Builder Bits](https://github.com/KayKit-Game-Assets) by Kay Lousberg | CC0 1.0 |
| `kit.glb` | Car, food, cat, barrel, generator | [Kenney](https://kenney.nl) via `@netforge/asset-library-files` | CC0 1.0 |

The clothes, sneakers, rooms, windows, screens and signs are generated in code (`src/w3d`).
`tools/pack-kit.mjs` and `tools/pack-people.mjs` rebuild the two .glb files; `world.js` is built with
`npx esbuild src/w3d/entry.ts --bundle --minify --format=iife --outfile=world.js`.
