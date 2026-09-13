import type { MetadataRoute } from "next";
import { articles, documents, domains } from "@/lib/legal-data";
export default function sitemap():MetadataRoute.Sitemap{const base=process.env.NEXT_PUBLIC_SITE_URL||"https://kaitokidluat.vercel.app";return["","/van-ban","/bai-viet","/tro-ly","/cap-nhat-thue","/cap-nhat-phap-luat",...documents.map(x=>`/van-ban/${x.slug}`),...articles.map(x=>`/bai-viet/${x.slug}`),...domains.map(x=>`/linh-vuc/${x.slug}`)].map(path=>({url:`${base}${path}`,lastModified:new Date("2026-08-30")}))}
