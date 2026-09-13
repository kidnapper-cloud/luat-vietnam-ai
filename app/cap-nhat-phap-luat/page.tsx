import type { Metadata } from "next";
import Link from "next/link";
import { LegalUpdateFeed } from "@/components/LegalUpdateFeed";
import { getLatestLegalUpdates, isMonitoredDomain } from "@/lib/legal-updates";

export const metadata: Metadata = { title: "Dòng cập nhật pháp luật", description: "Theo dõi luật, nghị định, thông tư, hướng dẫn và dự thảo mới theo từng lĩnh vực." };
export const revalidate = 900;

export default async function LegalUpdatesPage({ searchParams }: { searchParams: Promise<{ domain?: string }> }) {
  const [data, params] = await Promise.all([getLatestLegalUpdates(), searchParams]);
  const initialDomain = params.domain && isMonitoredDomain(params.domain) ? params.domain : "";
  return <main><section className="page-hero"><div className="shell"><div className="breadcrumbs"><Link href="/">Trang chủ</Link> / Cập nhật pháp luật</div><span className="eyebrow">Legal monitor</span><h1>Dòng cập nhật pháp luật</h1><p className="hero-copy">Theo dõi tự động theo lĩnh vực và loại văn bản. Dự thảo luôn được tách riêng để không nhầm với quy định đang có hiệu lực.</p></div></section><section className="section"><div className="shell"><LegalUpdateFeed {...data} initialDomain={initialDomain}/></div></section></main>;
}
