import type { Metadata } from "next";
import { Suspense } from "react";
import { LegalAssistant } from "@/components/LegalAssistant";
export const metadata:Metadata={title:"Trợ lý pháp luật AI"};
export default function AssistantPage(){return <main><section className="page-hero"><div className="shell"><span className="eyebrow">AI giải thích chi tiết · có bảng · dẫn nguồn</span><h1>Trợ lý nghiên cứu luật</h1><p className="hero-copy">Chọn lĩnh vực và từng luật riêng, mở văn bản liên quan rồi yêu cầu AI phân tích theo tình huống.</p></div></section><div className="shell"><Suspense fallback={<p className="muted">Đang mở trợ lý…</p>}><LegalAssistant/></Suspense></div></main>}
