# TRA Studio — context for Claude sessions

## Talking to the owner (strict)
- Always answer in **Moroccan Darija written in Arabic script** (no Latin-letter Darija, no French sentences).
- Short and decisive, one step at a time. Never guess menus of Cloudflare, GitHub or a registrar: ask for a screenshot and give exact links.
- Never ask for or accept secrets in chat. Keys go only into GitHub secrets or Cloudflare, placed by the owner.
- Never say something is done without verifying it (curl the live URL, load it in Playwright on PC and iPhone sizes).
- This project is **completely separate from the owner's other project "Bacadabra"**. Never read, change or deploy anything of Bacadabra, and never reuse its Cloudflare token, Worker, D1 database or secrets. The Cloudflare account's workers.dev subdomain is named "bacadabra": do not rename it.

## What this repo is
- Site of TRA Studio (audiovisual studio, Témara): Vite + React + TypeScript + Tailwind. `npm run build` → `dist/`.
- No back end: bookings are sent as a pre-filled WhatsApp message. There is no admin space.
- Repo `ntajemouti/TRA--STUDIO` is **private**. Sessions push as collaborator `Tejemouti`.

## Hosting (Cloudflare Workers, free plan)
- Live at **https://tra-agency.ma** (and www). The custom domain was attached in the Cloudflare dashboard, not in `wrangler.jsonc`.
- Worker name: `tra-studio` (`wrangler.jsonc`). Static assets from `dist/`.
- Deploy: `.github/workflows/deploy-cloudflare.yml` runs on push to `main` **and** to `claude/cloudflare-hosting`, using repo secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. Check the run with the GitHub MCP tools (`actions_list` / `get_job_logs`), then verify the live URL.
- **Current state:** the live code is on branch `claude/cloudflare-hosting`; `main` still has the old GitHub Pages version and has not been merged yet. Work on `claude/cloudflare-hosting` until the owner approves merging into `main`.
- Cloudflare limit: **every file must be under 25 MiB** (the workflow fails otherwise). Compress videos with ffmpeg (H.264, `-crf 23`, `-movflags +faststart`, cap with `-maxrate` if needed).
- `worker/index.js` runs only for `/videos/*`, `/reels/*` and `/proposition-commerciale/*` (`run_worker_first`). It answers HTTP Range requests with 206 (Safari/iPhone will not play `<video>` otherwise) using `worker/sizes.json`, generated at build by `worker/make-sizes.mjs` (all `.mp4/.webm/.mov/.m4v` in `dist/`). It also adds `X-Robots-Tag: noindex, nofollow` under `/proposition-commerciale/`.
- `public/_redirects`: old `/presentation/el-joumani` → `/proposition-commerciale/el-joumani` (301).

## Recipe: host a client proposal / presentation (HTML file from the owner)
1. Read the whole HTML before publishing (strip long base64 to read it). List every relative file it references (`grep -oE '(src|href|poster)="[^"#][^"]*"'`) and ask the owner for any missing file (videos, images).
2. Put it in `public/proposition-commerciale/<client-slug>/`:
   - one responsive file → `index.html`;
   - separate PC and phone files → `pc.html` + `mobile.html`, and copy `public/proposition-commerciale/el-joumani/index.html` (it redirects to `mobile` on screens ≤ 900px or small touch screens, else `pc`; update its `<title>`).
   - referenced media at the same relative paths (e.g. `videos/`).
3. Videos: provide an **.mp4 (H.264)** for every video (iPhone), plus `.webm` if the HTML lists a webm `<source>` (a missing webm would get the SPA fallback page). Keep each file under 25 MiB.
4. Do not link it from the main site; it stays unindexed via the header above.
5. `npm run build`, test with `npx wrangler@4 dev` (curl a Range request → 206; Playwright on desktop and `devices['iPhone 13']`, check videos reach `readyState` 4 and no 4xx), commit, push to `claude/cloudflare-hosting`, wait for the workflow, verify on `https://tra-agency.ma/proposition-commerciale/<client-slug>`, then give the owner the link.
- Existing: `https://tra-agency.ma/proposition-commerciale/el-joumani` (Groupe El Joumani, PC + mobile, 4 videos).
