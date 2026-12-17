# yuhi — website

Static site for the yuhi photo studio (Tomášikova 26, Bratislava). Plain HTML, CSS and JavaScript: no build step, no dependencies. Ready for GitHub Pages.

## Publish on GitHub Pages
1. Create a new repository on GitHub (it can be public or, on a paid plan, private).
2. Push this folder to it:
   ```bash
   git remote add origin https://github.com/<user>/<repo>.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment**: Source *Deploy from a branch*, Branch `main`, folder `/ (root)`, **Save**.
4. After a minute or two the site is live at `https://<user>.github.io/<repo>/`. All links are relative, so it works both there and on your own domain.

### Custom domain (e.g. yuhi.sk)
1. The `CNAME` file in this folder already says `yuhi.sk`; GitHub reads it automatically.
2. At your domain registrar, set the DNS records GitHub lists for an apex domain (four `A` records to GitHub's IPs, plus `www` as a `CNAME` to `<user>.github.io`).
3. Once the domain works, tick **Enforce HTTPS**.
4. Page addresses for search engines (`canonical`, `og:image`, `sitemap.xml`, `robots.txt`) already point to `https://yuhi.sk/`. If the domain changes, update them too.

## Files
| File | What it is |
|---|---|
| `index.html` | Štúdio / Studio (home) |
| `sluzby.html` | Služby / Services |
| `kontakt.html` | Kontakt / Contact |
| `vybavenie.html` | Vybavenie / Equipment, hidden for now (not in the menu, `noindex`). To show it, add its `<li>` back to the nav in every page and remove the `robots` meta tag. |
| `404.html` | "Page not found", self-contained so it works at any address |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are. Keep it. |
| `robots.txt`, `sitemap.xml` | Let search engines crawl the site |
| `CNAME` | The custom domain for GitHub Pages (`yuhi.sk`) |
| `assets/css/style.css` | All styles |
| `assets/js/main.js` | Menu, scroll effects, carousel, lightbox, language switch |
| `assets/js/i18n.js` | All texts in Slovak and English |
| `assets/img/` | Photos (WebP), logos, favicon |

## Texts and languages (SK / EN)
- The language is picked automatically: browsers set to Slovak or Czech get **SK**, everyone else **EN**. Visitors can switch, and the choice is remembered. Force one with `?lang=sk` or `?lang=en`.
- Every text lives in `assets/js/i18n.js` (each key has `sk` and `en`). The Slovak text is also written in the HTML, so the page works without JavaScript and for search engines. When you change a text, change it in both places.

## Common edits
- **Projects** (home page): one `<li class="work">` per project. `data-video="YOUTUBE_ID"` on its `<button class="work__open">` plays a video; `data-gallery='["assets/img/projects/a.webp","assets/img/projects/b.webp"]'` opens photos instead. To add one, copy a whole block, give it the next `data-index`, add its texts (`works.N.*`) in `i18n.js`, and add one more button to `.works__dots`.
- **Availability calendar**: paste the Google Calendar embed address into `data-embed=""` of the "voľné termíny" link, in `i18n.js` (`price.cal.text`, both languages) and in `index.html`. Until then the link opens an email to info@yuhi.sk.
- **Social links**: replace each `href="#"` in the footer of every page.
- **Photos**: keep the same file name to swap a photo, or change the `src`. Use WebP around 1400–2000 px wide.

## After changing CSS or JavaScript
Raise the `?v=` number on the stylesheet and script links in every page (currently `?v=37`) so visitors' browsers load the new files instead of cached ones.

## Preview locally
```bash
python3 -m http.server 8765
```
Then open http://localhost:8765.
