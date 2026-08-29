import type { Metadata } from "next";
import { Suspense } from "react";
import { LegalAssistant } from "@/components/LegalAssistant";
export const metadata:Metadata={title:"Trợ lý pháp luật AI"};
export default function AssistantPage(){return <main><section className="page-hero"><div className="shell"><span className="eyebrow">AI có giới hạn và dẫn nguồn</span><h1>Trợ lý pháp luật</h1><p className="hero-copy">Giúp phân loại vấn đề, tìm văn bản và giải thích bằng ngôn ngữ dễ hiểu.</p></div></section><div className="shell"><Suspense fallback={<p className="muted">Đang mở trợ lý…</p>}><LegalAssistant/></Suspense></div></main>}
