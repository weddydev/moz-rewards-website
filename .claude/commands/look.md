---
description: Compare one screen with its approved picture and fix it, e.g. /look 02-tap-story
---
1. Build and start the production site if it is not running.
2. Run `npm run look -- --only $ARGUMENTS`, then open `.look/$ARGUMENTS.jpg` as an image and `reference/target-frames/$ARGUMENTS.jpg` at full size.
3. List every difference you see: position, size, colour, shadow, blur, depth, missing details.
4. Fix each one with the values in `reference/target-frames/source.html`. Run it again.
5. Repeat until it passes the marks in `docs/10-VERIFICATION.md`. Report the before and after number.
