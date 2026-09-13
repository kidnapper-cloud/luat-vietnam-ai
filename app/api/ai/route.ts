import { NextResponse } from "next/server";
import { aiOutputSchema, aiRequestSchema, buildDeepResearchSources, citationIdsAreValid, GEMINI_MODEL, resolveCitations, retrieveDocuments } from "@/lib/ai-core";

export const maxDuration = 60;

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
  const { question, contextSlug } = parsed.data;
  if (!process.env.GEMINI_API_KEY) return json({ error: "Trợ lý AI chưa được kích hoạt trên môi trường này." }, 503);
  const relevant = retrieveDocuments(question, contextSlug);
  if (!relevant.length) return json({ answer: "Kho dữ liệu hiện chưa đủ bằng chứng để trả lời câu hỏi này. Anh hãy chọn một lĩnh vực hoặc mở nguồn chính thức để tra cứu thêm.", citations: [], insufficientEvidence: true });
  const allowed = relevant.map(doc => doc.slug);
  const deepResearchDocuments = contextSlug ? relevant.filter(doc => doc.slug === contextSlug) : relevant.slice(0, 2);
  const deepResearchSources = buildDeepResearchSources(deepResearchDocuments, contextSlug, 8);
  const corpus = relevant.map(doc => `${doc.slug === contextSlug ? "[VĂN BẢN ĐANG CHỌN]\n" : ""}ID: ${doc.slug}\n${doc.title} ${doc.number}\nCơ quan ban hành: ${doc.issuer}\nNgày ban hành: ${doc.issuedDate}\nTrạng thái: ${doc.status}. ${doc.statusNote}\nHiệu lực chung: ${doc.effectiveDate}\nTóm tắt: ${doc.summary}\nCác điểm đã kiểm chứng: ${doc.highlights.join("; ")}\nVăn bản/PDF liên quan: ${doc.resources?.map(resource => `${resource.title}${resource.number ? ` (${resource.number})` : ""} [${resource.kind}; trạng thái ${resource.status ?? "chưa gắn nhãn"}${resource.issuedDate ? `; ban hành ${resource.issuedDate}` : ""}${resource.effectiveDate ? `; hiệu lực ${resource.effectiveDate}` : ""}${resource.note ? `; lưu ý: ${resource.note}` : ""}]`).join("; ") || "Chưa lập danh mục"}\nVị trí kiểm chứng: ${doc.citationLocator}`).join("\n\n");
  const sourceCatalog = deepResearchSources.map(source => `- ID ${source.documentId} | ${source.label}: ${source.url}`).join("\n");
  const system = `Bạn là trợ lý nghiên cứu pháp luật Việt Nam. Chỉ dùng hồ sơ và URL nguồn chính thức được cung cấp; tuyệt đối không bịa số điều, mức tiền, thời hạn hoặc tình trạng hiệu lực. Nếu có nhãn [VĂN BẢN ĐANG CHỌN], phải lấy văn bản đó làm trọng tâm; văn bản khác chỉ dùng để giải thích sửa đổi, hướng dẫn hoặc đối chiếu trực tiếp.

BẮT BUỘC trước khi trả lời:
1. Dùng URL Context để tự mở nguồn toàn văn/PDF của văn bản đang chọn và mọi văn bản sửa đổi hoặc hướng dẫn liên quan trực tiếp đến câu hỏi.
2. Đọc toàn bộ phần liên quan trong nguồn, kể cả bảng, phụ lục và ghi chú hiệu lực; không chỉ dựa vào tóm tắt hồ sơ.
3. Đối chiếu nội dung đọc được với trạng thái hiệu lực trong hồ sơ. Nếu URL không mở được hoặc không thấy điều khoản cần thiết, đặt insufficientEvidence=true và nói rõ nguồn nào cần kiểm tra thủ công.
4. Mỗi citation.id phải là đúng ID hồ sơ đi kèm URL đã đọc; không dùng URL hoặc ID ngoài danh mục.

Yêu cầu trình bày:
- answer: kết luận ngắn, trực tiếp.
- sections: 3-7 mục phân tích chi tiết; ưu tiên phạm vi điều chỉnh, đối tượng áp dụng, điều kiện/thủ tục, mốc hiệu lực, văn bản sửa đổi và lưu ý thực hiện.
- table: tạo bảng khi có mức tiền, mốc thời gian, điều kiện, hồ sơ, lộ trình hoặc nội dung đối chiếu. Mọi ô phải có căn cứ trong nguồn đã đọc.
- Phân biệt rõ văn bản đang có hiệu lực, hiệu lực một phần, văn bản tương lai và dự thảo. Dự thảo không phải quy định đã có hiệu lực.
- Đây là thông tin tham khảo, không thay thế tư vấn pháp lý. Trả lời tiếng Việt dễ hiểu.

HỒ SƠ ĐỊNH TUYẾN ĐÃ KIỂM CHỨNG:
${corpus}

DANH MỤC URL ĐƯỢC PHÉP TỰ MỞ:
${sourceCatalog}`;
  const responseSchema = {
    type: "object",
    additionalProperties: false,
    required: ["answer", "sections", "table", "citations", "insufficientEvidence"],
    properties: {
      answer: { type: "string" },
      sections: { type: "array", minItems: 2, maxItems: 8, items: { type: "object", additionalProperties: false, required: ["heading", "content"], properties: { heading: { type: "string" }, content: { type: "string" } } } },
      table: { anyOf: [
        { type: "object", additionalProperties: false, required: ["title", "headers", "rows", "note"], properties: { title: { type: "string" }, headers: { type: "array", minItems: 2, maxItems: 6, items: { type: "string" } }, rows: { type: "array", minItems: 1, maxItems: 20, items: { type: "array", minItems: 2, maxItems: 6, items: { type: "string" } } }, note: { anyOf: [{ type: "string" }, { type: "null" }] } } },
        { type: "null" },
      ] },
      citations: { type: "array", maxItems: 6, items: { type: "object", additionalProperties: false, required: ["id", "claim"], properties: { id: { type: "string", enum: allowed }, claim: { type: "string" } } } },
      insufficientEvidence: { type: "boolean" },
    },
  };
  try {
    const requestBody = JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts: [{ text: question }] }],
      tools: [{ url_context: {} }],
      generationConfig: { responseMimeType: "application/json", responseJsonSchema: responseSchema, maxOutputTokens: 8_192, thinkingConfig: { thinkingLevel: "medium" } },
    });
    let upstream: Response | undefined;
    for (let attempt = 0; attempt < 3; attempt++) {
      upstream = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`, {
        method: "POST",
        headers: { "content-type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
        cache: "no-store",
        signal: AbortSignal.timeout(45_000),
        body: requestBody,
      });
      if (upstream.ok) break;
      const details = (await upstream.text()).slice(0, 500);
      const retryable = [429, 500, 502, 503, 504].includes(upstream.status);
      if (!retryable || attempt === 2) throw Object.assign(new Error(`Gemini request failed: ${details}`), { statusCode: upstream.status });
      await new Promise(resolve => setTimeout(resolve, 700 * (attempt + 1)));
    }
    if (!upstream?.ok) throw new Error("Gemini request did not complete");
    const providerPayload = await upstream.json() as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> }; urlContextMetadata?: { urlMetadata?: Array<{ retrievedUrl?: string; urlRetrievalStatus?: string }> } }> };
    const candidate = providerPayload.candidates?.[0];
    const raw = candidate?.content?.parts?.map(part => part.text ?? "").join("").trim();
    if (!raw) throw new Error("Gemini returned no structured answer");
    const output = aiOutputSchema.parse(JSON.parse(raw));
    const urlsRead = (candidate?.urlContextMetadata?.urlMetadata ?? []).filter(item => item.urlRetrievalStatus?.includes("SUCCESS")).map(item => item.retrievedUrl).filter((url): url is string => Boolean(url));
    const citationIds = output.citations.map(c => c.id); const resolved = resolveCitations(citationIds, allowed);
    if (!output.insufficientEvidence && !citationIdsAreValid(citationIds, allowed)) return json({ error: "AI không tạo được trích dẫn hợp lệ. Vui lòng thử câu hỏi cụ thể hơn." }, 502);
    if (output.insufficientEvidence && citationIds.some(id => !allowed.includes(id))) return json({ error: "AI trả về nguồn ngoài phạm vi cho phép." }, 502);
    const table = output.table ? { ...output.table, rows: output.table.rows.map(row => output.table!.headers.map((_, index) => row[index] ?? "—")) } : undefined;
    return json({ answer: output.answer, sections: output.sections, table, citations: output.citations.filter(c => resolved.some(r => r.id === c.id)), sources: resolved, insufficientEvidence: output.insufficientEvidence, modelUsed: GEMINI_MODEL, deepResearch: { requestedUrls: deepResearchSources.length, openedUrls: urlsRead.length } });
  } catch (error) {
    if (error instanceof DOMException && error.name === "TimeoutError") return json({ error: "Dịch vụ AI phản hồi quá lâu. Anh vui lòng thử lại." }, 504);
    console.error("AI provider failure", { name: error instanceof Error ? error.name : "unknown", message: error instanceof Error ? error.message.slice(0, 600) : "unknown", statusCode: typeof error === "object" && error && "statusCode" in error ? (error as { statusCode?: unknown }).statusCode : undefined });
    return json({ error: "Dịch vụ AI tạm thời chưa phản hồi." }, 502);
  }
}
