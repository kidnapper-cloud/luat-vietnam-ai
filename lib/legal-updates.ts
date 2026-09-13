import { documents, domainBySlug } from "./legal-data";
import { canonicalUpdateKey, isStrictLegalUpdate, legalNoteFor, parseTaxRss, type TaxUpdate, type TaxUpdateKind } from "./tax-updates";

export type LegalUpdate = TaxUpdate & { domain: string; domainTitle: string; domainSlugs: string[]; domainTitles: string[] };

export const monitorDomains = [
  { slug: "dat-dai-bat-dong-san", title: "Đất đai & bất động sản", query: '("đất đai" OR "bất động sản" OR "nhà ở" OR "quy hoạch sử dụng đất")', match: /đất đai|bất động sản|nhà ở|sử dụng đất|thu hồi đất|địa chính/i },
  { slug: "giao-thong-duong-bo", title: "Giao thông đường bộ", query: '("đường bộ" OR "giao thông đường bộ" OR "vận tải đường bộ")', match: /đường bộ|vận tải đường bộ|xe cơ giới|giấy phép lái xe|an toàn giao thông/i },
  { slug: "duong-sat", title: "Đường sắt", query: '("đường sắt" OR "giao thông đường sắt")', match: /đường sắt|tàu hỏa|tàu hoả|metro/i },
  { slug: "xuat-nhap-khau", title: "Xuất nhập khẩu & hải quan", query: '("hải quan" OR "xuất nhập khẩu" OR "ngoại thương" OR "thuế xuất khẩu" OR "thuế nhập khẩu")', match: /hải quan|xuất nhập khẩu|xuất khẩu|nhập khẩu|ngoại thương|thông quan|cửa khẩu/i },
  { slug: "thue", title: "Thuế & quản lý thuế", query: '("thuế" OR "quản lý thuế" OR "hóa đơn")', match: /thuế|hóa đơn|hoá đơn|người nộp thuế/i },
] as const;

function fallbackForDomain(domain: (typeof monitorDomains)[number]): LegalUpdate[] {
  return documents.filter((doc) => doc.domain === domain.slug).map((doc) => ({
    title: `${doc.title} ${doc.number}`,
    link: `/van-ban/${doc.slug}`,
    source: "Hồ sơ đã kiểm chứng",
    sourceUrl: doc.officialUrl,
    publishedAt: `${doc.issuedDate}T00:00:00.000Z`,
    kind: "Luật" as TaxUpdateKind,
    isDraft: false,
    documentNumber: doc.number,
    verification: "Hồ sơ đã kiểm chứng" as const,
    legalNote: legalNoteFor("Luật"),
    domain: domain.slug,
    domainTitle: domain.title,
    domainSlugs: [domain.slug],
    domainTitles: [domain.title],
  }));
}

async function fetchDomain(domain: (typeof monitorDomains)[number]) {
  const query = `${domain.query} when:90d`;
  try {
    const response = await fetch(`https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=vi&gl=VN&ceid=VN:vi`, {
      headers: { "User-Agent": "Mozilla/5.0 AuLuuVanLuat/1.0" },
      next: { revalidate: 900, tags: ["legal-updates", `legal-updates-${domain.slug}`] },
    });
    if (!response.ok) throw new Error(`Legal RSS ${response.status}`);
    const items = parseTaxRss(await response.text())
      .filter((item) => domain.match.test(item.title) && isStrictLegalUpdate(item.title, item.kind))
      .slice(0, 18)
      .map((item) => ({ ...item, domain: domain.slug, domainTitle: domain.title, domainSlugs: [domain.slug], domainTitles: [domain.title] }));
    if (!items.length) throw new Error("No official legal updates");
    return { items, live: true };
  } catch {
    return { items: fallbackForDomain(domain), live: false };
  }
}

export async function getLatestLegalUpdates() {
  const results = await Promise.all(monitorDomains.map(fetchDomain));
  const merged = new Map<string, LegalUpdate>();
  for (const item of results.flatMap((result) => result.items)) {
    const key = canonicalUpdateKey(item.title);
    const current = merged.get(key);
    if (!current) { merged.set(key, item); continue; }
    if (!current.domainSlugs.includes(item.domain)) current.domainSlugs.push(item.domain);
    if (!current.domainTitles.includes(item.domainTitle)) current.domainTitles.push(item.domainTitle);
    current.domainTitle = current.domainTitles.join(" · ");
  }
  const items = [...merged.values()].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  return { items, updatedAt: new Date().toISOString(), liveDomains: results.filter((result) => result.live).length, totalDomains: monitorDomains.length };
}

export function isMonitoredDomain(slug: string) {
  return monitorDomains.some((domain) => domain.slug === slug) && Boolean(domainBySlug(slug));
}
