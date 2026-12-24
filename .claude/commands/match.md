---
description: Compare one scene with the reference video and fix it, e.g. /match 02-journey
---
1. Build and start the production site if it is not running.
2. Run `npm run film -- --only $ARGUMENTS`, then open `.film/$ARGUMENTS.jpg` as an image. Also open the matching target frame if there is one.
3. Answer the six questions in `docs/10-VERIFICATION.md` in writing, with tile times.
4. Fix what fails, using values from `src/motion/config.ts` only. Film again. Repeat until all six pass.
5. Run it once more with `--mobile` and check that the same idea works on a phone.
