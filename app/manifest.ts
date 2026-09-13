import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Luật Việt Nam AI",
    short_name: "Luật VN AI",
    description: "Tra cứu pháp luật Việt Nam và hỏi trợ lý AI có dẫn nguồn.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#07110e",
    theme_color: "#07110e",
    lang: "vi",
    categories: ["education", "productivity", "utilities"],
  };
}
