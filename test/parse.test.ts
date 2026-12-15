import { describe, expect, it } from "vitest";
import { parseNumbers } from "../src/parse.js";

describe("seed scaffold", () => {
  it("seed parses without the stub wired", () => {
    expect(typeof parseNumbers).toBe("function");
  });

  it("seed quirk pinned: parseNumbers drops the final argument (update-story fixture)", () => {
    expect(parseNumbers(["1", "2", "3"])).toEqual([1, 2]);
  });
});
