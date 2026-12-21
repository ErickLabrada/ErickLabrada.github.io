import type { APIRoute } from 'astro';
import { kv, json } from '../../lib/kv';
export const prerender = false;

/**
 * Last year of GitHub contributions for the commit-sky widget.
 * Needs GITHUB_TOKEN (a fine-grained token with no extra scopes is enough for public data).
 * Cached for 6 hours in KV and at the edge.
 */
const USER = 'ErickLabrada';
const TTL = 6 * 60 * 60;
type Data = { total: number; days: { date: string; count: number }[] };

export const GET: APIRoute = async () => {
  const cached = await kv.get<Data>('commits');
  if (cached) return json(cached, 200, { 'cache-control': `s-maxage=${TTL}` });
  const token = import.meta.env.GITHUB_TOKEN;
  if (!token) return json({ error: 'no-token' }, 503);

  const query = `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{
    totalContributions weeks{contributionDays{date contributionCount}}}}}}`;
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { authorization: `bearer ${token}`, 'content-type': 'application/json', 'user-agent': 'portfolio-commit-sky' },
    body: JSON.stringify({ query, variables: { login: USER } }),
  });
  if (!res.ok) return json({ error: 'github' }, 502);
  const cal = (await res.json())?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!cal) return json({ error: 'github' }, 502);
  const data: Data = {
    total: cal.totalContributions,
    days: cal.weeks.flatMap((w: { contributionDays: { date: string; contributionCount: number }[] }) =>
      w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount }))),
  };
  await kv.set('commits', data, { ex: TTL });
  return json(data, 200, { 'cache-control': `s-maxage=${TTL}` });
};
