export interface Env { RATE_LIMIT: KVNamespace; API_TOKEN: string }
const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method !== "POST" || request.headers.get("authorization") !== `Bearer ${env.API_TOKEN}`) return new Response("Unauthorized", { status: 401 });
    let body: { key?: string }; try { body = await request.json(); } catch { return new Response("Bad request", { status: 400 }); }
    if (!body.key) return new Response("Bad request", { status: 400 });
    const minute = Math.floor(Date.now() / 60_000); const key = `rl:${minute}:${body.key}`; const count = Number(await env.RATE_LIMIT.get(key) || 0);
    if (count >= 12) return new Response("Limited", { status: 429 });
    await env.RATE_LIMIT.put(key, String(count + 1), { expirationTtl: 120 }); return new Response("OK");
  },
};
export default worker;
