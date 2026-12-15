# kyjo-uat-seed-ts

The AI UAT seed repo (proposal Ruling 2): a near-empty TypeScript CLI
scaffold the Kyjo AI teammates grow into the `stats` CLI during the
new-project benchmark, and the fixed base for update stories.

- `src/index.ts` is a stub that refuses every invocation; teammates
  replace it with the real CLI.
- `src/parse.ts` carries the frozen known quirk (`parseNumbers` drops
  the final argument), pinned by `test/parse.test.ts`.
- Scripts: `npm run build` (tsc), `npm test` (vitest), `npm run lint`
  (biome check).

Frozen by tag `uat-seed-v1`. Any change is a new tag plus a SERIES
BREAK in the harness's runs-index.yaml.
