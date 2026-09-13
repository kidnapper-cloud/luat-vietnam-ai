import { describe, expect, it } from "vitest";
import { articles, documents, domains } from "./legal-data";

describe("legal corpus integrity", () => {
  it("has unique slugs and known domains", () => { expect(new Set(documents.map(x => x.slug)).size).toBe(documents.length); const known = new Set(domains.map(x => x.slug)); expect(documents.every(x => known.has(x.domain))).toBe(true); });
  it("uses official https sources and verification dates", () => { expect(documents.every(x => x.officialUrl.startsWith("https://") && /^2026-08-(29|30)$/.test(x.verifiedAt))).toBe(true); });
  it("includes current tax dossiers with downloadable resources", () => { const taxDocs = documents.filter(x => x.domain === "thue"); expect(taxDocs.length).toBeGreaterThanOrEqual(6); expect(taxDocs.every(x => x.resources?.some(resource => resource.kind === "PDF" && resource.url.startsWith("https://")))).toBe(true); });
  it("links every core non-tax law to verified supporting documents", () => { const nonTaxDocs = documents.filter(x => x.domain !== "thue"); expect(nonTaxDocs.every(x => (x.resources?.length ?? 0) >= 3)).toBe(true); expect(nonTaxDocs.flatMap(x => x.resources ?? []).every(resource => /^(https:\/\/)?(vanban\.chinhphu\.vn|vbpl\.vn|datafiles\.chinhphu\.vn)/.test(resource.url))).toBe(true); });
  it("labels future rules and expired drafts explicitly", () => { const resources = documents.flatMap(x => x.resources ?? []); expect(resources.some(x => x.status === "future" && x.effectiveDate === "2026-10-15")).toBe(true); expect(resources.some(x => x.status === "expired-draft" && x.note?.includes("không có hiệu lực"))).toBe(true); });
  it("includes the latest verified tax reduction resolution", () => { const taxResources = documents.filter(x => x.domain === "thue").flatMap(x => x.resources ?? []); expect(taxResources.some(x => x.number === "43/2026/QH16" && x.status === "effective")).toBe(true); });
  it("keeps article references valid", () => { const slugs = new Set(documents.map(x => x.slug)); expect(articles.flatMap(x => x.documentSlugs).every(x => slugs.has(x))).toBe(true); });
  it("tracks corrected Land Law effective date", () => { const land = documents.find(x => x.number === "31/2024/QH15"); expect(land?.effectiveDate).toBe("2024-08-01"); expect(land?.amendedBy?.some(x => x.number === "43/2024/QH15")).toBe(true); });
});
