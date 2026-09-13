export type LegalStatus = "effective" | "partially-effective" | "repealed" | "needs-review";

export type LegalDomain = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: string;
  accent: string;
};

export type LegalDocument = {
  slug: string;
  number: string;
  title: string;
  domain: string;
  issuedDate: string;
  effectiveDate: string;
  issuer: string;
  status: LegalStatus;
  statusNote: string;
  amendedBy?: { number: string; title: string; effectiveDate: string; officialUrl: string }[];
  verifiedAt: string;
  summary: string;
  highlights: string[];
  officialUrl: string;
  statusUrl?: string;
  resources?: {
    title: string;
    number?: string;
    kind: "PDF" | "Toàn văn" | "Văn bản liên quan";
    url: string;
    note?: string;
    issuedDate?: string;
    effectiveDate?: string;
    status?: "effective" | "future" | "amended" | "expired-draft" | "reference";
  }[];
  citationLocator: string;
};

export type LegalArticle = {
  slug: string;
  title: string;
  domain: string;
  excerpt: string;
  readingMinutes: number;
  updatedAt: string;
  documentSlugs: string[];
  sections: { heading: string; paragraphs: string[] }[];
};
