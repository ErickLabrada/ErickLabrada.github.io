# Erick Labrada: personal site

Astro site, English and Spanish. See `PROGRESS.md` for the build plan and status.

```sh
pnpm install
pnpm dev         # http://localhost:4321
pnpm build
```

## Deploying to Vercel

1. Push the `dev` branch (or merge it into `main`) to GitHub.
2. On vercel.com: **Add New → Project**, import `ErickLabrada/ErickLabrada.github.io`. Vercel detects Astro and pnpm on its own.
3. In the project: **Storage → Upstash → Redis** (free tier) and connect it. This adds `KV_REST_API_URL` and `KV_REST_API_TOKEN`.
4. **Settings → Environment Variables**: add `GITHUB_TOKEN`, a fine-grained token with no repository access
   (it's only used to read your public contribution calendar).
5. Deploy. Then set `site` in `astro.config.mjs` to the final domain (`*.vercel.app` or your own) and push again.

Without the Upstash variables the API falls back to in-memory storage (fine for `pnpm dev`, but resets on every deploy).
