import type { Metadata } from "next";
import Link from "next/link";
import { TaxUpdateFeed } from "@/components/TaxUpdateFeed";
import { getLatestTaxUpdates } from "@/lib/tax-updates";

export const metadata: Metadata = { title: "Dòng cập nhật luật thuế", description: "Theo dõi tự động luật, nghị định, thông tư và hướng dẫn thuế mới từ nguồn chính thức." };
export const revalidate = 900;

export default async function TaxUpdatesPage() {
  const data = await getLatestTaxUpdates();
  return <main><section className="page-hero"><div className="shell"><div className="breadcrumbs"><Link href="/">Trang chủ</Link> / Cập nhật thuế</div><span className="eyebrow">Tax law monitor</span><h1>Dòng cập nhật luật thuế</h1><p className="hero-copy">Theo dõi luật, nghị định, thông tư và hướng dẫn mới từ nguồn nhà nước. Dự thảo được tách riêng, không trộn với văn bản đang có hiệu lực.</p></div></section><section className="section"><div className="shell"><TaxUpdateFeed {...data}/></div></section></main>;
}
