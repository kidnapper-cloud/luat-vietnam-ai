import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { generateObject } from "ai";
import { NextResponse } from "next/server";
import { aiOutputSchema, aiRequestSchema, citationIdsAreValid, resolveCitations, retrieveDocuments } from "@/lib/ai-core";

const localBuckets = new Map<string, { count: number; reset: number }>();
async function rateLimit(ip: string) {
  const endpoint = process.env.RATE_LIMIT_API_URL; const token = process.env.RATE_LIMIT_API_TOKEN;
  if (endpoint && token) {
    try { const response = await fetch(endpoint, { method: "POST", headers: { authorization: `Bearer ${token}`, "content-type": "application/json" }, body: JSON.stringify({ key: ip }), cache: "no-store", signal: AbortSignal.timeout(3500) }); return response.ok; } catch { return false; }
  }
  if (process.env.VERCEL) return false;
  const now = Date.now(); if (localBuckets.size > 1000) for (const [key, value] of localBuckets) if (value.reset < now) localBuckets.delete(key);
  const current = localBuckets.get(ip); if (!current || current.reset < now) { localBuckets.set(ip, { count: 1, reset: now + 60_000 }); return true; } if (current.count >= 12) return false; current.count++; return true;
}
const json = (body: object, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!(await rateLimit(ip))) return json({ error: "Trợ lý AI chưa sẵn sàng hoặc giới hạn truy cập đã đạt. Vui lòng thử lại sau." }, 429);
  let payload: unknown; try { payload = await request.json(); } catch { return json({ error: "Dữ liệu không hợp lệ." }, 400); }
  const parsed = aiRequestSchema.safeParse(payload); if (!parsed.success) return json({ error: "Câu hỏi cần từ 5 đến 2.000 ký tự." }, 400);
  if (!process.env.GEMINI_API_KEY) return json({ error: "Trợ lý AI chưa được kích hoạt trên môi trường này." }, 503);
  const relevant = retrieveDocuments(parsed.data.question, parsed.data.contextSlug);
  if (!relevant.length) return json({ answer: "Kho dữ liệu hiện chưa đủ bằng chứng để trả lời câu hỏi này. Anh hãy chọn một lĩnh vực hoặc mở nguồn chính thức để tra cứu thêm.", citations: [], insufficientEvidence: true });
  const allowed = relevant.map(doc => doc.slug);
  const corpus = relevant.map(doc => `ID: ${doc.slug}\n${doc.title} ${doc.number}\nTrạng thái: ${doc.status}. ${doc.statusNote}\nHiệu lực chung: ${doc.effectiveDate}\nTóm tắt: ${doc.summary}\nPhạm vi: ${doc.highlights.join("; ")}\nVị trí kiểm chứng: ${doc.citationLocator}`).join("\n\n");
  const googleProvider = createGoogleGenerativeAI({ apiKey: process.env.GEMINI_API_KEY });
  const google = (_model: string) => googleProvider("gemini-3.5-flash");
  try {
    const result = await generateObject({ model: google("gemini-2.5-flash"), schema: aiOutputSchema, abortSignal: AbortSignal.timeout(18_000), system: `Bạn là trợ lý tra cứu pháp luật Việt Nam. Chỉ được dùng dữ liệu dưới đây. Mỗi nhận định pháp lý phải gắn một citation ID có trong dữ liệu; không bịa số điều. Nếu chưa đủ bằng chứng, đặt insufficientEvidence=true và nói rõ giới hạn. Đây là thông tin tham khảo, không phải tư vấn pháp lý. Trả lời tiếng Việt, dễ hiểu.\n\n${corpus}`, prompt: parsed.data.question });
    const citationIds = result.object.citations.map(c => c.id); const resolved = resolveCitations(citationIds, allowed);
    if (!result.object.insufficientEvidence && !citationIdsAreValid(citationIds, allowed)) return json({ error: "AI không tạo được trích dẫn hợp lệ. Vui lòng thử câu hỏi cụ thể hơn." }, 502);
    if (result.object.insufficientEvidence && citationIds.some(id => !allowed.includes(id))) return json({ error: "AI trả về nguồn ngoài phạm vi cho phép." }, 502);
    return json({ answer: result.object.answer, citations: result.object.citations.filter(c => resolved.some(r => r.id === c.id)), sources: resolved, insufficientEvidence: result.object.insufficientEvidence });
  } catch (error) {
    if (error instanceof DOMException && error.name === "TimeoutError") return json({ error: "Dịch vụ AI phản hồi quá lâu. Anh vui lòng thử lại." }, 504);
    console.error("AI provider failure", { name: error instanceof Error ? error.name : "unknown", statusCode: typeof error === "object" && error && "statusCode" in error ? (error as { statusCode?: unknown }).statusCode : undefined });
    return json({ error: "Dịch vụ AI tạm thời chưa phản hồi." }, 502);
  }
}
