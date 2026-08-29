import { z } from "zod";
import { documents } from "./legal-data";
import { normalizeVietnamese } from "./search";

export const aiRequestSchema = z.object({ question: z.string().trim().min(5).max(2000), contextSlug: z.string().optional() });
export const aiOutputSchema = z.object({
  answer: z.string().min(1),
  citations: z.array(z.object({ id: z.string(), claim: z.string().min(1) })).max(6),
  insufficientEvidence: z.boolean(),
}).refine(value => value.insufficientEvidence || value.citations.length > 0, { message: "Grounded answers require at least one citation", path: ["citations"] });

export function retrieveDocuments(question: string, contextSlug?: string) {
  const terms = normalizeVietnamese(question).split(/\W+/).filter(x => x.length > 2);
  return documents.map(doc => {
    const haystack = normalizeVietnamese(`${doc.title} ${doc.number} ${doc.summary} ${doc.highlights.join(" ")} ${doc.statusNote}`);
    const score = terms.reduce((sum, term) => sum + (haystack.includes(term) ? 1 : 0), 0) + (doc.slug === contextSlug ? 10 : 0);
    return { doc, score };
  }).filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 4).map(x => x.doc);
}

export function resolveCitations(ids: string[], allowedSlugs: string[]) {
  const allowed = new Set(allowedSlugs);
  return [...new Set(ids)].map(id => documents.find(doc => doc.slug === id && allowed.has(id))).filter((doc): doc is NonNullable<typeof doc> => Boolean(doc)).map(doc => ({ id: doc.slug, title: `${doc.title} ${doc.number}`, url: doc.officialUrl, locator: doc.citationLocator }));
}

export function citationIdsAreValid(ids: string[], allowedSlugs: string[]) {
  const allowed = new Set(allowedSlugs); const unique = new Set(ids);
  return ids.length > 0 && [...unique].every(id => allowed.has(id)) && resolveCitations([...unique], allowedSlugs).length === unique.size;
}
