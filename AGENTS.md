# Instructions for AI assistants (Claude, Gemini, Codex and others)

This repo is the live website of Derintaş Mermer, Granit, İnşaat, a marble and granite workshop in Karabağlar, İzmir. It is at https://derintasmermer.com/.

- **Deploys:** Render hosts this as a static site. **Every push to `main` goes live.** Make changes on a branch and open a pull request.
- **Stack:** plain static HTML, CSS and JS, with no build step and no external requests (no CDN, fonts, analytics or embeds). Open `index.html` directly, or run `python -m http.server 8000`.
- **Page sections, in order:** 01 Atölye, 02 Malzemeler, 03 Uygulamalar, 04 Referanslar (Saruhan Bey Camii), 05 Teklif, 06 Atölyenin yeri.
- **Planning notes** (open items, ideas, SEO and marketing) live in the owner's private work repo, `derintas-calisma`, in `TODO.md`.

## Rules

1. **Site text is Turkish:** calm, plain and factual. **Never invent facts** such as stone names, dates, quantities or reviews. If something is unknown, leave an HTML `<!-- TODO -->` comment.
2. **No political content.**
3. **Photo provenance goes in `ASSETS.md` only.** The page has no credits section and no "taken from the internet" wording.
4. **Images are WebP with `srcset`, `width`/`height` and Turkish `alt` text.** When you add one:
   - add it to `ASSETS.md`;
   - add it to the image sitemap in `sitemap.xml`.
5. **Keep the JSON-LD, `sitemap.xml`, `robots.txt` and canonical URL consistent with the page.** Do not remove the Google verification files or the IndexNow key file (`0d5c5ac5ccf3347456f67f39a4c51e2f.txt`).
6. **The page must still work with JavaScript disabled.** Keep the existing light, dark and print styles working.
