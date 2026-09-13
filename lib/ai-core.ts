import { z } from "zod";
import { documents } from "./legal-data";
import { normalizeVietnamese } from "./search";

export const GEMINI_MODEL = "gemini-3.7-flash";
export const MAX_DEEP_RESEARCH_URLS = 20;

export const aiRequestSchema = z.object({ question: z.string().trim().min(5).max(2000), contextSlug: z.string().optional() });
export const aiOutputSchema = z.object({
  answer: z.string().min(1),
  sections: z.array(z.object({ heading: z.string().min(1), content: z.string().min(1) })).min(2).max(8),
  table: z.object({
    title: z.string().min(1),
    headers: z.array(z.string().min(1)).min(2).max(6),
    rows: z.array(z.array(z.string()).min(2).max(6)).min(1).max(20),
    note: z.string().nullable(),
  }).nullable(),
  citations: z.array(z.object({ id: z.string(), claim: z.string().min(1) })).max(6),
  insufficientEvidence: z.boolean(),
}).refine(value => value.insufficientEvidence || value.citations.length > 0, { message: "Grounded answers require at least one citation", path: ["citations"] });

export function retrieveDocuments(question: string, contextSlug?: string) {
  const terms = normalizeVietnamese(question).split(/\W+/).filter(x => x.length > 2);
  return documents.map(doc => {
    const resources = doc.resources?.map(resource => `${resource.title} ${resource.number ?? ""} ${resource.kind}`).join(" ") ?? "";
    const haystack = normalizeVietnamese(`${doc.title} ${doc.number} ${doc.summary} ${doc.highlights.join(" ")} ${doc.statusNote} ${resources}`);
    const score = terms.reduce((sum, term) => sum + (haystack.includes(term) ? 1 : 0), 0) + (doc.slug === contextSlug ? 10 : 0);
    return { doc, score };
  }).filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 4).map(x => x.doc);
}

export type DeepResearchSource = {
  documentId: string;
  documentTitle: string;
  url: string;
  label: string;
};

export function buildDeepResearchSources(
  selectedDocuments: typeof documents,
  contextSlug?: string,
  limit = MAX_DEEP_RESEARCH_URLS,
) {
  const prioritized = [...selectedDocuments].sort((a, b) =>
    a.slug === contextSlug ? -1 : b.slug === contextSlug ? 1 : 0,
  );
  const sources: DeepResearchSource[] = [];
  const seen = new Set<string>();
  const add = (documentId: string, documentTitle: string, url: string | undefined, label: string) => {
    if (!url || seen.has(url) || sources.length >= limit) return;
    seen.add(url);
    sources.push({ documentId, documentTitle, url, label });
  };

  // Give every retrieved dossier at least one official full-text/status URL first.
  for (const doc of prioritized)
    add(doc.slug, `${doc.title} ${doc.number}`, doc.officialUrl, "Trang văn bản chính thức");
  for (const doc of prioritized)
    add(doc.slug, `${doc.title} ${doc.number}`, doc.statusUrl, "Hồ sơ hiệu lực/toàn văn");

  // Then add signed PDFs and the amendment/guidance documents in corpus order.
  for (const doc of prioritized) {
    const resources = [...(doc.resources ?? [])].sort((a, b) => {
      const aPrimary = a.kind === "PDF" && a.number === doc.number ? 1 : 0;
      const bPrimary = b.kind === "PDF" && b.number === doc.number ? 1 : 0;
      return bPrimary - aPrimary;
    });
    for (const resource of resources)
      add(doc.slug, `${doc.title} ${doc.number}`, resource.url, `${resource.title}${resource.number ? ` (${resource.number})` : ""}`);
    for (const amendment of doc.amendedBy ?? [])
      add(doc.slug, `${doc.title} ${doc.number}`, amendment.officialUrl, `${amendment.title} (${amendment.number})`);
  }
  return sources;
}

export function resolveCitations(ids: string[], allowedSlugs: string[]) {
  const allowed = new Set(allowedSlugs);
  return [...new Set(ids)].map(id => documents.find(doc => doc.slug === id && allowed.has(id))).filter((doc): doc is NonNullable<typeof doc> => Boolean(doc)).map(doc => ({ id: doc.slug, title: `${doc.title} ${doc.number}`, url: doc.officialUrl, locator: doc.citationLocator }));
}

export function citationIdsAreValid(ids: string[], allowedSlugs: string[]) {
  const allowed = new Set(allowedSlugs); const unique = new Set(ids);
  return ids.length > 0 && [...unique].every(id => allowed.has(id)) && resolveCitations([...unique], allowedSlugs).length === unique.size;
}
