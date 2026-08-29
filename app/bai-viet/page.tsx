import type { Metadata } from "next";
import { Suspense } from "react";
import { LibraryFilter } from "@/components/LibraryFilter";
export const metadata:Metadata={title:"Bài phân tích"};
export default function ArticlesPage(){return <main><section className="page-hero"><div className="shell"><span className="eyebrow">Từ quy định đến tình huống</span><h1>Bài phân tích pháp luật</h1><p className="hero-copy">Các lộ trình đọc giúp anh đặt đúng câu hỏi trước khi đi sâu vào điều khoản.</p></div></section><section className="section"><div className="shell"><Suspense fallback={<p>Đang tải bài viết…</p>}><LibraryFilter mode="articles"/></Suspense></div></section></main>}
