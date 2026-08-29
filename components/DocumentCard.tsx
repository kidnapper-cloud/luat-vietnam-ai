import Link from "next/link";
import { CircleCheck, CircleEllipsis, CircleAlert } from "lucide-react";
import { domainBySlug, statusLabel } from "@/lib/legal-data";
import type { LegalDocument } from "@/lib/types";

export function DocumentCard({ doc }: { doc: LegalDocument }) {
  const cfg = doc.status === "effective" ? [CircleCheck, ""] as const : doc.status === "partially-effective" ? [CircleEllipsis, "partial"] as const : [CircleAlert, "review"] as const;
  const Icon = cfg[0];
  return <article className="card doc-card"><div className="meta"><span>{domainBySlug(doc.domain)?.shortTitle}</span><span>{new Date(doc.effectiveDate).toLocaleDateString("vi-VN")}</span></div><h3>{doc.title}</h3><strong>{doc.number}</strong><p>{doc.summary}</p><span className={`status ${cfg[1]}`}><Icon size={13}/>{statusLabel[doc.status]}</span><Link className="card-link" href={`/van-ban/${doc.slug}`}>Đọc hồ sơ văn bản →</Link></article>;
}
