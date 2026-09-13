"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ExternalLink, RefreshCw, Search } from "lucide-react";
import type { TaxUpdate, TaxUpdateKind } from "@/lib/tax-updates";

const kinds: Array<"Tất cả" | TaxUpdateKind> = ["Tất cả", "Luật", "Nghị định", "Thông tư", "Hướng dẫn", "Dự thảo"];
const formatDate = (value: string) => new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(value));

export function TaxUpdateFeed({ items, updatedAt, live }: { items: TaxUpdate[]; updatedAt: string; live: boolean }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<(typeof kinds)[number]>("Tất cả");
  const [refreshing, setRefreshing] = useState(false);
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((item) => (kind === "Tất cả" || item.kind === kind) && (!needle || `${item.title} ${item.source}`.toLowerCase().includes(needle)));
  }, [items, kind, query]);

  useEffect(() => {
    const timer = window.setInterval(() => { if (document.visibilityState === "visible") router.refresh(); }, 300_000);
    return () => window.clearInterval(timer);
  }, [router]);

  function refresh() {
    setRefreshing(true);
    router.refresh();
    window.setTimeout(() => setRefreshing(false), 700);
  }

  return <>
    <div className="update-status"><span><i className={live ? "live-dot" : "fallback-dot"}/>{live ? "Nguồn chính thức đang kết nối" : "Đang dùng hồ sơ dự phòng đã kiểm chứng"}</span><span>Quét gần nhất {new Date(updatedAt).toLocaleString("vi-VN")} · tự làm mới mỗi 5 phút</span><button onClick={refresh} disabled={refreshing}><RefreshCw size={15} className={refreshing ? "spin" : ""}/> Làm mới</button></div>
    <div className="update-toolbar"><label><Search size={17}/><input value={query} onChange={(event)=>setQuery(event.target.value)} placeholder="Tìm luật, nghị định, thông tư thuế…"/></label><div className="update-chips">{kinds.map((item)=><button className={kind===item?"active":""} onClick={()=>setKind(item)} key={item}>{item}</button>)}</div></div>
    <div className="update-list">{visible.map((item,index)=><a className="update-row" href={item.link} target={item.link.startsWith("/")?undefined:"_blank"} rel={item.link.startsWith("/")?undefined:"noreferrer"} key={`${item.title}-${index}`}><span className={`update-kind ${item.isDraft?"draft":""}`}>{item.kind}</span><span className="update-copy"><small>{item.source} · {formatDate(item.publishedAt)}</small><strong>{item.title}</strong><span className="update-evidence">{item.documentNumber&&<b>Số hiệu: {item.documentNumber}</b>}<i>{item.verification}</i></span><em>{item.legalNote}</em></span><ExternalLink size={17}/></a>)}{!visible.length&&<p className="empty">Không có cập nhật phù hợp với bộ lọc.</p>}</div>
  </>;
}
