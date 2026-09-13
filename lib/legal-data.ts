import type { LegalArticle, LegalDocument, LegalDomain } from "./types";

export const domains: LegalDomain[] = [
  { slug: "dat-dai-bat-dong-san", title: "Đất đai & bất động sản", shortTitle: "Đất đai", description: "Quy hoạch, quyền sử dụng đất, thu hồi, bồi thường và giao dịch bất động sản.", icon: "Landmark", accent: "#a7f3d0" },
  { slug: "giao-thong-duong-bo", title: "Giao thông đường bộ", shortTitle: "Đường bộ", description: "Kết cấu hạ tầng, hoạt động vận tải, trật tự và an toàn giao thông đường bộ.", icon: "Route", accent: "#bae6fd" },
  { slug: "duong-sat", title: "Đường sắt", shortTitle: "Đường sắt", description: "Hạ tầng, kinh doanh vận tải và an toàn trong hoạt động đường sắt.", icon: "TrainFront", accent: "#ddd6fe" },
  { slug: "xuat-nhap-khau", title: "Xuất nhập khẩu & hải quan", shortTitle: "Xuất nhập khẩu", description: "Thủ tục hải quan, quản lý ngoại thương, hàng hóa cấm và có điều kiện.", icon: "Container", accent: "#fed7aa" },
  { slug: "thue", title: "Thuế & quản lý thuế", shortTitle: "Thuế", description: "Thuế thu nhập, giá trị gia tăng, tiêu thụ đặc biệt và thủ tục quản lý thuế hiện hành.", icon: "ReceiptText", accent: "#fde68a" },
];

export const documents: LegalDocument[] = [
  {
    slug: "luat-thue-thu-nhap-doanh-nghiep-67-2025-qh15", number: "67/2025/QH15", title: "Luật Thuế thu nhập doanh nghiệp", domain: "thue",
    issuedDate: "2025-06-14", effectiveDate: "2025-10-01", issuer: "Quốc hội", status: "partially-effective", verifiedAt: "2026-08-30",
    statusNote: "Luật áp dụng từ kỳ tính thuế năm 2025 và đã được sửa đổi bởi các luật sau đó, gần nhất gồm Luật 09/2026/QH16; cần đọc bản gốc cùng văn bản sửa đổi và hướng dẫn.",
    amendedBy: [{ number: "09/2026/QH16", title: "Luật sửa đổi Luật Thuế thu nhập cá nhân, GTGT, TNDN và TTĐB", effectiveDate: "2026-04-24", officialUrl: "https://vanban.chinhphu.vn/?docid=218095&pageid=27160&typegroupid=3" }],
    summary: "Quy định người nộp thuế, thu nhập chịu thuế, chi phí được trừ, thuế suất và hệ thống ưu đãi thuế thu nhập doanh nghiệp.",
    highlights: ["Thuế suất phổ thông là 20%; mức 15% và 17% áp dụng theo ngưỡng doanh thu luật định", "Mở rộng quản lý thu nhập tại Việt Nam của doanh nghiệp nước ngoài, kể cả hoạt động số xuyên biên giới", "Làm rõ các khoản chi được trừ và thu nhập miễn thuế", "Mở rộng ưu đãi cho công nghệ số, bán dẫn, trí tuệ nhân tạo, trung tâm dữ liệu và một số hoạt động hỗ trợ doanh nghiệp nhỏ và vừa"],
    officialUrl: "https://vanban.chinhphu.vn/?classid=1&docid=214607&pageid=27160", statusUrl: "https://vbpl.vn/TW/Pages/ivbpq-toanvan.aspx?ItemID=179941",
    resources: [
      { title: "Bản ký Luật Thuế thu nhập doanh nghiệp", number: "67/2025/QH15", kind: "PDF", url: "https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/67qh.signed.pdf" },
      { title: "Nghị định hướng dẫn Luật Thuế TNDN", number: "320/2025/NĐ-CP", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=1&docid=216219&pageid=27160" },
      { title: "Bản ký Nghị định 320/2025/NĐ-CP", number: "320/2025/NĐ-CP", kind: "PDF", url: "https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/12/320-ndcp.signed.pdf" },
      { title: "Thông tư hướng dẫn Luật và Nghị định 320", number: "20/2026/TT-BTC", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?docid=217191&pageid=27160" },
      { title: "Bản PDF Thông tư 20/2026/TT-BTC", number: "20/2026/TT-BTC", kind: "PDF", url: "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/3/20-btc.pdf" },
      { title: "Luật sửa đổi bốn luật thuế", number: "09/2026/QH16", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?docid=218095&pageid=27160&typegroupid=3" },
      { title: "Nghị quyết về giảm thuế thu nhập cá nhân, thuế thu nhập doanh nghiệp", number: "43/2026/QH16", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=1&docid=219330&pageid=27160", issuedDate: "2026-08-24", effectiveDate: "2026-08-24", status: "effective", note: "Nghị quyết có hiệu lực từ ngày ban hành; cần mở toàn văn để xác định đúng đối tượng và mức giảm áp dụng." }
    ], citationLocator: "Luật 67/2025/QH15; Nghị định 320/2025/NĐ-CP; Thông tư 20/2026/TT-BTC; Luật 09/2026/QH16"
  },
  {
    slug: "luat-thue-gia-tri-gia-tang-48-2024-qh15", number: "48/2024/QH15", title: "Luật Thuế giá trị gia tăng", domain: "thue",
    issuedDate: "2024-11-26", effectiveDate: "2025-07-01", issuer: "Quốc hội", status: "partially-effective", verifiedAt: "2026-08-30",
    statusNote: "Luật đang hết hiệu lực một phần do đã được sửa đổi, trong đó có Luật 149/2025/QH15 và Luật 09/2026/QH16. Phải đối chiếu các sửa đổi khi áp dụng.",
    amendedBy: [
      { number: "149/2025/QH15", title: "Luật sửa đổi, bổ sung một số điều của Luật Thuế giá trị gia tăng", effectiveDate: "2026-01-01", officialUrl: "https://vanban.chinhphu.vn/?docid=216588&pageid=27160&typegroupid=3" },
      { number: "09/2026/QH16", title: "Luật sửa đổi Luật Thuế thu nhập cá nhân, GTGT, TNDN và TTĐB", effectiveDate: "2026-04-24", officialUrl: "https://vanban.chinhphu.vn/?docid=218095&pageid=27160&typegroupid=3" }
    ],
    summary: "Quy định đối tượng chịu và không chịu thuế, người nộp thuế, giá tính thuế, thuế suất, khấu trừ và hoàn thuế giá trị gia tăng.",
    highlights: ["Bao quát nghĩa vụ của nhà cung cấp nước ngoài và nền tảng số trong giao dịch tại Việt Nam", "Quy định vai trò khấu trừ, khai và nộp thay của sàn thương mại điện tử, nền tảng có chức năng thanh toán", "Hệ thống hóa nhóm không chịu thuế và các mức thuế suất", "Làm rõ điều kiện khấu trừ thuế đầu vào và các trường hợp hoàn thuế", "Ngưỡng doanh thu của hộ, cá nhân kinh doanh đã tiếp tục được sửa đổi sau khi luật ban hành"],
    officialUrl: "https://vanban.chinhphu.vn/?docid=212476&orggroupid=1&pageid=27160", statusUrl: "https://vbpl.vn/tw/Pages/vbpq-vanbanlienquan.aspx?ItemID=174917",
    resources: [
      { title: "Bản chính Luật Thuế giá trị gia tăng", number: "48/2024/QH15", kind: "PDF", url: "https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/01/luat48.pdf" },
      { title: "Luật sửa đổi Luật Thuế GTGT", number: "149/2025/QH15", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?docid=216588&pageid=27160&typegroupid=3" },
      { title: "Bản ký Luật 149/2025/QH15", number: "149/2025/QH15", kind: "PDF", url: "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/01/luat149.signed.pdf" },
      { title: "Luật sửa đổi bốn luật thuế", number: "09/2026/QH16", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?docid=218095&pageid=27160&typegroupid=3" },
      { title: "Bản ký Luật 09/2026/QH16", number: "09/2026/QH16", kind: "PDF", url: "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/5/09-qh.signed.pdf" }
    ], citationLocator: "Luật 48/2024/QH15; Luật 149/2025/QH15; Luật 09/2026/QH16; hồ sơ VBPL"
  },
  {
    slug: "luat-thue-tieu-thu-dac-biet-66-2025-qh15", number: "66/2025/QH15", title: "Luật Thuế tiêu thụ đặc biệt", domain: "thue",
    issuedDate: "2025-06-14", effectiveDate: "2026-01-01", issuer: "Quốc hội", status: "partially-effective", verifiedAt: "2026-08-30",
    statusNote: "Có hiệu lực từ 01/01/2026 và đã được sửa đổi bởi Luật 09/2026/QH16. Một số mức thuế có lộ trình áp dụng từ năm 2027 trở đi.",
    amendedBy: [{ number: "09/2026/QH16", title: "Luật sửa đổi Luật Thuế thu nhập cá nhân, GTGT, TNDN và TTĐB", effectiveDate: "2026-04-24", officialUrl: "https://vanban.chinhphu.vn/?docid=218095&pageid=27160&typegroupid=3" }],
    summary: "Quy định các hàng hóa, dịch vụ chịu thuế tiêu thụ đặc biệt, căn cứ tính thuế, mức thuế và hoàn, khấu trừ thuế.",
    highlights: ["Điều chỉnh thuế với thuốc lá, rượu và bia theo lộ trình", "Đưa nước giải khát có hàm lượng đường trên ngưỡng luật định vào diện chịu thuế theo lộ trình từ 2027", "Tiếp tục điều tiết ô tô, xe có động cơ và các dịch vụ thuộc diện chịu thuế", "Thiết kế lộ trình thuế nhằm định hướng tiêu dùng, sức khỏe cộng đồng và môi trường"],
    officialUrl: "https://vanban.chinhphu.vn/?docid=214598&pageid=27160", statusUrl: "https://vbpl.vn/tw/Pages/vbpq-thuoctinh.aspx?ItemID=180017",
    resources: [
      { title: "Bản ký Luật Thuế tiêu thụ đặc biệt", number: "66/2025/QH15", kind: "PDF", url: "https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/66qhm.signed.pdf" },
      { title: "Luật sửa đổi bốn luật thuế", number: "09/2026/QH16", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?docid=218095&pageid=27160&typegroupid=3" },
      { title: "Bản ký Luật 09/2026/QH16", number: "09/2026/QH16", kind: "PDF", url: "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/5/09-qh.signed.pdf" }
    ], citationLocator: "Luật 66/2025/QH15; Luật 09/2026/QH16; hồ sơ thuộc tính VBPL"
  },
  {
    slug: "luat-sua-doi-bon-luat-thue-09-2026-qh16", number: "09/2026/QH16", title: "Luật sửa đổi bốn luật thuế", domain: "thue",
    issuedDate: "2026-04-24", effectiveDate: "2026-04-24", issuer: "Quốc hội", status: "effective", verifiedAt: "2026-08-30",
    statusNote: "Có hiệu lực ngay từ ngày ban hành. Văn bản sửa đổi trực tiếp Luật Thuế thu nhập cá nhân, Luật Thuế giá trị gia tăng, Luật Thuế thu nhập doanh nghiệp và Luật Thuế tiêu thụ đặc biệt; khi áp dụng phải đọc cùng văn bản gốc.",
    summary: "Văn bản cập nhật đồng thời bốn luật thuế để thống nhất chính sách đối với cá nhân, hộ kinh doanh và các sắc thuế có liên quan.",
    highlights: ["Điều chỉnh một số quy định của Luật Thuế thu nhập cá nhân 109/2025/QH15", "Sửa quy định về ngưỡng doanh thu và chính sách đối với hộ, cá nhân kinh doanh trong Luật Thuế giá trị gia tăng", "Cập nhật Luật Thuế thu nhập doanh nghiệp và Luật Thuế tiêu thụ đặc biệt để bảo đảm áp dụng đồng bộ", "Có hiệu lực từ 24/04/2026, vì vậy phải ưu tiên nội dung sửa đổi khi đọc bốn luật gốc"],
    officialUrl: "https://vanban.chinhphu.vn/?docid=218095&pageid=27160&typegroupid=3", statusUrl: "https://congbao.chinhphu.vn/van-ban/luat-so-09-2026-qh16-469536.htm",
    resources: [
      { title: "Bản ký chính thức Luật 09/2026/QH16", number: "09/2026/QH16", kind: "PDF", url: "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/5/09-qh.signed.pdf", note: "PDF từ Cổng TTĐT Chính phủ" },
      { title: "Hồ sơ Công báo điện tử", number: "09/2026/QH16", kind: "Toàn văn", url: "https://congbao.chinhphu.vn/van-ban/luat-so-09-2026-qh16-469536.htm" },
      { title: "Luật Thuế thu nhập cá nhân", number: "109/2025/QH15", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?docid=216495&pageid=27160" },
      { title: "Luật Thuế giá trị gia tăng", number: "48/2024/QH15", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?docid=212476&orggroupid=1&pageid=27160" },
      { title: "Luật Thuế thu nhập doanh nghiệp", number: "67/2025/QH15", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=1&docid=214607&pageid=27160" },
      { title: "Luật Thuế tiêu thụ đặc biệt", number: "66/2025/QH15", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?docid=214598&pageid=27160" }
    ], citationLocator: "Luật 09/2026/QH16 và hồ sơ Công báo số 286/2026"
  },
  {
    slug: "luat-thue-thu-nhap-ca-nhan-109-2025-qh15", number: "109/2025/QH15", title: "Luật Thuế thu nhập cá nhân", domain: "thue",
    issuedDate: "2025-12-10", effectiveDate: "2026-07-01", issuer: "Quốc hội", status: "partially-effective", verifiedAt: "2026-08-30",
    statusNote: "Luật có hiệu lực từ 01/07/2026; quy định về thu nhập từ kinh doanh, tiền lương và tiền công của cá nhân cư trú áp dụng từ kỳ tính thuế năm 2026. Luật đã được sửa đổi bởi Luật 09/2026/QH16.",
    amendedBy: [{ number: "09/2026/QH16", title: "Luật sửa đổi Luật Thuế thu nhập cá nhân, GTGT, TNDN và TTĐB", effectiveDate: "2026-04-24", officialUrl: "https://vanban.chinhphu.vn/?docid=218095&pageid=27160&typegroupid=3" }],
    summary: "Khung thuế thu nhập cá nhân mới đối với tiền lương, kinh doanh, đầu tư, chuyển nhượng và các khoản thu nhập khác của cá nhân.",
    highlights: ["Nâng ngưỡng doanh thu không phải nộp thuế của hộ, cá nhân kinh doanh và bổ sung phương pháp tính trên thu nhập", "Mức giảm trừ gia cảnh được luật hóa: 15,5 triệu đồng/tháng cho người nộp thuế và 6,2 triệu đồng/tháng cho mỗi người phụ thuộc", "Biểu thuế lũy tiến với tiền lương, tiền công giảm từ 7 bậc xuống 5 bậc", "Bổ sung ưu đãi cho nhân lực công nghệ cao, đổi mới sáng tạo và điều chỉnh một số ngưỡng thu nhập chịu thuế"],
    officialUrl: "https://vanban.chinhphu.vn/?docid=216495&pageid=27160", statusUrl: "https://vbpl.vn/tw/Pages/vbpq-thuoctinh.aspx?ItemID=187045",
    resources: [
      { title: "Bản chính Luật Thuế thu nhập cá nhân", number: "109/2025/QH15", kind: "PDF", url: "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/01/luat109-2025.pdf", note: "PDF từ Cổng TTĐT Chính phủ" },
      { title: "Luật sửa đổi bốn luật thuế", number: "09/2026/QH16", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?docid=218095&pageid=27160&typegroupid=3", note: "Sửa đổi trực tiếp Luật 109/2025/QH15" },
      { title: "Bản ký Luật sửa đổi", number: "09/2026/QH16", kind: "PDF", url: "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/5/09-qh.signed.pdf" },
      { title: "Nghị quyết về giảm thuế thu nhập cá nhân, thuế thu nhập doanh nghiệp", number: "43/2026/QH16", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=1&docid=219330&pageid=27160", issuedDate: "2026-08-24", effectiveDate: "2026-08-24", status: "effective", note: "Nghị quyết có hiệu lực từ ngày ban hành; cần mở toàn văn để xác định đúng đối tượng và mức giảm áp dụng." }
    ], citationLocator: "Luật 109/2025/QH15; Luật 09/2026/QH16; hồ sơ thuộc tính VBPL"
  },
  {
    slug: "luat-quan-ly-thue-108-2025-qh15", number: "108/2025/QH15", title: "Luật Quản lý thuế", domain: "thue",
    issuedDate: "2025-12-10", effectiveDate: "2026-07-01", issuer: "Quốc hội", status: "effective", verifiedAt: "2026-08-30",
    statusNote: "Có hiệu lực chung từ 01/07/2026. Riêng quy định về kê khai, tính thuế và hóa đơn điện tử đối với hộ, cá nhân kinh doanh được áp dụng từ 01/01/2026.",
    summary: "Quy định việc đăng ký, khai, nộp, hoàn, miễn giảm, cưỡng chế, kiểm tra và quản trị dữ liệu trong toàn bộ vòng đời nghĩa vụ thuế.",
    highlights: ["Chuyển trọng tâm sang quản lý dựa trên dữ liệu, rủi ro và mức độ tuân thủ", "Bao quát tổ chức, cá nhân nước ngoài kinh doanh trên nền tảng số và thương mại điện tử", "Phân nhóm người nộp thuế để áp dụng hỗ trợ và biện pháp quản lý phù hợp", "Mở rộng quyền của người nộp thuế, gồm nguyên tắc không phải cung cấp lại dữ liệu cơ quan thuế đã có", "Tăng vai trò của giao dịch điện tử, hóa đơn điện tử và mã định danh khoản phải nộp"],
    officialUrl: "https://vanban.chinhphu.vn/?docid=216541&orggroupid=1&pageid=27160",
    resources: [
      { title: "Bản ký chính thức Luật Quản lý thuế", number: "108/2025/QH15", kind: "PDF", url: "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/01/108-qh15.signed.pdf", note: "PDF từ Cổng TTĐT Chính phủ" },
      { title: "Giới thiệu các điểm mới của Luật", number: "108/2025/QH15", kind: "Văn bản liên quan", url: "https://xaydungchinhsach.chinhphu.vn/nhung-diem-moi-noi-dung-trong-tam-cua-luat-quan-ly-thue-so-108-2025-qh15-119260713105610538.htm" }
    ], citationLocator: "Luật 108/2025/QH15, Điều 53 và hồ sơ công bố chính thức"
  },
  {
    slug: "luat-dat-dai-31-2024-qh15", number: "31/2024/QH15", title: "Luật Đất đai", domain: "dat-dai-bat-dong-san",
    issuedDate: "2024-01-18", effectiveDate: "2024-08-01", issuer: "Quốc hội", status: "effective", verifiedAt: "2026-08-29",
    statusNote: "Ngày hiệu lực được chuyển sớm sang 01/08/2024 theo Luật 43/2024/QH15; cần đọc cùng các luật sửa đổi tiếp theo khi áp dụng từng điều khoản.",
    amendedBy: [{ number: "43/2024/QH15", title: "Luật sửa đổi Luật Đất đai, Nhà ở, Kinh doanh bất động sản và Các tổ chức tín dụng", effectiveDate: "2024-08-01", officialUrl: "https://vanban.chinhphu.vn/?classid=1&docid=211201&pageid=27160" }],
    summary: "Khung pháp lý trung tâm về chế độ sở hữu, quản lý và sử dụng đất; quyền và nghĩa vụ của người sử dụng đất.",
    highlights: ["Quy hoạch, kế hoạch sử dụng đất", "Thu hồi, bồi thường và tái định cư", "Giá đất và tài chính đất đai"],
    officialUrl: "https://vanban.chinhphu.vn/?docid=211189&pageid=27160", statusUrl: "https://vbpl.vn/TW/Pages/vbpq-toanvan.aspx?ItemID=177815",
    resources: [
      { title: "Nghị định quy định chi tiết Luật Đất đai", number: "102/2024/NĐ-CP", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=1&docid=210795&pageid=27160", issuedDate: "2024-07-30", effectiveDate: "2024-08-01", status: "effective" },
      { title: "Nghị định quy định về giá đất", number: "71/2024/NĐ-CP", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?docid=210523&pageid=27160", issuedDate: "2024-06-27", status: "effective" },
      { title: "Nghị định về bồi thường, hỗ trợ, tái định cư khi Nhà nước thu hồi đất", number: "88/2024/NĐ-CP", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=0&docid=210658&pageid=27160", issuedDate: "2024-07-15", effectiveDate: "2024-08-01", status: "effective" },
      { title: "Nghị định về tiền sử dụng đất, tiền thuê đất", number: "103/2024/NĐ-CP", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=1&docid=210797&orggroupid=2&pageid=27160", issuedDate: "2024-07-30", effectiveDate: "2024-08-01", status: "effective" },
      { title: "Thông tư về hồ sơ địa chính, Giấy chứng nhận quyền sử dụng đất", number: "10/2024/TT-BTNMT", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=1&docid=210905&orggroupid=4&pageid=27160", issuedDate: "2024-07-31", effectiveDate: "2024-08-01", status: "effective" },
      { title: "Nghị quyết tháo gỡ khó khăn, vướng mắc trong tổ chức thi hành Luật Đất đai", number: "254/2025/QH15", kind: "Văn bản liên quan", url: "https://vbpl.vn/TW/Pages/ivbpq-toanvan.aspx?ItemID=186273", issuedDate: "2025-12-11", effectiveDate: "2026-01-01", status: "effective", note: "Một nội dung có hiệu lực ngay từ 11/12/2025; cần đọc điều khoản hiệu lực trong toàn văn." },
      { title: "Bản ký Nghị quyết 254/2025/QH15", number: "254/2025/QH15", kind: "PDF", url: "https://vbpl.vn/FileData/TW/Lists/vbpq/Attachments/186273/VanBanGoc_s_254_2025_qh15_151225082614_1512085955.pdf", status: "effective" },
      { title: "Nghị định hướng dẫn Nghị quyết 254/2025/QH15", number: "49/2026/NĐ-CP", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=1&docid=216860&pageid=27160&typegroupid=4", status: "effective" },
      { title: "Nghị định hướng dẫn Nghị quyết 254 về tiền sử dụng đất, tiền thuê đất", number: "50/2026/NĐ-CP", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=0&docid=216861&pageid=27160", status: "effective" },
      { title: "Quyết định ban hành kế hoạch triển khai thi hành Luật Đất đai", number: "222/QĐ-TTg", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?docid=209853&pageid=27160", status: "reference", note: "Tài liệu hướng dẫn triển khai, không thay thế quy định của luật và nghị định." }
    ], citationLocator: "Luật 31/2024/QH15; Luật 43/2024/QH15; Nghị quyết 254/2025/QH15; các nghị định, thông tư hướng dẫn"
  },
  {
    slug: "luat-duong-bo-35-2024-qh15", number: "35/2024/QH15", title: "Luật Đường bộ", domain: "giao-thong-duong-bo",
    issuedDate: "2024-06-27", effectiveDate: "2025-01-01", issuer: "Quốc hội", status: "effective", verifiedAt: "2026-08-29", statusNote: "Một số quy định tại Điều 85 có hiệu lực sớm từ 01/10/2024; ngày hiển thị là hiệu lực chung của luật.",
    summary: "Quy định về hoạt động đường bộ, kết cấu hạ tầng, vận tải và quản lý nhà nước về đường bộ.",
    highlights: ["Kết cấu hạ tầng đường bộ", "Hoạt động vận tải đường bộ", "Quản lý và bảo trì đường bộ"],
    officialUrl: "https://vanban.chinhphu.vn/?classid=1&docid=211193&pageid=27160", statusUrl: "https://vbpl.vn/TW/Pages/vbpq-toanvan.aspx?ItemID=172475",
    resources: [
      { title: "Nghị định quy định chi tiết Luật Đường bộ và Điều 77 Luật Trật tự, an toàn giao thông đường bộ", number: "165/2024/NĐ-CP", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?docid=212168&pageid=27160", issuedDate: "2024-12-26", effectiveDate: "2025-01-01", status: "amended", note: "Đã được sửa đổi; nên ưu tiên đọc Văn bản hợp nhất 65/2026/VBHN-NĐ-BXD." },
      { title: "Nghị định quy định về hoạt động vận tải đường bộ", number: "158/2024/NĐ-CP", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=1&docid=212082&pageid=27160&typegroupid=4", issuedDate: "2024-12-18", effectiveDate: "2025-01-01", status: "amended" },
      { title: "Nghị định sửa đổi Nghị định 165/2024/NĐ-CP", number: "241/2026/NĐ-CP", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?docid=218631&pageid=27160&typegroupid=4", issuedDate: "2026-06-26", effectiveDate: "2026-07-01", status: "effective" },
      { title: "Nghị định sửa đổi Nghị định 158/2024/NĐ-CP", number: "218/2026/NĐ-CP", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=1&docid=218537&pageid=27160", issuedDate: "2026-06-19", effectiveDate: "2026-08-10", status: "effective" },
      { title: "Văn bản hợp nhất quy định chi tiết Luật Đường bộ và Điều 77 Luật Trật tự, an toàn giao thông đường bộ", number: "65/2026/VBHN-NĐ-BXD", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?docid=219312&pageid=27160", issuedDate: "2026-08-27", status: "effective", note: "Bản hợp nhất mới nhất trong hồ sơ đã kiểm chứng, tích hợp Nghị định 165 và nội dung sửa đổi." },
      { title: "Nghị quyết về chủ trương đầu tư Dự án đường Vành đai 5 — Vùng Thủ đô Hà Nội", number: "38/2026/QH16", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=0&docid=219327&pageid=27160", issuedDate: "2026-08-24", status: "reference", note: "Văn bản dự án cụ thể, chỉ áp dụng khi nghiên cứu dự án Vành đai 5." }
    ], citationLocator: "Điều 85 Luật 35/2024/QH15; Nghị định 158, 165/2024; Nghị định 218, 241/2026; VBHN 65/2026"
  },
  {
    slug: "luat-trat-tu-an-toan-giao-thong-36-2024-qh15", number: "36/2024/QH15", title: "Luật Trật tự, an toàn giao thông đường bộ", domain: "giao-thong-duong-bo",
    issuedDate: "2024-06-27", effectiveDate: "2025-01-01", issuer: "Quốc hội", status: "effective", verifiedAt: "2026-08-29", statusNote: "Còn hiệu lực theo hồ sơ thuộc tính của CSDL quốc gia về VBPL.",
    summary: "Điều chỉnh quy tắc giao thông, người và phương tiện tham gia giao thông, xử lý tai nạn và quản lý trật tự an toàn.",
    highlights: ["Quy tắc giao thông", "Giấy phép lái xe", "Tuần tra, kiểm soát và giải quyết tai nạn"],
    officialUrl: "https://vanban.chinhphu.vn/?docid=211194&pageid=27160", statusUrl: "https://vbpl.vn/TW/Pages/vbpq-thuoctinh.aspx?ItemID=170620",
    resources: [
      { title: "Nghị định xử phạt vi phạm hành chính, trừ điểm và phục hồi điểm giấy phép lái xe", number: "168/2024/NĐ-CP", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=1&docid=212167&pageid=27160", issuedDate: "2024-12-26", effectiveDate: "2025-01-01", status: "amended" },
      { title: "Nghị định sửa đổi Nghị định 168/2024/NĐ-CP", number: "238/2026/NĐ-CP", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=1&docid=218613&pageid=27160&typegroupid=4", issuedDate: "2026-06-26", effectiveDate: "2026-08-15", status: "effective" },
      { title: "Thông tư về đào tạo, sát hạch và cấp giấy phép lái xe", number: "35/2024/TT-BGTVT", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=1&docid=211984&orggroupid=4&pageid=27160", issuedDate: "2024-11-15", effectiveDate: "2025-01-01", status: "effective" },
      { title: "Thông tư quy định tiêu chuẩn sức khỏe người lái xe", number: "36/2024/TT-BYT", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=0&docid=211769&pageid=27160", issuedDate: "2024-11-16", effectiveDate: "2025-01-01", status: "effective" },
      { title: "Nghị định hướng dẫn Điều 77 Luật Trật tự, an toàn giao thông đường bộ", number: "165/2024/NĐ-CP", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?docid=212168&pageid=27160", issuedDate: "2024-12-26", effectiveDate: "2025-01-01", status: "amended" },
      { title: "Văn bản hợp nhất hướng dẫn Điều 77 Luật Trật tự, an toàn giao thông đường bộ", number: "65/2026/VBHN-NĐ-BXD", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?docid=219312&pageid=27160", issuedDate: "2026-08-27", status: "effective" }
    ], citationLocator: "Luật 36/2024/QH15; Nghị định 168/2024 và 238/2026; Thông tư 35, 36/2024; VBHN 65/2026"
  },
  {
    slug: "luat-duong-sat-95-2025-qh15", number: "95/2025/QH15", title: "Luật Đường sắt", domain: "duong-sat",
    issuedDate: "2025-06-27", effectiveDate: "2026-01-01", issuer: "Quốc hội", status: "partially-effective", verifiedAt: "2026-08-29", statusNote: "Luật 95/2025/QH15 thay thế Luật 06/2017/QH14 từ 01/01/2026; CSDL VBPL hiện ghi nhận hết hiệu lực một phần, nên cần kiểm tra lịch sử khi áp dụng từng nội dung.",
    summary: "Khung hiện hành về quy hoạch, đầu tư, quản lý, khai thác và bảo đảm an toàn giao thông vận tải đường sắt.",
    highlights: ["Đầu tư xây dựng đường sắt", "Kinh doanh và khai thác", "An toàn và phát triển công nghiệp đường sắt"],
    officialUrl: "https://vbpl.vn/TW/Pages/vbpq-toanvan.aspx?ItemID=179190", statusUrl: "https://vbpl.vn/TW/Pages/vbpq-lichsu.aspx?ItemID=179190",
    resources: [
      { title: "Nghị định quy định chi tiết một số điều của Luật Đường sắt", number: "16/2026/NĐ-CP", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=0&docid=216687&pageid=27160", issuedDate: "2026-01-14", effectiveDate: "2026-01-14", status: "effective" },
      { title: "Nghị quyết về chủ trương đầu tư Dự án đường sắt tốc độ cao Bắc — Nam", number: "172/2024/QH15", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=1&docid=212035&orggroupid=1&pageid=27160", issuedDate: "2024-11-30", status: "reference", note: "Áp dụng cho dự án cụ thể; không phải nghị định hướng dẫn chung của Luật Đường sắt." },
      { title: "Nghị quyết ban hành kế hoạch triển khai Nghị quyết 172/2024/QH15", number: "106/NQ-CP", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=509&docid=213455&pageid=27160", issuedDate: "2025-04-23", status: "reference" },
      { title: "Nghị quyết điều chỉnh chủ trương đầu tư Dự án đường sắt Lào Cai — Hà Nội — Hải Phòng", number: "40/2026/QH16", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=1&docid=219329&orggroupid=1&pageid=27160", issuedDate: "2026-08-24", status: "reference", note: "Áp dụng cho dự án cụ thể." },
      { title: "Công văn triển khai Nghị quyết 172/2024/QH15", number: "3359/VPCP-CN", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=0&docid=217855&pageid=27160", issuedDate: "2026-04-17", status: "reference", note: "Văn bản chỉ đạo triển khai dự án đường sắt tốc độ cao Bắc — Nam." }
    ], citationLocator: "Điều 58 Luật 95/2025/QH15; Nghị định 16/2026/NĐ-CP; hồ sơ hiệu lực VBPL"
  },
  {
    slug: "luat-hai-quan-54-2014-qh13", number: "54/2014/QH13", title: "Luật Hải quan", domain: "xuat-nhap-khau",
    issuedDate: "2014-06-23", effectiveDate: "2015-01-01", issuer: "Quốc hội", status: "partially-effective", verifiedAt: "2026-08-29", statusNote: "Luật hiện hết hiệu lực một phần. Luật 11/2026/QH16 đã ban hành ngày 23/08/2026 và sẽ sửa đổi Luật Hải quan từ 01/03/2027.",
    amendedBy: [{ number: "11/2026/QH16", title: "Luật sửa đổi, bổ sung một số điều của Luật Hải quan", effectiveDate: "2027-03-01", officialUrl: "https://vanban.chinhphu.vn/?classid=1&docid=219299&pageid=27160" }],
    summary: "Quy định quản lý nhà nước về hải quan, thủ tục, kiểm tra, giám sát và kiểm soát hải quan.",
    highlights: ["Khai và làm thủ tục hải quan", "Kiểm tra, giám sát hàng hóa", "Quyền và nghĩa vụ của người khai hải quan"],
    officialUrl: "https://vanban.chinhphu.vn/?docid=175358&pageid=27160", statusUrl: "https://vbpl.vn/TW/Pages/vbpq-toanvan.aspx?ItemID=36878",
    resources: [
      { title: "Nghị định quy định chi tiết và biện pháp thi hành Luật Hải quan", number: "08/2015/NĐ-CP", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?docid=178689&pageid=27160", issuedDate: "2015-01-21", effectiveDate: "2015-03-15", status: "amended" },
      { title: "Nghị định sửa đổi Nghị định 08/2015/NĐ-CP", number: "59/2018/NĐ-CP", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/default.aspx?docid=193550&pageid=27160", issuedDate: "2018-04-20", effectiveDate: "2018-06-05", status: "effective" },
      { title: "Nghị định sửa đổi Nghị định 08/2015/NĐ-CP", number: "167/2025/NĐ-CP", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=1&docid=214375&pageid=27160&typegroupid=4", issuedDate: "2025-06-30", effectiveDate: "2025-08-15", status: "effective" },
      { title: "Thông tư về thủ tục hải quan, kiểm tra, thuế xuất khẩu và thuế nhập khẩu", number: "38/2015/TT-BTC", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?docid=179540&pageid=27160", status: "amended" },
      { title: "Thông tư sửa đổi Thông tư 38/2015/TT-BTC", number: "39/2018/TT-BTC", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/default.aspx?docid=193970&pageid=27160", issuedDate: "2018-04-20", effectiveDate: "2018-06-05", status: "effective" },
      { title: "Thông tư về kiểm tra, giám sát hải quan tại khu vực cửa khẩu thông minh", number: "128/2026/TT-BTC", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=1&docid=219363&orggroupid=4&pageid=27160", issuedDate: "2026-08-27", effectiveDate: "2026-10-15", status: "future", note: "Đã ban hành nhưng chưa có hiệu lực tại ngày kiểm chứng 06/09/2026." },
      { title: "Thông tư về chỉ tiêu thông tin, mẫu chứng từ khai báo phương tiện xuất nhập cảnh, quá cảnh", number: "127/2026/TT-BTC", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?docid=219370&pageid=27160", issuedDate: "2026-08-27", effectiveDate: "2026-10-15", status: "future", note: "Đã ban hành nhưng chưa có hiệu lực tại ngày kiểm chứng 06/09/2026." },
      { title: "Dự thảo sửa đổi Nghị định 08/2015/NĐ-CP", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/du-thao-vbqppl/du-thao-nghi-dinh-sua-doi-bo-sung-mot-so-dieu-cua-nghi-dinh-so-08-2015-nd-cp-ngay-21-thang-01-na-6901", status: "expired-draft", note: "Đã hết hạn lấy ý kiến, không có hiệu lực pháp luật; chỉ lưu để theo dõi lịch sử xây dựng chính sách. Nội dung chính thức cần đọc tại Nghị định 167/2025/NĐ-CP." }
    ], citationLocator: "Luật 54/2014/QH13; Luật 11/2026/QH16; Nghị định 08/2015, 59/2018, 167/2025; Thông tư 38/2015, 39/2018"
  },
  {
    slug: "luat-quan-ly-ngoai-thuong-05-2017-qh14", number: "05/2017/QH14", title: "Luật Quản lý ngoại thương", domain: "xuat-nhap-khau",
    issuedDate: "2017-06-12", effectiveDate: "2018-01-01", issuer: "Quốc hội", status: "effective", verifiedAt: "2026-08-29", statusNote: "Còn hiệu lực theo hồ sơ thuộc tính của CSDL quốc gia về VBPL.",
    summary: "Điều chỉnh các biện pháp quản lý ngoại thương và giải quyết tranh chấp về áp dụng biện pháp quản lý ngoại thương.",
    highlights: ["Hàng hóa cấm, tạm ngừng và có điều kiện", "Giấy phép và hạn ngạch", "Phòng vệ thương mại"],
    officialUrl: "https://vanban.chinhphu.vn/?docid=190308&pageid=27160", statusUrl: "https://vbpl.vn/TW/Pages/vbpq-thuoctinh.aspx?ItemID=123028",
    resources: [
      { title: "Nghị định quy định chi tiết một số điều của Luật Quản lý ngoại thương", number: "69/2018/NĐ-CP", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?docid=193756&pageid=27160", status: "effective" },
      { title: "Thông tư quy định chi tiết Luật Quản lý ngoại thương và Nghị định 69/2018/NĐ-CP", number: "12/2018/TT-BCT", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?docid=194162&pageid=27160", issuedDate: "2018-06-15", effectiveDate: "2018-06-15", status: "amended" },
      { title: "Văn bản hợp nhất quy định chi tiết Luật Quản lý ngoại thương và Nghị định 69/2018/NĐ-CP", number: "47/VBHN-BCT", kind: "Văn bản liên quan", url: "https://vanban.chinhphu.vn/?classid=2629&docid=218399&pageid=27160", issuedDate: "2026-06-04", status: "effective", note: "Bản hợp nhất mới nhất trong hồ sơ đã kiểm chứng; thuận tiện để đọc các sửa đổi của Thông tư 12/2018/TT-BCT." }
    ], citationLocator: "Luật 05/2017/QH14; Nghị định 69/2018/NĐ-CP; Thông tư 12/2018/TT-BCT; VBHN 47/VBHN-BCT"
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
