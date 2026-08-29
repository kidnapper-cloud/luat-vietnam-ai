import type { Metadata } from "next";
import { Suspense } from "react";
import { LibraryFilter } from "@/components/LibraryFilter";
export const metadata: Metadata = { title: "Thư viện văn bản" };
export default function DocumentsPage(){return <main><section className="page-hero"><div className="shell"><span className="eyebrow">Thư viện nguồn</span><h1>Văn bản pháp luật</h1><p className="hero-copy">Hồ sơ tóm tắt, trạng thái hiệu lực và liên kết về nguồn công bố chính thức.</p></div></section><section className="section"><div className="shell"><Suspense fallback={<p>Đang tải thư viện…</p>}><LibraryFilter mode="documents"/></Suspense></div></section></main>}
