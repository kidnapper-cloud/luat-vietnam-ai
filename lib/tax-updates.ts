import { documents } from "./legal-data";
import { normalizeVietnamese } from "./search";

export type TaxUpdateKind = "Luật" | "Nghị định" | "Thông tư" | "Hướng dẫn" | "Dự thảo";

export type TaxUpdate = {
  title: string;
  link: string;
  source: string;
  sourceUrl: string;
  publishedAt: string;
  kind: TaxUpdateKind;
  isDraft: boolean;
  documentNumber?: string;
  verification: "Hồ sơ đã kiểm chứng" | "Văn bản có số hiệu" | "Hướng dẫn từ nguồn chính thức" | "Theo dõi dự thảo";
  legalNote: string;
};

const officialHosts = ["chinhphu.vn", "vbpl.vn", "mof.gov.vn", "gdt.gov.vn", "moc.gov.vn", "mt.gov.vn", "mae.gov.vn", "monre.gov.vn", "customs.gov.vn"];

const cleanXml = (value: string) => value
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
  .replace(/&amp;/g, "&")
  .replace(/&quot;/g, '"')
  .replace(/&#39;/g, "'")
  .replace(/&lt;/g, "<")
  .replace(/&gt;/g, ">")
  .trim();

export function classifyTaxUpdate(title: string): TaxUpdateKind {
  const value = title.toLowerCase();
  if (/dự thảo|lấy ý kiến|đề xuất.*(?:sửa|luật|nghị định|thông tư)|sửa (?:đổi )?luật/.test(value)) return "Dự thảo";
  if (/thông tư|tt-btc|tt-tct/.test(value)) return "Thông tư";
  if (/nghị định|nđ-cp/.test(value)) return "Nghị định";
  if (/\bluật\b|qh1[56]/.test(value)) return "Luật";
  return "Hướng dẫn";
}

const documentNumberPattern = /\b\d{1,4}\/\d{4}\/(?:QH\d+|NĐ-CP|ND-CP|TT-[A-ZĐ]+|NQ-[A-ZĐ]+|QĐ-[A-ZĐ]+|CT-[A-ZĐ]+|VBHN-[A-ZĐ]+|CV-[A-ZĐ]+)\b/i;

export function extractDocumentNumber(title: string) {
  return title.match(documentNumberPattern)?.[0].toUpperCase().replace("ND-CP", "NĐ-CP");
}

export function isStrictLegalUpdate(title: string, kind = classifyTaxUpdate(title)) {
  const value = title.toLowerCase().replace(/\s+/g, " ").trim();
  if (extractDocumentNumber(title)) return true;
  if (kind === "Dự thảo") {
    return /dự thảo|lấy ý kiến|sửa (?:đổi )?luật|đề xuất.*(?:luật|nghị định|thông tư)/.test(value)
      && /luật|nghị định|thông tư|văn bản/.test(value);
  }
  if (kind === "Hướng dẫn") return /^(?:toàn văn:\s*)?(?:hướng dẫn|công văn|chỉ thị|quyết định|nghị quyết|văn bản hợp nhất)\b/.test(value);
  return /(?:toàn văn.{0,20})?(?:luật|nghị định|thông tư)\s+số\b/.test(value);
}

export function legalNoteFor(kind: TaxUpdateKind) {
  if (kind === "Dự thảo") return "Chưa có hiệu lực; chỉ dùng để theo dõi nội dung đang được đề xuất hoặc lấy ý kiến.";
  if (kind === "Luật") return "Văn bản cấp luật; cần đối chiếu ngày hiệu lực, điều khoản chuyển tiếp và các văn bản sửa đổi tại hồ sơ gốc.";
  if (kind === "Nghị định") return "Văn bản của Chính phủ; nên đọc cùng luật được quy định chi tiết và kiểm tra ngày hiệu lực.";
  if (kind === "Thông tư") return "Văn bản hướng dẫn chuyên ngành; phạm vi áp dụng phụ thuộc đối tượng, thời kỳ và ngày hiệu lực ghi trong văn bản.";
  return "Hướng dẫn từ nguồn nhà nước; hỗ trợ thực hiện nhưng không tự thay thế văn bản quy phạm pháp luật được viện dẫn.";
}

export function canonicalUpdateKey(title: string) {
  return normalizeVietnamese(title).replace(/[^a-z0-9]+/g, " ").trim();
}

function isOfficialSource(url: string) {
  try {
    const host = new URL(url).hostname.toLowerCase();
    return officialHosts.some((allowed) => host === allowed || host.endsWith(`.${allowed}`));
  } catch {
    return false;
  }
}

export function parseTaxRss(xml: string): TaxUpdate[] {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].flatMap((match) => {
    const body = match[1];
    const read = (tag: string) => cleanXml(body.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`))?.[1] ?? "");
    const sourceMatch = body.match(/<source\s+url="([^"]+)"[^>]*>([\s\S]*?)<\/source>/);
    const sourceUrl = cleanXml(sourceMatch?.[1] ?? "");
    if (!isOfficialSource(sourceUrl)) return [];
    const rawTitle = read("title");
    const title = rawTitle.replace(/\s+-\s+[^-]+$/, "").trim();
    const link = read("link");
    const publishedAt = new Date(read("pubDate") || Date.now()).toISOString();
    const kind = classifyTaxUpdate(title);
    const documentNumber = extractDocumentNumber(title);
    const verification = kind === "Dự thảo" ? "Theo dõi dự thảo" as const : documentNumber ? "Văn bản có số hiệu" as const : "Hướng dẫn từ nguồn chính thức" as const;
    return title && link ? [{ title, link, source: cleanXml(sourceMatch?.[2] ?? new URL(sourceUrl).hostname), sourceUrl, publishedAt, kind, isDraft: kind === "Dự thảo", documentNumber, verification, legalNote: legalNoteFor(kind) }] : [];
  }).filter((item, index, all) => all.findIndex((other) => canonicalUpdateKey(other.title) === canonicalUpdateKey(item.title)) === index)
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

function curatedFallback(): TaxUpdate[] {
  return documents.filter((doc) => doc.domain === "thue").map((doc) => ({
    title: `${doc.title} ${doc.number}`,
    link: `/van-ban/${doc.slug}`,
    source: "Hồ sơ đã kiểm chứng",
    sourceUrl: doc.officialUrl,
    publishedAt: `${doc.issuedDate}T00:00:00.000Z`,
    kind: "Luật" as const,
    isDraft: false,
    documentNumber: doc.number,
    verification: "Hồ sơ đã kiểm chứng" as const,
    legalNote: legalNoteFor("Luật"),
  })).sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

export async function getLatestTaxUpdates(): Promise<{ items: TaxUpdate[]; updatedAt: string; live: boolean }> {
  const query = '("thuế" OR "quản lý thuế" OR "hóa đơn") when:90d';
  try {
    const response = await fetch(`https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=vi&gl=VN&ceid=VN:vi`, {
      headers: { "User-Agent": "Mozilla/5.0 AuLuuVanLuat/1.0" },
      next: { revalidate: 900, tags: ["tax-updates"] },
    });
    if (!response.ok) throw new Error(`Tax RSS ${response.status}`);
    const items = parseTaxRss(await response.text()).filter((item) => isStrictLegalUpdate(item.title, item.kind)).slice(0, 36);
    if (!items.length) throw new Error("Tax RSS returned no official items");
    return { items, updatedAt: new Date().toISOString(), live: true };
  } catch {
    return { items: curatedFallback(), updatedAt: new Date().toISOString(), live: false };
  }
}
