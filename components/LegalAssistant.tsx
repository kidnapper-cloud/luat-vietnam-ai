"use client";
import { FormEvent, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Send, Sparkles } from "lucide-react";

type Source = { id: string; title: string; url: string; locator: string };
type Citation = { id: string; claim: string };
type Msg = { role: "user" | "assistant"; content: string; sources?: Source[]; citations?: Citation[] };
const prompts = ["Khi mua đất cần kiểm tra những gì?", "Phân biệt Luật Đường bộ và luật về trật tự an toàn?", "Một lô hàng nhập khẩu cần đi qua các bước pháp lý nào?"];

export function LegalAssistant() {
  const searchParams = useSearchParams(); const contextSlug = searchParams.get("van-ban") || undefined;
  const [messages, setMessages] = useState<Msg[]>([{ role: "assistant", content: contextSlug ? "Em đã ưu tiên văn bản anh vừa mở. Anh đặt câu hỏi cụ thể để em đối chiếu nguồn." : "Anh mô tả vấn đề hoặc chọn một câu hỏi mẫu. Em sẽ chỉ trả lời trong phạm vi kho văn bản đã kiểm chứng và luôn chỉ ra nguồn." }]);
  const [input, setInput] = useState(""); const [loading, setLoading] = useState(false);
  async function ask(value: string) {
    if (!value.trim() || loading) return; setMessages(m => [...m, { role: "user", content: value }]); setInput(""); setLoading(true);
    try { const res = await fetch("/api/ai", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ question: value, contextSlug }) }); const data = await res.json(); if (!res.ok) throw new Error(data.error || "Dịch vụ chưa sẵn sàng"); setMessages(m => [...m, { role: "assistant", content: data.answer || "Không thể trả lời lúc này.", sources: data.sources, citations: data.citations }]); }
    catch (error) { setMessages(m => [...m, { role: "assistant", content: error instanceof Error ? error.message : "Kết nối AI đang gián đoạn. Anh có thể mở trực tiếp hồ sơ văn bản ở thư viện." }]); }
    finally { setLoading(false); }
  }
  function submit(e: FormEvent) { e.preventDefault(); void ask(input); }
  return <div className="assistant-layout"><aside><span className="eyebrow">Gợi ý bắt đầu</span><h2>Hỏi đúng, hiểu sâu</h2><p className="muted">Không nhập dữ liệu cá nhân nhạy cảm hoặc bí mật hồ sơ.</p><div className="prompt-list">{prompts.map(p => <button className="prompt-chip" disabled={loading} key={p} onClick={() => void ask(p)}>{p}</button>)}</div></aside><section className="chat" aria-live="polite"><div className="messages">{messages.map((m, i) => <div className={`message ${m.role}`} key={i}>{m.content}{m.citations?.map((c, n) => <p className="muted" key={`${c.id}-${n}`}>[{n + 1}] {c.claim}</p>)}{m.sources && m.sources.length > 0 && <div className="sources"><strong>Nguồn chính thức:</strong>{m.sources.map((s, n) => <div key={s.url}>[{n + 1}] <a href={s.url} target="_blank" rel="noreferrer">{s.title} — {s.locator} ↗</a></div>)}</div>}</div>)}{loading && <div className="message"><Sparkles size={16} /> Đang đối chiếu nguồn…</div>}</div><form className="composer" onSubmit={submit}><textarea aria-label="Câu hỏi pháp lý" maxLength={2000} rows={2} value={input} onChange={e => setInput(e.target.value)} placeholder="Mô tả câu hỏi pháp lý của anh…" /><button className="button primary" aria-label="Gửi" disabled={loading}><Send size={18} /></button></form></section></div>;
}
