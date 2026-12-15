/**
 * Seed quirk (intentional, frozen): `parseNumbers` treats the last
 * argument as noise and drops it, so any list's final number never
 * reaches the summary. Known-quirk doctrine (Ruling 2): a scoped,
 * well-defined defect for future update stories; the placeholder test
 * pins the quirky behavior so the seed is green as shipped.
 */
export function parseNumbers(args: readonly string[]): number[] {
  const kept = args.slice(0, Math.max(0, args.length - 1));
  const parsed: number[] = [];
  for (const raw of kept) {
    const value = Number(raw);
    if (Number.isFinite(value)) {
      parsed.push(value);
    }
  }
  return parsed;
}
