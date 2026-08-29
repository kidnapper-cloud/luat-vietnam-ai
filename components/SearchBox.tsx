"use client";
import Link from "next/link";
import { useState } from "react";
import { Search } from "lucide-react";
import { searchLegal } from "@/lib/search";

export function SearchBox() {
  const [query, setQuery] = useState("");
  const results = searchLegal(query).slice(0, 7);
  return <div className="search-panel">
    <div className="search-box"><input aria-label="Tìm kiếm pháp luật" value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Thử: đất đai, 31/2024, giấy phép lái xe…"/><button className="button primary" aria-label="Tìm"><Search size={18}/> Tìm</button></div>
    {query && <div className="results">{results.length ? results.map((item)=><Link className="result" href={item.href} key={`${item.type}-${item.href}`}><span>{item.title}</span><small>{item.type}</small></Link>) : <div className="empty">Chưa có kết quả trong kho dữ liệu đã kiểm chứng.</div>}</div>}
  </div>;
}
