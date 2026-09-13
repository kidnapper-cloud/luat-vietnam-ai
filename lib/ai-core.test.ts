import { describe, expect, it } from "vitest";
import { aiOutputSchema, aiRequestSchema, buildDeepResearchSources, citationIdsAreValid, GEMINI_MODEL, MAX_DEEP_RESEARCH_URLS, resolveCitations, retrieveDocuments } from "./ai-core";
import { documents } from "./legal-data";

describe("AI grounding contract", () => {
  it("rejects oversized questions", () => expect(aiRequestSchema.safeParse({ question: "a".repeat(2001) }).success).toBe(false));
  it("retrieves a bounded legal subset", () => { const result = retrieveDocuments("mua đất và quyền sử dụng đất"); expect(result.length).toBeGreaterThan(0); expect(result.length).toBeLessThanOrEqual(4); expect(result[0].number).toBe("31/2024/QH15"); });
  it("removes unknown citations", () => expect(resolveCitations(["fake", "luat-dat-dai-31-2024-qh15"], ["luat-dat-dai-31-2024-qh15"])).toHaveLength(1));
  const sections = [{ heading: "Phạm vi", content: "Nội dung" }, { heading: "Hiệu lực", content: "Nội dung" }];
  it("rejects a grounded answer without citations", () => expect(aiOutputSchema.safeParse({ answer: "x", sections, table: null, citations: [], insufficientEvidence: false }).success).toBe(false));
  it("allows an evidence-insufficient response without citations", () => expect(aiOutputSchema.safeParse({ answer: "x", sections, table: null, citations: [], insufficientEvidence: true }).success).toBe(true));
  it("accepts a structured comparison table", () => expect(aiOutputSchema.safeParse({ answer: "x", sections, table: { title: "Đối chiếu", headers: ["Nội dung", "Quy định"], rows: [["Hiệu lực", "01/01/2026"]], note: null }, citations: [{ id: "doc", claim: "claim" }], insufficientEvidence: false }).success).toBe(true));
  it("rejects mixed valid and invalid citation IDs", () => expect(citationIdsAreValid(["luat-dat-dai-31-2024-qh15", "fake"], ["luat-dat-dai-31-2024-qh15"])).toBe(false));
  it("accepts duplicate valid IDs", () => expect(citationIdsAreValid(["luat-dat-dai-31-2024-qh15", "luat-dat-dai-31-2024-qh15"], ["luat-dat-dai-31-2024-qh15"])).toBe(true));
  it("uses the requested stable Flash model", () => expect(GEMINI_MODEL).toBe("gemini-3.7-flash"));
  it("builds a bounded, unique set of official deep-research URLs", () => {
    const selected = documents.slice(0, 4);
    const sources = buildDeepResearchSources(selected, selected[1].slug);
    expect(sources.length).toBeGreaterThan(selected.length);
    expect(sources.length).toBeLessThanOrEqual(MAX_DEEP_RESEARCH_URLS);
    expect(new Set(sources.map(source => source.url)).size).toBe(sources.length);
    expect(sources[0].documentId).toBe(selected[1].slug);
    expect(sources.every(source => source.url.startsWith("https://"))).toBe(true);
  });
});
