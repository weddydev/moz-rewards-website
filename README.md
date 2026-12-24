# Moz Rewards website: build pack for Claude Code

Everything Claude Code needs to build the site, check it against your video, and get it found on Google.

## Start
1. Make a new empty folder and put the contents of this pack in it, including the hidden `.claude` folder.
2. Install the tools on the Mac: Node 22 or newer, Docker, and `brew install ffmpeg`.
3. Open Claude Code in the folder and install the four "before phase 0" skills from `docs/12-TOOLS-AND-SKILLS.md`.
4. Type `/phase 0`.
5. At the end of each phase it stops and shows you evidence. Say yes, or say what is wrong, then type the next phase.

**Phase 2 is the one that matters.** It builds the four hardest parts of Home first. If they feel like the video, the rest follows. If not, stop there and fix it.

## Say it like this
- "/look 02-tap-story": compare one screen with its approved picture and fix it.
- "/match 02-journey": film one movement beside the video and fix it.
- "The phone lands too low. Look at tile 9 of the reference sheet." Point at a sheet and tile; it works far better than "make it smoother".
- "/ship-check": the full test before going live.

## What is inside
| | |
| --- | --- |
| `CLAUDE.md` | Rules Claude Code reads every time |
| `docs/00` to `12` | Brief, video measurements, design, motion, every page, SEO, speed, architecture, assets, checks, phases, tools |
| `reference/target-frames/` | The 29 approved pictures, and the page they were drawn from |
| `reference/video/` | Your video, cropped to the site, and 31 sheets of its movements |
| `reference/recipe-films/` | Five of our movements filmed beside your video |
| `starter/motion/`, `starter/styles/` | Tested code for the hardest movements |
| `starter/blobs/` | The library of glass, gold and pearl shapes |
| `starter/shape-studio/`, `starter/blob-studio/` | The scripts that made them, so Claude Code can adjust or add shapes |
| `tools/` | Picture comparison, film comparison, speed and search checks |

## You need to supply
Logo (SVG) · launch film, original file, with a line on what it says · plan prices for five regions · sales email and WhatsApp number(s) · free Cloudinary account · a few photos, list in `docs/09-ASSETS.md` · legal texts · social links. Phases 0 to 2 can start without them.

Keep `reference/` out of any public repository: it shows another company's website.

## Run the site on your computer
```bash
npm install
docker run -d --name moz-website-cms-db -p 127.0.0.1:5433:5432 -e POSTGRES_USER=website -e POSTGRES_PASSWORD=choose-one -e POSTGRES_DB=website postgres:17-alpine
cp .env.example .env.local      # then fill in DATABASE_URL, PAYLOAD_SECRET, CMS_HOST=cms.localhost and CMS_URL=http://cms.localhost:3000
npx payload migrate && npm run cms:seed
npm run build && npm start
```
The site is at http://localhost:3000 and the CMS at http://cms.localhost:3000/admin. The first person to open the CMS makes the admin account. The seed adds three articles as drafts: read them, change them and press Publish. Without a database the site still runs, with an empty blog and "Ask us for a price".

After changing a collection: `npm run cms:map`, then `npm run cms:migration`. The server applies new migrations when it starts.

## Put it on the server
1. A tag such as `v1.0.0` builds one image on GitHub.
2. On the server, put `compose.yaml`, `backup.sh` and `warm.mjs` from `deploy/` in `/srv/moz-website`, with two private files: `server.env` (`IMAGE`, `POSTGRES_PASSWORD`, `TUNNEL_TOKEN`, `BACKUP_PASSPHRASE`) and `web.env` (see `.env.example`).
3. `docker compose --env-file server.env up -d` starts the site and its database. Nothing is public yet. A brand-new CMS fills itself: five regions, two plans without prices, three subjects and three published articles with photos. Wait two minutes, so the blog has them, before the next step.
4. `docker compose --env-file server.env exec -T web node --input-type=module - < warm.mjs` prepares every picture. The first time takes a few minutes.
5. `docker compose --env-file server.env --profile live up -d` starts the tunnel, and the site is live.

**To update,** put the new version in `IMAGE`, then `docker compose --env-file server.env --profile live pull web`, step 5 and step 4.

To go back, set the previous version in `IMAGE` and repeat step 5. `backup.sh` makes the nightly encrypted copies; how to restore is written at the end of it.
