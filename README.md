# PharInd website

A redesign of pharind.in: 17 pages, built from the content of the current site.

## Run it

Needs Node.js 20.9 or newer.

```
npm install
npm run dev        # http://localhost:3000, for editing
```

To see the finished version, which is faster and has the page transitions exactly as visitors get them:

```
npm run build      # writes plain HTML, CSS and JS to ./out
npm run preview    # http://localhost:4000
```

The files in `out` cannot be opened by double-clicking. They need a web server, which is what `npm run preview` is.

## Change something

| What | Where |
| --- | --- |
| Product names, text, doses, packs and pack sizes | `src/content/products.ts` |
| Address, phone, email, menu, languages | `src/content/site.ts` |
| Countries on the map | `src/content/presence.ts` |
| Colours and type sizes for the whole site | top of `src/app/globals.css` |
| Photographs | `public/photos` (a large file and a smaller `-s` file for each) |
| Pictures of the packs | `public/studio` (one picture per product in three sizes, the home page and About page pictures, and each carton on its own in `cut`) |
| The moving leaf shadows on the home page | `public/studio/light-wide.mp4` and `light-tall.mp4`, laid over the still picture by `src/components/home/Daylight.tsx` |

Every product page prints as an A4 data sheet: use the “Print data sheet” button, or print to PDF from the browser.

Lines that appear only after the page has loaded, such as form errors, are also listed in `src/lib/phrases.ts` so that they get translated. Add new ones there too.

## Before it goes live

1. Have PharInd check the points in `CONTENT-NOTES.md`.
2. **Forms.** They currently open the visitor's own email app with everything filled in, addressed to info@pharind.in. To send without an email app, set `NEXT_PUBLIC_FORM_ENDPOINT` to an address that accepts a JSON POST (a form service or a small script on the server) and build again.
3. **Search engines.** The sample tells Google not to list it. Build with `NEXT_PUBLIC_LIVE=1` to remove that and to announce the sitemap.
4. **Hosting.** Upload the contents of `out`. Any host works.
   - Old addresses such as `/about-us.php` lead to the new pages through `vercel.json` on Vercel, `_redirects` on Netlify and Cloudflare Pages, and `web.config` on the current Windows (IIS) server. IIS needs its URL Rewrite module for this.

Settings go in a file named `.env.local`:

```
NEXT_PUBLIC_FORM_ENDPOINT=https://…
NEXT_PUBLIC_LIVE=1
```

## Built with

Next.js 16, React 19 with its View Transitions for the page changes, Tailwind CSS 4, TypeScript, and Lenis for scrolling. The typeface is Commissioner, which also covers French accents and Russian, with Mukta for Hindi. Both are served from the site itself. The pack pictures were rendered in Blender from PharInd's own pack artwork. Other languages come from Google Translate, as on the current site; nothing is loaded from Google until a visitor picks one.
