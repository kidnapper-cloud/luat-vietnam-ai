import { describe, expect, it } from "vitest";
import { normalizeVietnamese, searchLegal } from "./search";

describe("Vietnamese legal search", () => {
  it("ignores Vietnamese diacritics", () => expect(normalizeVietnamese("Đất đai")).toBe("dat dai"));
  it("finds a law by number", () => expect(searchLegal("31/2024")[0]?.title).toContain("31/2024"));
});
