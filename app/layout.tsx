import type { Metadata } from "next";
import Link from "next/link";
import { Scale } from "lucide-react";
import "./globals.css";
import "./filters.css";
import "./document-detail.css";
import "./tax-updates.css";
import "./legal-updates.css";
import "./assistant.css";

export const metadata: Metadata = { title: { default: "Luật Việt Nam AI", template: "%s | Luật Việt Nam AI" }, description: "Thư viện pháp luật Việt Nam có phân loại, nguồn chính thức và trợ lý AI dẫn nguồn.", manifest: "/manifest.webmanifest", appleWebApp: { capable: true, title: "Luật Việt Nam AI", statusBarStyle: "black-translucent" } };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body>
    <header className="site-header"><div className="shell nav">
      <Link className="brand" href="/"><span className="brand-mark"><Scale size={20}/></span><span>LUẬT VIỆT NAM <span style={{color:"var(--brand)"}}>AI</span></span></Link>
      <nav className="nav-links"><Link href="/van-ban">Văn bản</Link><Link href="/linh-vuc/thue">Luật thuế</Link><Link href="/cap-nhat-phap-luat">Cập nhật mới</Link><Link href="/bai-viet">Phân tích</Link></nav>
      <Link className="nav-cta" href="/tro-ly">Hỏi trợ lý AI</Link>
    </div></header>
    {children}
    <footer className="footer"><div className="shell footer-grid"><span>© 2026 Luật Việt Nam AI · Luật thuế cập nhật 30/08/2026</span><span>Thông tin tham khảo, không thay thế tư vấn pháp lý.</span></div></footer>
  </body></html>;
}
