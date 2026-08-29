import type { LegalArticle, LegalDocument, LegalDomain } from "./types";

export const domains: LegalDomain[] = [
  { slug: "dat-dai-bat-dong-san", title: "Đất đai & bất động sản", shortTitle: "Đất đai", description: "Quy hoạch, quyền sử dụng đất, thu hồi, bồi thường và giao dịch bất động sản.", icon: "Landmark", accent: "#a7f3d0" },
  { slug: "giao-thong-duong-bo", title: "Giao thông đường bộ", shortTitle: "Đường bộ", description: "Kết cấu hạ tầng, hoạt động vận tải, trật tự và an toàn giao thông đường bộ.", icon: "Route", accent: "#bae6fd" },
  { slug: "duong-sat", title: "Đường sắt", shortTitle: "Đường sắt", description: "Hạ tầng, kinh doanh vận tải và an toàn trong hoạt động đường sắt.", icon: "TrainFront", accent: "#ddd6fe" },
  { slug: "xuat-nhap-khau", title: "Xuất nhập khẩu & hải quan", shortTitle: "Xuất nhập khẩu", description: "Thủ tục hải quan, quản lý ngoại thương, hàng hóa cấm và có điều kiện.", icon: "Container", accent: "#fed7aa" },
];

export const documents: LegalDocument[] = [
  {
    slug: "luat-dat-dai-31-2024-qh15", number: "31/2024/QH15", title: "Luật Đất đai", domain: "dat-dai-bat-dong-san",
    issuedDate: "2024-01-18", effectiveDate: "2024-08-01", issuer: "Quốc hội", status: "effective", verifiedAt: "2026-08-29",
    statusNote: "Ngày hiệu lực được chuyển sớm sang 01/08/2024 theo Luật 43/2024/QH15; cần đọc cùng các luật sửa đổi tiếp theo khi áp dụng từng điều khoản.",
    amendedBy: [{ number: "43/2024/QH15", title: "Luật sửa đổi Luật Đất đai, Nhà ở, Kinh doanh bất động sản và Các tổ chức tín dụng", effectiveDate: "2024-08-01", officialUrl: "https://vanban.chinhphu.vn/?classid=1&docid=211201&pageid=27160" }],
    summary: "Khung pháp lý trung tâm về chế độ sở hữu, quản lý và sử dụng đất; quyền và nghĩa vụ của người sử dụng đất.",
    highlights: ["Quy hoạch, kế hoạch sử dụng đất", "Thu hồi, bồi thường và tái định cư", "Giá đất và tài chính đất đai"],
    officialUrl: "https://vanban.chinhphu.vn/?docid=211189&pageid=27160", statusUrl: "https://vbpl.vn/TW/Pages/vbpq-toanvan.aspx?ItemID=177815", citationLocator: "Luật 31/2024/QH15 và Điều 5 Luật 43/2024/QH15"
  },
  {
    slug: "luat-duong-bo-35-2024-qh15", number: "35/2024/QH15", title: "Luật Đường bộ", domain: "giao-thong-duong-bo",
    issuedDate: "2024-06-27", effectiveDate: "2025-01-01", issuer: "Quốc hội", status: "effective", verifiedAt: "2026-08-29", statusNote: "Một số quy định tại Điều 85 có hiệu lực sớm từ 01/10/2024; ngày hiển thị là hiệu lực chung của luật.",
    summary: "Quy định về hoạt động đường bộ, kết cấu hạ tầng, vận tải và quản lý nhà nước về đường bộ.",
    highlights: ["Kết cấu hạ tầng đường bộ", "Hoạt động vận tải đường bộ", "Quản lý và bảo trì đường bộ"],
    officialUrl: "https://vanban.chinhphu.vn/?classid=1&docid=211193&pageid=27160", statusUrl: "https://vbpl.vn/TW/Pages/vbpq-toanvan.aspx?ItemID=172475", citationLocator: "Điều 85 Luật 35/2024/QH15"
  },
  {
    slug: "luat-trat-tu-an-toan-giao-thong-36-2024-qh15", number: "36/2024/QH15", title: "Luật Trật tự, an toàn giao thông đường bộ", domain: "giao-thong-duong-bo",
    issuedDate: "2024-06-27", effectiveDate: "2025-01-01", issuer: "Quốc hội", status: "effective", verifiedAt: "2026-08-29", statusNote: "Còn hiệu lực theo hồ sơ thuộc tính của CSDL quốc gia về VBPL.",
    summary: "Điều chỉnh quy tắc giao thông, người và phương tiện tham gia giao thông, xử lý tai nạn và quản lý trật tự an toàn.",
    highlights: ["Quy tắc giao thông", "Giấy phép lái xe", "Tuần tra, kiểm soát và giải quyết tai nạn"],
    officialUrl: "https://vanban.chinhphu.vn/?docid=211194&pageid=27160", statusUrl: "https://vbpl.vn/TW/Pages/vbpq-thuoctinh.aspx?ItemID=170620", citationLocator: "Luật 36/2024/QH15, hồ sơ thuộc tính VBPL"
  },
  {
    slug: "luat-duong-sat-95-2025-qh15", number: "95/2025/QH15", title: "Luật Đường sắt", domain: "duong-sat",
    issuedDate: "2025-06-27", effectiveDate: "2026-01-01", issuer: "Quốc hội", status: "partially-effective", verifiedAt: "2026-08-29", statusNote: "Luật 95/2025/QH15 thay thế Luật 06/2017/QH14 từ 01/01/2026; CSDL VBPL hiện ghi nhận hết hiệu lực một phần, nên cần kiểm tra lịch sử khi áp dụng từng nội dung.",
    summary: "Khung hiện hành về quy hoạch, đầu tư, quản lý, khai thác và bảo đảm an toàn giao thông vận tải đường sắt.",
    highlights: ["Đầu tư xây dựng đường sắt", "Kinh doanh và khai thác", "An toàn và phát triển công nghiệp đường sắt"],
    officialUrl: "https://vbpl.vn/TW/Pages/vbpq-toanvan.aspx?ItemID=179190", statusUrl: "https://vbpl.vn/TW/Pages/vbpq-lichsu.aspx?ItemID=179190", citationLocator: "Điều 58 Luật 95/2025/QH15 và lịch sử hiệu lực VBPL"
  },
  {
    slug: "luat-hai-quan-54-2014-qh13", number: "54/2014/QH13", title: "Luật Hải quan", domain: "xuat-nhap-khau",
    issuedDate: "2014-06-23", effectiveDate: "2015-01-01", issuer: "Quốc hội", status: "partially-effective", verifiedAt: "2026-08-29", statusNote: "Luật hiện hết hiệu lực một phần. Luật 11/2026/QH16 đã ban hành ngày 23/08/2026 và sẽ sửa đổi Luật Hải quan từ 01/03/2027.",
    amendedBy: [{ number: "11/2026/QH16", title: "Luật sửa đổi, bổ sung một số điều của Luật Hải quan", effectiveDate: "2027-03-01", officialUrl: "https://vanban.chinhphu.vn/?classid=1&docid=219299&pageid=27160" }],
    summary: "Quy định quản lý nhà nước về hải quan, thủ tục, kiểm tra, giám sát và kiểm soát hải quan.",
    highlights: ["Khai và làm thủ tục hải quan", "Kiểm tra, giám sát hàng hóa", "Quyền và nghĩa vụ của người khai hải quan"],
    officialUrl: "https://vanban.chinhphu.vn/?docid=175358&pageid=27160", statusUrl: "https://vbpl.vn/TW/Pages/vbpq-toanvan.aspx?ItemID=36878", citationLocator: "Luật 54/2014/QH13; hồ sơ hiệu lực VBPL; Luật 11/2026/QH16"
  },
  {
    slug: "luat-quan-ly-ngoai-thuong-05-2017-qh14", number: "05/2017/QH14", title: "Luật Quản lý ngoại thương", domain: "xuat-nhap-khau",
    issuedDate: "2017-06-12", effectiveDate: "2018-01-01", issuer: "Quốc hội", status: "effective", verifiedAt: "2026-08-29", statusNote: "Còn hiệu lực theo hồ sơ thuộc tính của CSDL quốc gia về VBPL.",
    summary: "Điều chỉnh các biện pháp quản lý ngoại thương và giải quyết tranh chấp về áp dụng biện pháp quản lý ngoại thương.",
    highlights: ["Hàng hóa cấm, tạm ngừng và có điều kiện", "Giấy phép và hạn ngạch", "Phòng vệ thương mại"],
    officialUrl: "https://vanban.chinhphu.vn/?docid=190308&pageid=27160", statusUrl: "https://vbpl.vn/TW/Pages/ivbpq-thuoctinh.aspx?ItemID=123028", citationLocator: "Luật 05/2017/QH14, hồ sơ thuộc tính VBPL"
  }
];

export const articles: LegalArticle[] = [
  {
    slug: "doc-luat-dat-dai-theo-tinh-huong", title: "Đọc Luật Đất đai theo tình huống thực tế", domain: "dat-dai-bat-dong-san",
    excerpt: "Lộ trình xác định đúng nhóm quy định trước khi ra quyết định về đất, nhà hoặc dự án.", readingMinutes: 7, updatedAt: "2026-08-29", documentSlugs: ["luat-dat-dai-31-2024-qh15"],
    sections: [
      { heading: "Bắt đầu từ tình trạng pháp lý của thửa đất", paragraphs: ["Xác định loại đất, nguồn gốc sử dụng, thời hạn và thông tin quy hoạch trước khi xem xét giao dịch. Hồ sơ địa chính và giấy chứng nhận là điểm khởi đầu, nhưng cần đối chiếu thêm tình trạng tranh chấp, kê biên và hạn chế quyền."] },
      { heading: "Tách ba lớp vấn đề", paragraphs: ["Một tình huống đất đai thường đồng thời có lớp hành chính, dân sự và tài chính. Tách riêng điều kiện thực hiện quyền, hiệu lực hợp đồng và nghĩa vụ thuế/phí giúp tránh kết luận vội vàng."] },
      { heading: "Luôn kiểm tra văn bản hướng dẫn", paragraphs: ["Luật là khung chính. Trước khi áp dụng, cần kiểm tra nghị định, thông tư và quyết định của địa phương còn hiệu lực tại thời điểm phát sinh sự việc."] }
    ]
  },
  {
    slug: "phan-biet-luat-duong-bo-va-luat-trat-tu", title: "Phân biệt Luật Đường bộ và Luật Trật tự, an toàn giao thông", domain: "giao-thong-duong-bo",
    excerpt: "Hai luật cùng hiệu lực từ 2025 nhưng điều chỉnh hai nhóm quan hệ pháp luật khác nhau.", readingMinutes: 6, updatedAt: "2026-08-29", documentSlugs: ["luat-duong-bo-35-2024-qh15", "luat-trat-tu-an-toan-giao-thong-36-2024-qh15"],
    sections: [
      { heading: "Một bên là hoạt động đường bộ", paragraphs: ["Luật Đường bộ tập trung vào hạ tầng, quản lý, khai thác, bảo trì và hoạt động vận tải đường bộ."] },
      { heading: "Một bên là trật tự và an toàn", paragraphs: ["Luật Trật tự, an toàn giao thông đường bộ tập trung vào quy tắc đi đường, người điều khiển, phương tiện, tuần tra kiểm soát và giải quyết tai nạn."] },
      { heading: "Cách tìm đúng quy định", paragraphs: ["Câu hỏi về tuyến đường, vận tải hoặc kết cấu hạ tầng thường bắt đầu ở Luật Đường bộ; câu hỏi về hành vi tham gia giao thông thường bắt đầu ở luật về trật tự, an toàn."] }
    ]
  },
  {
    slug: "lo-trinh-phap-ly-xuat-nhap-khau", title: "Lộ trình pháp lý cho một lô hàng xuất nhập khẩu", domain: "xuat-nhap-khau",
    excerpt: "Từ chính sách mặt hàng đến khai báo, kiểm tra chuyên ngành và thông quan.", readingMinutes: 8, updatedAt: "2026-08-29", documentSlugs: ["luat-hai-quan-54-2014-qh13", "luat-quan-ly-ngoai-thuong-05-2017-qh14"],
    sections: [
      { heading: "Xác định chính sách mặt hàng", paragraphs: ["Phân loại mã hàng, nước xuất xứ/đích đến và mục đích giao dịch để kiểm tra cấm, tạm ngừng, giấy phép, hạn ngạch hoặc kiểm tra chuyên ngành."] },
      { heading: "Chuẩn hóa bộ chứng từ", paragraphs: ["Đối chiếu hợp đồng, hóa đơn, vận đơn, chứng nhận xuất xứ và hồ sơ kỹ thuật với yêu cầu của từng thủ tục; khi có khác biệt, cần kiểm tra quy định chuyên ngành và yêu cầu của cơ quan hải quan."] },
      { heading: "Kiểm tra hiệu lực từng lớp văn bản", paragraphs: ["Luật Hải quan hiện được ghi nhận hết hiệu lực một phần; khi áp dụng phải đối chiếu lịch sử hiệu lực và các văn bản sửa đổi, bổ sung."] }
    ]
  }
];

export const statusLabel = { effective: "Còn hiệu lực", "partially-effective": "Hiệu lực một phần", repealed: "Hết hiệu lực", "needs-review": "Cần kiểm tra thêm" } as const;

export function domainBySlug(slug: string) { return domains.find((item) => item.slug === slug); }
export function documentBySlug(slug: string) { return documents.find((item) => item.slug === slug); }
export function articleBySlug(slug: string) { return articles.find((item) => item.slug === slug); }
