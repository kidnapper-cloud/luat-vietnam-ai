import { describe, expect, it } from "vitest";
import { classifyTaxUpdate, extractDocumentNumber, isStrictLegalUpdate, parseTaxRss } from "./tax-updates";

describe("tax update monitor", () => {
  it("classifies drafts separately from effective document types", () => {
    expect(classifyTaxUpdate("Dự thảo Nghị định về thuế")).toBe("Dự thảo");
    expect(classifyTaxUpdate("Luật Thuế thu nhập cá nhân 109/2025/QH15")).toBe("Luật");
    expect(classifyTaxUpdate("Thông tư 20/2026/TT-BTC")).toBe("Thông tư");
  });

  it("accepts only official source hosts and removes duplicates", () => {
    const item = (source: string, title = "Luật Thuế mới") => `<item><title>${title}</title><link>https://news.google.com/a</link><pubDate>Sun, 30 Aug 2026 00:00:00 GMT</pubDate><source url="${source}">Nguồn</source></item>`;
    const rows = parseTaxRss(`<rss><channel>${item("https://vanban.chinhphu.vn")}${item("https://vanban.chinhphu.vn")}${item("https://example.com", "Tin không chính thức")}</channel></rss>`);
    expect(rows).toHaveLength(1);
    expect(rows[0].sourceUrl).toContain("chinhphu.vn");
  });

  it("extracts document numbers and rejects ordinary news", () => {
    expect(extractDocumentNumber("Nghị định số 254/2026/NĐ-CP")).toBe("254/2026/NĐ-CP");
    expect(isStrictLegalUpdate("TOÀN VĂN: Nghị định số 254/2026/NĐ-CP về quản lý thuế")).toBe(true);
    expect(isStrictLegalUpdate("Hướng dẫn cách gửi hồ sơ khai thuế điện tử")).toBe(true);
    expect(isStrictLegalUpdate("Sửa Luật Hải quan: Đề xuất quy định mới")).toBe(true);
    expect(isStrictLegalUpdate("Thị trường bất động sản hạ nhiệt")).toBe(false);
    expect(isStrictLegalUpdate("Điểm chuẩn Trường Đại học Ngoại thương 2026")).toBe(false);
    expect(isStrictLegalUpdate("Đẩy nhanh tiến độ dự án đường bộ cao tốc")).toBe(false);
    expect(isStrictLegalUpdate("Cục Thuế chỉ đạo các đơn vị triển khai nhiệm vụ")).toBe(false);
  });
});
