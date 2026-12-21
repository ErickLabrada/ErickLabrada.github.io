/**
 * Tiny key-value layer. Uses Upstash Redis when its env vars are set (Vercel's Upstash
 * integration sets KV_REST_API_URL / KV_REST_API_TOKEN), otherwise an in-memory store
 * so `pnpm dev` works without any setup (data resets on restart).
 */
import { Redis } from '@upstash/redis';

export interface KV {
  get<T>(key: string): Promise<T | null>;
  set(key: string, value: unknown, opts?: { ex?: number; nx?: boolean }): Promise<boolean>;
  incr(key: string): Promise<number>;
  lpush(key: string, value: unknown): Promise<void>;
  lrange<T>(key: string, start: number, stop: number): Promise<T[]>;
  ltrim(key: string, start: number, stop: number): Promise<void>;
}

function fromEnv(): KV | null {
  const url = import.meta.env.KV_REST_API_URL ?? import.meta.env.UPSTASH_REDIS_REST_URL;
  const token = import.meta.env.KV_REST_API_TOKEN ?? import.meta.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  const r = new Redis({ url, token });
  return {
    get: (k) => r.get(k),
    async set(k, v, o = {}) {
      const res = o.nx
        ? await r.set(k, v, o.ex ? { ex: o.ex, nx: true } : { nx: true })
        : await r.set(k, v, o.ex ? { ex: o.ex } : undefined);
      return res === 'OK';
    },
    incr: (k) => r.incr(k),
    async lpush(k, v) { await r.lpush(k, v); },
    lrange: (k, a, b) => r.lrange(k, a, b),
    async ltrim(k, a, b) { await r.ltrim(k, a, b); },
  };
}

function memory(): KV {
  const data = new Map<string, { v: unknown; until?: number }>();
  const read = (k: string) => {
    const e = data.get(k);
    if (e?.until && e.until < Date.now()) { data.delete(k); return undefined; }
    return e?.v;
  };
  return {
    async get<T>(k: string) { return (read(k) as T) ?? null; },
    async set(k, v, o = {}) {
      if (o.nx && read(k) !== undefined) return false;
      data.set(k, { v, until: o.ex ? Date.now() + o.ex * 1000 : undefined });
      return true;
    },
    async incr(k) { const n = (Number(read(k)) || 0) + 1; data.set(k, { v: n }); return n; },
    async lpush(k, v) { const l = (read(k) as unknown[]) ?? []; data.set(k, { v: [v, ...l] }); },
    async lrange<T>(k: string, a: number, b: number) { return (((read(k) as T[]) ?? []).slice(a, b + 1)); },
    async ltrim(k, a, b) { const l = (read(k) as unknown[]) ?? []; data.set(k, { v: l.slice(a, b + 1) }); },
  };
}

export const kv: KV = fromEnv() ?? memory();
export const usingMemory = !fromEnv();

/** True if this client may act now; false if it acted within `seconds`. */
export async function allow(request: Request, action: string, seconds: number) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
  return kv.set(`rl:${action}:${ip}`, 1, { ex: seconds, nx: true });
}

export const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', ...headers } });
