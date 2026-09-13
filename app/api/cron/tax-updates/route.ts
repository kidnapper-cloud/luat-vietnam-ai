import { revalidateTag } from "next/cache";
import { getLatestTaxUpdates } from "@/lib/tax-updates";
import { getLatestLegalUpdates } from "@/lib/legal-updates";

export const maxDuration = 30;

export async function GET(request: Request) {
  if (!process.env.CRON_SECRET || request.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  revalidateTag("tax-updates", "max");
  revalidateTag("legal-updates", "max");
  const [taxData, legalData] = await Promise.all([getLatestTaxUpdates(), getLatestLegalUpdates()]);
  return Response.json({ ok: true, tax: { live: taxData.live, itemCount: taxData.items.length }, legal: { liveDomains: legalData.liveDomains, itemCount: legalData.items.length }, updatedAt: legalData.updatedAt });
}
