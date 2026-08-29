import { DurableObject } from "cloudflare:workers";

export interface Env { RATE_LIMITER: DurableObjectNamespace<RateLimiter>; API_TOKEN: string }

export class RateLimiter extends DurableObject<Env> {
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    ctx.blockConcurrencyWhile(async () => {
      this.ctx.storage.sql.exec("CREATE TABLE IF NOT EXISTS windows (minute INTEGER PRIMARY KEY, count INTEGER NOT NULL)");
    });
  }

  allow(now: number, limit = 12): boolean {
    const minute = Math.floor(now / 60_000);
    this.ctx.storage.sql.exec("DELETE FROM windows WHERE minute < ?", minute - 1);
    this.ctx.storage.sql.exec("INSERT INTO windows (minute, count) VALUES (?, 1) ON CONFLICT(minute) DO UPDATE SET count = count + 1", minute);
    const count = this.ctx.storage.sql.exec<{ count: number }>("SELECT count FROM windows WHERE minute = ?", minute).one().count;
    return count <= limit;
  }
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method !== "POST" || request.headers.get("authorization") !== `Bearer ${env.API_TOKEN}`) return new Response("Unauthorized", { status: 401 });
    let body: { key?: string }; try { body = await request.json(); } catch { return new Response("Bad request", { status: 400 }); }
    if (!body.key || body.key.length > 256) return new Response("Bad request", { status: 400 });
    const allowed = await env.RATE_LIMITER.getByName(body.key).allow(Date.now());
    return new Response(allowed ? "OK" : "Limited", { status: allowed ? 200 : 429 });
  },
};
export default worker;
