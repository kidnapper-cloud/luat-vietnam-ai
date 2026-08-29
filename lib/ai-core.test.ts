import { describe, expect, it } from "vitest";
import { aiRequestSchema, resolveCitations, retrieveDocuments } from "./ai-core";

describe("AI grounding contract", () => {
  it("rejects oversized questions", () => expect(aiRequestSchema.safeParse({ question: "a".repeat(2001) }).success).toBe(false));
  it("retrieves a bounded legal subset", () => { const result = retrieveDocuments("mua đất và quyền sử dụng đất"); expect(result.length).toBeGreaterThan(0); expect(result.length).toBeLessThanOrEqual(4); expect(result[0].number).toBe("31/2024/QH15"); });
  it("removes unknown citations", () => expect(resolveCitations(["fake", "luat-dat-dai-31-2024-qh15"], ["luat-dat-dai-31-2024-qh15"])).toHaveLength(1));
});
