# Motion Bench

**160 copy-paste animation effects** for typography, scroll, galleries, cursors, and layout — built with nothing but plain HTML, CSS, and JavaScript. No build step, no framework, no backend. Every effect ships with its own copyable, standalone code.

**Live:** [motion-bench.vercel.app](https://motion-bench.vercel.app/) — search all 160 effects, or jump straight to a category: [typography](https://motion-bench.vercel.app/typography), [scroll](https://motion-bench.vercel.app/scroll), [gallery](https://motion-bench.vercel.app/gallery), [cursor](https://motion-bench.vercel.app/cursor), [layout](https://motion-bench.vercel.app/layout).

Think of it as a private CodePen you can keep on your own machine: search it, steal from it, and make it your own.

👉 **Grab it, run it locally, and start playing.** Then add your own effects — it's built to grow.

## Take it for a spin

Clone or download the repo, then serve the folder with a server that supports clean URLs (the nav links to `/scroll`, not `/scroll.html`, to match how Vercel serves the site):

```bash
git clone https://github.com/theonlyanish/frontend-reference.git
cd frontend-reference

npx serve .   # clean URLs on by default
```

Open **`http://localhost:3000/`** and you're in. (Python's `http.server` also works if you append `.html` to the URL yourself; opening `index.html` straight from disk works for the home page only.)

The home page is a searchable, filterable index — hit `/` to jump to search, type a few letters, and every matching effect surfaces instantly. Click any row to land right on that effect, then pop open **View code** to copy it.

## What's inside

| Category   | Effects | Page            |
|------------|:-------:|-----------------|
| Typography |   33    | `typography.html` |
| Scroll     |   34    | `scroll.html`   |
| Gallery    |   36    | `gallery.html`  |
| Cursor     |   34    | `cursor.html`   |
| Layout     |   23    | `layout.html`   |

Everything from magnetic letters and variable-font waves to scroll-scrubbed reveals, image hover tricks, custom cursors, modals, and carousels. Drag the sliders, move your cursor, poke at things — the whole point is to play.

## Make it yours

This is meant to be forked and extended. Adding your own effect is deliberately low-ceremony:

1. Drop a new `<section>` into the relevant page (e.g. `typography.html`) following the pattern of the effects already there.
2. Add its behavior to that page's script and any styles to its CSS.
3. Add a copyable snippet in `snippets/` so **View code** has something to show.
4. Re-sync the generated bits (pre-rendered code blocks, searchable index, structured data):

   ```bash
   node scripts/build-effects-index.js
   node scripts/build-code-blocks.js   # after the index: it reads effect names for link text
   node scripts/build-schema.js
   powershell -ExecutionPolicy Bypass -File tools/og-images.ps1   # Windows; social cards
   node scripts/build-effect-pages.js
   node scripts/build-llms.js
   ```

That's it — your effect shows up in search and filters on the home page. Build a wild one? Keep it in your copy, or open a PR if you think others would enjoy it.

## How it's laid out

```
index.html / home.css / home.js  The searchable home page
effects-index.js                 Canonical list of every effect (generated)
typography.html                  Typography effects
scroll.html                      Scroll effects
gallery.html                     Gallery effects
cursor.html                      Cursor effects
cursor-modern.js                 Target Outline + Precision Snap cursors (loaded after cursor.js)
layout.html                      Layout effects
snippets/                        Per-category copyable code snippets (source of truth)
scripts/build-code-blocks.js     Pre-renders each snippet into its page as hidden, crawlable HTML
scripts/build-effects-index.js   Regenerates effects-index.js
scripts/build-schema.js          Regenerates the JSON-LD in each page <head>
scripts/build-effect-pages.js    Generates one standalone page per effect (<cat>/<slug>.html) + sitemap.xml
scripts/page-dates.json          Content hashes + last-modified dates behind sitemap <lastmod> (commit it)
tools/og-images.ps1              Renders og/<cat>-<slug>.png social cards (System.Drawing + Geist TTFs in tools/fonts)
effect.css / effect.js           Styles and copy buttons for those effect pages
scripts/build-llms.js            Generates llms.txt / llms-full.txt (AI-crawler summaries of the site)
scripts/indexnow.js              After a deploy: pings IndexNow (Bing & co.) with every sitemap URL
a11y.js                          Reduced-motion + touch handling (shared)
transitions.js / .css            Page-to-page transitions + smooth scroll
code-panel.js / .css             The "View code" panel
```

## Good to know

- **Reduced motion:** the whole site respects your OS `prefers-reduced-motion` setting — looping and autoplay animations quiet down, entrances jump to their end state.
- **Touch:** pointer-driven effects respond to touch where they sensibly can; the cursor page is happiest on a desktop with a mouse or trackpad, and says so.
- **Type:** [Geist](https://vercel.com/font) for UI, [Roboto Flex](https://fonts.google.com/specimen/Roboto+Flex) for the variable-font demos.
- **Smooth scroll:** [Lenis](https://github.com/darkroomengineering/lenis).

## License

[MIT](LICENSE) © 2026 Anish Kapse. Copy it, remix it, ship it — no strings. A credit link back is always appreciated but never required.

---

Made by [Anish Kapse](https://anishkapse.com/). If you build something fun with it, I'd love to see it. If it saved you an afternoon, you can [buy me a coffee](https://buymeacoffee.com/anishkapse).
