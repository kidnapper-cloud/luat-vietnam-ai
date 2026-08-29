"use client";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { DocumentCard } from "./DocumentCard";
import { articles, documents, domains, domainBySlug } from "@/lib/legal-data";
import { normalizeVietnamese } from "@/lib/search";

export function LibraryFilter({ mode }: { mode: "documents" | "articles" }) {
  const params = useSearchParams(); const pathname = usePathname(); const router = useRouter();
  const query = params.get("q") || ""; const domain = params.get("domain") || ""; const status = params.get("status") || "";
  function update(key: string, value: string) { const next = new URLSearchParams(params.toString()); if (value) next.set(key, value); else next.delete(key); router.replace(`${pathname}?${next.toString()}`, { scroll: false }); }
  const needle = normalizeVietnamese(query);
  const filteredDocs = documents.filter(d => (!needle || normalizeVietnamese(`${d.title} ${d.number} ${d.summary}`).includes(needle)) && (!domain || d.domain === domain) && (!status || d.status === status));
  const filteredArticles = articles.filter(a => (!needle || normalizeVietnamese(`${a.title} ${a.excerpt}`).includes(needle)) && (!domain || a.domain === domain));
  return <><div className="filterbar"><input aria-label="Tìm trong thư viện" value={query} onChange={e => update("q", e.target.value)} placeholder="Tìm tiêu đề, số hiệu, nội dung…" /><select aria-label="Lọc lĩnh vực" value={domain} onChange={e => update("domain", e.target.value)}><option value="">Tất cả lĩnh vực</option>{domains.map(d => <option value={d.slug} key={d.slug}>{d.shortTitle}</option>)}</select>{mode === "documents" && <select aria-label="Lọc hiệu lực" value={status} onChange={e => update("status", e.target.value)}><option value="">Mọi trạng thái</option><option value="effective">Còn hiệu lực</option><option value="partially-effective">Hiệu lực một phần</option><option value="needs-review">Cần kiểm tra</option></select>}</div>{mode === "documents" ? <div className="grid docs">{filteredDocs.map(doc => <DocumentCard doc={doc} key={doc.slug} />)}{!filteredDocs.length && <p className="empty">Không có văn bản phù hợp.</p>}</div> : <div className="grid docs">{filteredArticles.map(post => <Link className="card" href={`/bai-viet/${post.slug}`} key={post.slug}><small>{domainBySlug(post.domain)?.title} · {post.readingMinutes} phút</small><h3>{post.title}</h3><p>{post.excerpt}</p><span className="card-link">Đọc bài phân tích →</span></Link>)}{!filteredArticles.length && <p className="empty">Không có bài viết phù hợp.</p>}</div>}</>;
}
