import type { APIRoute } from 'astro';
import { kv, json, allow } from '../../lib/kv';
export const prerender = false;

/** Shared "wishes made" counter. */
export const GET: APIRoute = async () => json({ wishes: (await kv.get<number>('wishes')) ?? 0 });
export const POST: APIRoute = async ({ request }) => {
  if (!(await allow(request, 'wish', 2))) return json({ wishes: (await kv.get<number>('wishes')) ?? 0, limited: true }, 429);
  return json({ wishes: await kv.incr('wishes') });
};
