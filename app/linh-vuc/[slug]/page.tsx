import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DocumentCard } from "@/components/DocumentCard";
import { articles, documents, domainBySlug, domains } from "@/lib/legal-data";
export function generateStaticParams(){return domains.map(({slug})=>({slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;return{title:domainBySlug(slug)?.title||"Lĩnh vực"}}
export default async function DomainPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const domain=domainBySlug(slug);if(!domain)notFound();const docs=documents.filter(x=>x.domain===slug);const posts=articles.filter(x=>x.domain===slug);return <main><section className="page-hero"><div className="shell"><div className="breadcrumbs"><Link href="/">Trang chủ</Link> / Lĩnh vực</div><span className="eyebrow">Chuyên mục</span><h1>{domain.title}</h1><p className="hero-copy">{domain.description}</p></div></section><section className="section"><div className="shell"><h2>Văn bản nền tảng</h2><div className="grid docs">{docs.map(doc=><DocumentCard doc={doc} key={doc.slug}/>)}</div>{posts.length>0&&<><h2 style={{marginTop:70}}>Bài phân tích</h2><div className="grid docs">{posts.map(post=><Link className="card" href={`/bai-viet/${post.slug}`} key={post.slug}><small>{post.readingMinutes} phút đọc</small><h3>{post.title}</h3><p>{post.excerpt}</p><span className="card-link">Đọc bài →</span></Link>)}</div></>}</div></section></main>}
