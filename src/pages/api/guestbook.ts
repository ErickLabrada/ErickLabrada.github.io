import type { APIRoute } from 'astro';
import { kv, json, allow } from '../../lib/kv';
export const prerender = false;

/** "Sign the sky": each signature is a star at a random spot. Newest first, capped at MAX. */
export interface Star { name: string; x: number; y: number; at: string }
const KEY = 'guestbook';
const MAX = 300;

export const GET: APIRoute = async () =>
  json({ stars: await kv.lrange<Star>(KEY, 0, MAX - 1) }, 200, { 'cache-control': 's-maxage=30, stale-while-revalidate=300' });

export const POST: APIRoute = async ({ request }) => {
  let body: { name?: unknown; website?: unknown };
  try { body = await request.json(); } catch { return json({ error: 'bad-json' }, 400); }
  if (body.website) return json({ ok: true }); // honeypot: bots fill hidden fields
  const name = String(body.name ?? '')
    .normalize('NFKC')
    .replace(/[\p{C}<>]/gu, '') // strip control chars and angle brackets
    .trim()
    .slice(0, 20);
  if (!name) return json({ error: 'empty' }, 400);
  if (!(await allow(request, 'sign', 60))) return json({ error: 'slow-down' }, 429);
  const star: Star = {
    name,
    x: Math.round(6 + Math.random() * 84),
    y: Math.round(10 + Math.random() * 76),
    at: new Date().toISOString(),
  };
  await kv.lpush(KEY, star);
  await kv.ltrim(KEY, 0, MAX - 1);
  return json({ star }, 201);
};
