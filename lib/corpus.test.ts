import { describe, expect, it } from "vitest";
import { articles, documents, domains } from "./legal-data";

describe("legal corpus integrity", () => {
  it("has unique slugs and known domains", () => { expect(new Set(documents.map(x => x.slug)).size).toBe(documents.length); const known = new Set(domains.map(x => x.slug)); expect(documents.every(x => known.has(x.domain))).toBe(true); });
  it("uses official https sources and verification dates", () => { expect(documents.every(x => x.officialUrl.startsWith("https://") && /^2026-08-29$/.test(x.verifiedAt))).toBe(true); });
  it("keeps article references valid", () => { const slugs = new Set(documents.map(x => x.slug)); expect(articles.flatMap(x => x.documentSlugs).every(x => slugs.has(x))).toBe(true); });
  it("tracks corrected Land Law effective date", () => { const land = documents.find(x => x.number === "31/2024/QH15"); expect(land?.effectiveDate).toBe("2024-08-01"); expect(land?.amendedBy?.some(x => x.number === "43/2024/QH15")).toBe(true); });
});
