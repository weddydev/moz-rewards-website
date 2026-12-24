# Proof that our photos were free

The five region photos on the home page are under **CC0 1.0**. The people who took them gave up their rights for everyone, for ever. The licence says this is done "irrevocably and unconditionally", so a later change of mind, a deleted page or a new price does not affect a copy that was already free.

Checked and downloaded on **24 December 2026**.

| Card | Photo | By | On Commons since |
| --- | --- | --- | --- |
| United Kingdom | 43 Essex Street, London | Samuel Zeller | 22 August 2017 (Unsplash, 10 May 2015) |
| Pakistan | Quaid-e-Azam House, Karachi | Miansari66 | 11 December 2016 |
| Saudi Arabia | Naseef House, Jeddah | ほっきー | 11 June 2026 |
| Türkiye | Old houses in Kuzguncuk, Istanbul | Hamdigumus | 21 August 2024 |
| India | Jal Mahal pavilion, Jaipur | Bhushan Sadani | 7 September 2017 (Unsplash, 28 March 2017) |

## What is kept for each photo
- `original.jpg`: the untouched file, with the camera's own data inside
- `licence-page.pdf`: the licence page as we saw it, with its address and the time
- `commons-record.json` and `commons-page-source.txt`: Wikimedia's own record, with the number of the exact version

`cc0-1.0-legal-text.pdf` is the full licence. `MANIFEST.txt` lists the fingerprint of every file.

## Proof of the date
- `MANIFEST.txt.ots` is an OpenTimestamps proof: the list existed on that date and has not changed since. Check it at https://opentimestamps.org with both files. **Do not edit MANIFEST.txt or any file in it.**
- The git history on GitHub carries its own date.
- The Internet Archive holds copies of its own for some of the pages. The links are on `/legal/image-credits`.

## If somebody complains
Send them `licence-page.pdf` and the archive link, and ask a solicitor before paying anything. CC0 covers the photographer's rights. It cannot help if the person who uploaded a photo did not take it, so take the picture down while you check.

## Adding a photo
Use CC0 only, with no faces, brands or modern artworks in view. Put the original and its record in `photos/<name>`, add it to `src/content/image-credits.ts`, copy this folder's old MANIFEST files to a dated name, then run `node tools/licence-proof.mjs`.
