import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink, FileText } from "lucide-react";
import { documentBySlug, documents, domainBySlug, statusLabel } from "@/lib/legal-data";

export function generateStaticParams() { return documents.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const doc = documentBySlug(slug);
  return { title: doc ? `${doc.title} ${doc.number}` : "Không tìm thấy" };
}

export default async function DocumentDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const doc = documentBySlug(slug); if (!doc) notFound(); const domain = domainBySlug(doc.domain);
  return <main>
    <section className="page-hero"><div className="shell"><div className="breadcrumbs"><Link href="/">Trang chủ</Link> / <Link href="/van-ban">Văn bản</Link> / {doc.number}</div><span className="eyebrow">{domain?.title}</span><h1>{doc.title}</h1><p className="hero-copy">{doc.number} · {doc.issuer}</p><div className="fact-grid"><div className="fact"><small>Ban hành</small><strong>{new Date(doc.issuedDate).toLocaleDateString("vi-VN")}</strong></div><div className="fact"><small>Hiệu lực chung</small><strong>{new Date(doc.effectiveDate).toLocaleDateString("vi-VN")}</strong></div><div className="fact"><small>Trạng thái hiện tại</small><strong>{statusLabel[doc.status]}</strong></div><div className="fact"><small>Xác minh lần cuối</small><strong>{new Date(doc.verifiedAt).toLocaleDateString("vi-VN")}</strong></div></div></div></section>
    <div className="shell prose-wrap"><article className="prose"><div className="notice">Bản tóm lược giúp định hướng tra cứu. Khi áp dụng vào vụ việc cụ thể, hãy đọc toàn văn và văn bản sửa đổi/hướng dẫn tại nguồn chính thức.</div><h2>Tóm tắt những điểm chính</h2><p className="summary-lead">{doc.summary}</p><ul className="highlight-list">{doc.highlights.map(x => <li key={x}>{x}</li>)}</ul><h2>Ghi chú hiệu lực và sửa đổi</h2><p>{doc.statusNote}</p>{doc.amendedBy?.map(item => <p key={item.number}><a href={item.officialUrl} target="_blank" rel="noreferrer">{item.number} — {item.title} (hiệu lực {new Date(item.effectiveDate).toLocaleDateString("vi-VN")}) ↗</a></p>)}{doc.resources?.length ? <><h2>PDF và văn bản liên quan</h2><div className="resource-list">{doc.resources.map((item, index) => <a className="resource-item" href={item.url} target="_blank" rel="noreferrer" key={`${item.url}-${index}`}><span className={`resource-icon ${item.kind === "PDF" ? "pdf" : ""}`}><FileText size={19}/></span><span><strong>{item.title}</strong><small>{[item.number, item.kind, item.note].filter(Boolean).join(" · ")}</small></span><ExternalLink size={16}/></a>)}</div></> : null}<p className="muted">Vị trí kiểm chứng: {doc.citationLocator}</p><h2>Cách sử dụng hồ sơ này</h2><p>Bắt đầu từ vấn đề thực tế, xác định điều khoản liên quan, sau đó kiểm tra văn bản hướng dẫn và lịch sử hiệu lực tại thời điểm sự việc phát sinh. Trợ lý AI có thể giúp lập bản đồ câu hỏi, nhưng không thay thế việc thẩm định hồ sơ.</p></article>
      <aside className="aside"><div className="aside-box"><h3>Nguồn chính thức</h3><a href={doc.officialUrl} target="_blank" rel="noreferrer">Toàn văn/hồ sơ gốc <ExternalLink size={13} /></a>{doc.statusUrl && <a href={doc.statusUrl} target="_blank" rel="noreferrer">Lịch sử hoặc thuộc tính hiệu lực <ExternalLink size={13} /></a>}<Link href={`/tro-ly?van-ban=${doc.slug}`}>Hỏi AI về văn bản này →</Link></div></aside>
    </div>
  </main>;
}
