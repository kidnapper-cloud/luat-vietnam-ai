import Link from "next/link";
import { ArrowRight, BadgeCheck, BookOpenCheck, Database } from "lucide-react";
import { articles, documents, domains } from "@/lib/legal-data";
import { SearchBox } from "@/components/SearchBox";
import { DocumentCard } from "@/components/DocumentCard";

export default function Home() {
  const artUrl = process.env.NEXT_PUBLIC_R2_ASSET_URL || "/zoro-rain-hero.webp";
  return <main>
    <section className="hero"><div className="hero-art" style={{backgroundImage:`url('${artUrl}')`}}/><div className="rain"/><div className="shell"><span className="eyebrow">Hiểu luật từ nguồn chính thức</span><h1>Pháp luật rõ ràng.<br/><em>Quyết định vững vàng.</em></h1><p className="hero-copy">Tra cứu văn bản, đọc phân tích theo tình huống và hỏi trợ lý AI có dẫn nguồn — tập trung vào pháp luật Việt Nam hiện hành.</p><div className="hero-actions"><Link className="button primary" href="#tra-cuu">Tra cứu ngay <ArrowRight size={17}/></Link><Link className="button" href="/tro-ly">Hỏi một vấn đề pháp lý</Link></div><div className="trust-row"><span><BadgeCheck size={16}/> Nguồn Chính phủ & VBPL</span><span><BookOpenCheck size={16}/> Trạng thái hiệu lực rõ ràng</span><span><Database size={16}/> Kiểm chứng 29/08/2026</span></div></div></section>
    <section className="section" id="linh-vuc"><div className="shell"><div className="section-head"><div><span className="eyebrow">Bản đồ pháp lý</span><h2>Chọn đúng lĩnh vực</h2></div><p className="muted">Đi từ chủ đề đến văn bản và bài phân tích liên quan.</p></div><div className="grid domains">{domains.map((d,i)=><Link className="card" href={`/linh-vuc/${d.slug}`} key={d.slug}><div className="card-number">0{i+1}</div><h3>{d.title}</h3><p>{d.description}</p><span className="card-link">Khám phá lĩnh vực →</span></Link>)}</div></div></section>
    <section className="section" id="tra-cuu"><div className="shell"><span className="eyebrow">Tìm không dấu vẫn được</span><h2>Tra cứu trong vài giây</h2><SearchBox/></div></section>
    <section className="section"><div className="shell"><div className="section-head"><div><span className="eyebrow">Văn bản nền tảng</span><h2>Hồ sơ đã kiểm chứng</h2></div><Link className="card-link" href="/van-ban">Xem tất cả →</Link></div><div className="grid docs">{documents.slice(0,6).map((doc)=><DocumentCard doc={doc} key={doc.slug}/>)}</div></div></section>
    <section className="section"><div className="shell"><div className="section-head"><div><span className="eyebrow">Đọc để áp dụng</span><h2>Phân tích theo tình huống</h2></div><Link className="card-link" href="/bai-viet">Thư viện bài viết →</Link></div><div className="article-list"><Link className="card article-feature" href={`/bai-viet/${articles[0].slug}`}><small>{articles[0].readingMinutes} phút đọc</small><h3>{articles[0].title}</h3><p>{articles[0].excerpt}</p><span className="card-link">Đọc bài phân tích →</span></Link><div className="article-stack">{articles.slice(1).map(a=><Link className="card" href={`/bai-viet/${a.slug}`} key={a.slug}><small>{a.readingMinutes} phút đọc</small><h3>{a.title}</h3><p>{a.excerpt}</p><span className="card-link">Đọc tiếp →</span></Link>)}</div></div></div></section>
  </main>;
}
