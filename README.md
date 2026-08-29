# Luật Việt Nam AI

Website tra cứu pháp luật Việt Nam theo lĩnh vực, gồm hồ sơ văn bản từ nguồn chính thức, bài đọc theo tình huống và trợ lý AI có trích dẫn được máy chủ kiểm tra.

## Chạy và kiểm tra

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
```

Sao chép `.env.example` thành `.env.local`. `GEMINI_API_KEY` chỉ tồn tại ở máy chủ; tuyệt đối không chuyển thành biến `NEXT_PUBLIC_*`.

## Quy trình kiểm chứng nguồn

1. Mở hồ sơ gốc tại Cổng TTĐT Chính phủ.
2. Đối chiếu thuộc tính/lịch sử hiệu lực tại CSDL quốc gia về VBPL.
3. Kiểm tra văn bản sửa đổi, thay thế và thời điểm chuyển tiếp.
4. Cập nhật `status`, `statusNote`, `amendedBy`, `citationLocator` và `verifiedAt` trong `lib/legal-data.ts`.
5. Chạy test corpus, sau đó có người đọc lại trước khi phát hành.

Dữ liệu mẫu được kiểm chứng ngày 29/08/2026. Luật 11/2026/QH16 đã được ghi nhận nhưng chỉ có hiệu lực từ 01/03/2027. Nội dung là thông tin tham khảo, không thay thế tư vấn pháp lý.

## Hợp đồng an toàn AI

- Chỉ truy xuất tối đa bốn văn bản liên quan.
- Mô hình trả về object có citation ID; máy chủ loại citation không thuộc context.
- Không đủ bằng chứng thì phải nói rõ giới hạn.
- Production chỉ mở API khi có dịch vụ rate-limit dùng chung.
- Không trả raw provider error, prompt, khóa hoặc stack trace.

## Cloudflare rate limit và R2

Worker trong `cloudflare/` dùng KV làm bộ đếm chia sẻ. Tạo KV namespace, thay ID trong `wrangler.jsonc`, đặt secret `API_TOKEN`, deploy rồi cấu hình `RATE_LIMIT_API_URL` và `RATE_LIMIT_API_TOKEN` ở Vercel. R2 chỉ chứa tài sản tĩnh do chủ website sở hữu; nguồn pháp luật chính thức vẫn là canonical.

## Vercel

Cấu hình server secrets: `GEMINI_API_KEY`, `RATE_LIMIT_API_URL`, `RATE_LIMIT_API_TOKEN`. Cấu hình public URLs: `NEXT_PUBLIC_SITE_URL`, tùy chọn `NEXT_PUBLIC_R2_ASSET_URL`. Deploy preview, smoke test toàn bộ route và API, sau đó mới đưa production.
