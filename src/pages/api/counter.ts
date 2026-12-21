import type { APIRoute } from 'astro';
import { kv, json } from '../../lib/kv';
export const prerender = false;

/** Hit counter ("photons received"). The client POSTs once per browser session. */
export const GET: APIRoute = async () => json({ hits: (await kv.get<number>('hits')) ?? 0 });
export const POST: APIRoute = async () => json({ hits: await kv.incr('hits') });
