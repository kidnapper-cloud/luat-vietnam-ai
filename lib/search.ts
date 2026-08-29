import { articles, documents, domains } from "./legal-data";

export function normalizeVietnamese(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
}

export function searchLegal(query: string) {
  const needle = normalizeVietnamese(query.trim());
  if (!needle) return [];
  return [
    ...documents.map((item) => ({ type: "Văn bản", title: `${item.title} ${item.number}`, href: `/van-ban/${item.slug}`, text: `${item.title} ${item.number} ${item.summary} ${item.highlights.join(" ")}` })),
    ...articles.map((item) => ({ type: "Bài phân tích", title: item.title, href: `/bai-viet/${item.slug}`, text: `${item.title} ${item.excerpt}` })),
    ...domains.map((item) => ({ type: "Lĩnh vực", title: item.title, href: `/linh-vuc/${item.slug}`, text: `${item.title} ${item.description}` })),
  ].filter((item) => normalizeVietnamese(item.text).includes(needle));
}
