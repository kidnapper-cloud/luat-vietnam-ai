"use client";

import { FormEvent, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BookOpen, ExternalLink, FileText, Send, Sparkles } from "lucide-react";
import { documents, domains, statusLabel } from "@/lib/legal-data";

type Source = { id: string; title: string; url: string; locator: string };
type Citation = { id: string; claim: string };
type AnswerSection = { heading: string; content: string };
type AnswerTable = { title: string; headers: string[]; rows: string[][]; note?: string };
type Msg = { role: "user" | "assistant"; content: string; sections?: AnswerSection[]; table?: AnswerTable; sources?: Source[]; citations?: Citation[]; modelUsed?: string; deepResearch?: { requestedUrls: number; openedUrls: number } };
type ResourceTab = "Văn bản gốc" | "Nghị định" | "Nghị quyết" | "Thông tư" | "Văn bản hợp nhất" | "Hướng dẫn" | "Dự thảo" | "Liên quan";

const resourceTabs: ResourceTab[] = ["Văn bản gốc", "Nghị định", "Nghị quyết", "Thông tư", "Văn bản hợp nhất", "Hướng dẫn", "Dự thảo", "Liên quan"];
const prompts = ["Giải thích phạm vi, đối tượng áp dụng và các điểm chính của luật này.", "Lập bảng các mốc hiệu lực, văn bản sửa đổi và lưu ý áp dụng.", "Liệt kê hồ sơ, điều kiện và trình tự cần kiểm tra cho tình huống thực tế."];
const resourceStatusLabel = { effective: "Đang áp dụng", future: "Sắp có hiệu lực", amended: "Đã được sửa đổi", "expired-draft": "Dự thảo hết hạn góp ý", reference: "Tài liệu tham chiếu" } as const;

function formatDate(value?: string) { return value ? new Date(`${value}T00:00:00`).toLocaleDateString("vi-VN") : undefined; }

function classifyResource(title: string, number = ""): ResourceTab {
  const value = `${title} ${number}`.toLowerCase();
  if (/văn bản hợp nhất|vbhn/.test(value)) return "Văn bản hợp nhất";
  if (/dự thảo|lấy ý kiến/.test(value)) return "Dự thảo";
  if (/thông tư|tt-/.test(value)) return "Thông tư";
  if (/nghị định|nđ-cp/.test(value)) return "Nghị định";
  if (/nghị quyết|nq-/.test(value)) return "Nghị quyết";
  if (/hướng dẫn|giới thiệu|điểm mới|công văn|quyết định|kế hoạch/.test(value)) return "Hướng dẫn";
  return "Liên quan";
}

export function LegalAssistant() {
  const searchParams = useSearchParams();
  const requestedSlug = searchParams.get("van-ban") || "";
  const initialDocument = documents.find(document => document.slug === requestedSlug) ?? documents[0];
  const [domainSlug, setDomainSlug] = useState(initialDocument.domain);
  const domainDocuments = useMemo(() => documents.filter(document => document.domain === domainSlug), [domainSlug]);
  const [documentSlug, setDocumentSlug] = useState(initialDocument.slug);
  const activeDocument = documents.find(document => document.slug === documentSlug && document.domain === domainSlug) ?? domainDocuments[0];
  const [resourceTab, setResourceTab] = useState<ResourceTab>("Văn bản gốc");
  const [messages, setMessages] = useState<Msg[]>([{ role: "assistant", content: "Anh chọn một luật ở phía trên. Em sẽ giải thích theo đúng hồ sơ đã kiểm chứng, lập bảng khi có dữ liệu đối chiếu và chỉ rõ nguồn chính thức." }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const resources = useMemo(() => {
    if (!activeDocument) return [];
    if (resourceTab === "Văn bản gốc") return [
      { title: `${activeDocument.title} ${activeDocument.number}`, number: activeDocument.number, kind: "Toàn văn", url: activeDocument.officialUrl },
      ...(activeDocument.statusUrl ? [{ title: "Hồ sơ hiệu lực và lịch sử văn bản", number: activeDocument.number, kind: "Kiểm tra hiệu lực", url: activeDocument.statusUrl }] : []),
      ...(activeDocument.resources ?? []).filter(resource => resource.kind === "PDF" && resource.number === activeDocument.number),
    ];
    return (activeDocument.resources ?? []).filter(resource => classifyResource(resource.title, resource.number) === resourceTab);
  }, [activeDocument, resourceTab]);

  function changeDomain(nextDomain: string) {
    const first = documents.find(document => document.domain === nextDomain);
    if (!first) return;
    setDomainSlug(nextDomain);
    setDocumentSlug(first.slug);
    setResourceTab("Văn bản gốc");
  }

  function changeDocument(slug: string) {
    setDocumentSlug(slug);
    setResourceTab("Văn bản gốc");
  }

  async function ask(value: string) {
    if (!value.trim() || loading || !activeDocument) return;
    setMessages(messages => [...messages, { role: "user", content: value }]);
    setInput("");
    setLoading(true);
    try {
      const response = await fetch("/api/ai", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ question: value, contextSlug: activeDocument.slug }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Dịch vụ chưa sẵn sàng");
      setMessages(messages => [...messages, { role: "assistant", content: data.answer || "Không thể trả lời lúc này.", sections: data.sections, table: data.table, sources: data.sources, citations: data.citations, modelUsed: data.modelUsed, deepResearch: data.deepResearch }]);
    } catch (error) {
      setMessages(messages => [...messages, { role: "assistant", content: error instanceof Error ? error.message : "Kết nối AI đang gián đoạn." }]);
    } finally {
      setLoading(false);
    }
  }

  function submit(event: FormEvent) { event.preventDefault(); void ask(input); }

  if (!activeDocument) return <p className="empty">Chưa có văn bản trong lĩnh vực này.</p>;

  return <div className="legal-workbench">
    <section className="law-browser" aria-label="Chọn luật và văn bản liên quan">
      <div className="domain-tabs" role="tablist" aria-label="Lĩnh vực pháp luật">{domains.map(domain => <button role="tab" aria-selected={domainSlug === domain.slug} className={domainSlug === domain.slug ? "active" : ""} onClick={() => changeDomain(domain.slug)} key={domain.slug}>{domain.shortTitle}</button>)}</div>
      <div className="law-tabs" role="tablist" aria-label="Danh sách luật">{domainDocuments.map(document => <button role="tab" aria-selected={activeDocument.slug === document.slug} className={activeDocument.slug === document.slug ? "active" : ""} onClick={() => changeDocument(document.slug)} key={document.slug}><BookOpen size={15}/><span>{document.title}<small>{document.number}</small></span></button>)}</div>
      <div className="law-summary">
        <div><span className={`status ${activeDocument.status}`}>{statusLabel[activeDocument.status]}</span><h2>{activeDocument.title}</h2><p className="muted">{activeDocument.number} · {activeDocument.issuer} · hiệu lực chung {new Date(`${activeDocument.effectiveDate}T00:00:00`).toLocaleDateString("vi-VN")}</p></div>
        <p>{activeDocument.summary}</p><p className="legal-caution">{activeDocument.statusNote}</p>
      </div>
      <div className="resource-tabs" role="tablist" aria-label="Loại văn bản">{resourceTabs.map(tab => <button role="tab" aria-selected={resourceTab === tab} className={resourceTab === tab ? "active" : ""} onClick={() => setResourceTab(tab)} key={tab}>{tab}</button>)}</div>
      <div className="assistant-resources">{resources.map(resource => <a href={resource.url} target="_blank" rel="noreferrer" key={`${resource.url}-${resource.title}`}><FileText size={17}/><span><strong>{resource.title}</strong><small>{resource.number ?? resource.kind}{"status" in resource && resource.status ? ` · ${resourceStatusLabel[resource.status]}` : ""}{"effectiveDate" in resource && resource.effectiveDate ? ` · hiệu lực ${formatDate(resource.effectiveDate)}` : ""}</small>{"note" in resource && resource.note && <small className="resource-note">{resource.note}</small>}</span><ExternalLink size={15}/></a>)}{!resources.length && <p className="empty">Hồ sơ đã kiểm chứng hiện chưa có tài liệu thuộc nhóm này. Hệ thống không tự thêm nguồn chưa xác minh.</p>}</div>
    </section>

    <div className="assistant-layout">
      <aside><span className="eyebrow">Gemini 3.7 Flash · đọc toàn văn</span><h2>{activeDocument.title}</h2><p className="muted">AI tự mở nguồn chính thức/PDF của {activeDocument.number}, đọc sâu nội dung liên quan và đối chiếu tối đa bốn hồ sơ pháp lý.</p><div className="prompt-list">{prompts.map(prompt => <button className="prompt-chip" disabled={loading} key={prompt} onClick={() => void ask(prompt)}>{prompt}</button>)}</div><div className="notice">Không nhập dữ liệu cá nhân nhạy cảm. Luôn mở nguồn gốc trước khi dùng kết quả cho hồ sơ thực tế.</div></aside>
      <section className="chat" aria-live="polite">
        <div className="messages">{messages.map((message, index) => <div className={`message ${message.role}`} key={index}>
          <p className="message-lead">{message.content}</p>
          {message.modelUsed && <small className="model-used">Phân tích bởi {message.modelUsed}</small>}
          {message.deepResearch && <small className="model-used"> · đã mở {message.deepResearch.openedUrls}/{message.deepResearch.requestedUrls} nguồn toàn văn/PDF</small>}
          {message.sections?.map(section => <section className="answer-section" key={section.heading}><h3>{section.heading}</h3><p>{section.content}</p></section>)}
          {message.table && <div className="answer-table"><h3>{message.table.title}</h3><div className="table-scroll"><table><thead><tr>{message.table.headers.map(header => <th key={header}>{header}</th>)}</tr></thead><tbody>{message.table.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>)}</tbody></table></div>{message.table.note && <small>{message.table.note}</small>}</div>}
          {message.citations?.map((citation, citationIndex) => { const sourceNumber = (message.sources?.findIndex(source => source.id === citation.id) ?? citationIndex) + 1; return <p className="citation" key={`${citation.id}-${citationIndex}`}>[{sourceNumber}] {citation.claim}</p>; })}
          {message.sources && message.sources.length > 0 && <div className="sources"><strong>Nguồn chính thức:</strong>{message.sources.map((source, sourceIndex) => <div key={source.url}>[{sourceIndex + 1}] <a href={source.url} target="_blank" rel="noreferrer">{source.title} — {source.locator} ↗</a></div>)}</div>}
        </div>)}{loading && <div className="message"><Sparkles size={16}/> Đang tự mở toàn văn/PDF, đọc hết phần liên quan và đối chiếu hiệu lực…</div>}</div>
        <form className="composer" onSubmit={submit}><textarea aria-label="Câu hỏi pháp lý" maxLength={2000} rows={3} value={input} onChange={event => setInput(event.target.value)} placeholder={`Hỏi chi tiết về ${activeDocument.title}…`}/><button className="button primary" aria-label="Gửi" disabled={loading}><Send size={18}/></button></form>
      </section>
    </div>
  </div>;
}
