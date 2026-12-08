# Michael — photography and film website

Built with [Astro](https://astro.build). Hosted on Cloudflare Pages.

## Pages

| URL | File |
|---|---|
| `/` | `src/pages/index.astro` |
| `/portraits/` | `src/pages/portraits.astro` |
| `/sports/` | `src/pages/sports.astro` |
| `/brands/` | `src/pages/brands.astro` |
| `/live-studio/` | `src/pages/live-studio.astro` |
| `/about/` | `src/pages/about.astro` |
| `/contact/` | `src/pages/contact.astro` |
| `/portraits-of-reno/` | `src/pages/portraits-of-reno/index.astro` |
| `/portraits-of-reno/<name>/` | one markdown file per person in `src/content/stories/` |

## Everyday changes

- **Name, email, social links, prices, HighLevel forms:** edit `src/config/site.ts`.
- **HighLevel forms and calendars:** in HighLevel, open the form or calendar, copy its embed code, and paste only the `src="..."` URL into the matching line in `src/config/site.ts`. Empty lines show a placeholder box on the site.
- **Photos:** put files in `public/images/`, then use them with `src="/images/your-file.jpg"` on any `<Ph ... />` image slot. Without `src`, the slot shows a grey placeholder that describes the shot to use.
- **New Portraits of Reno story:** copy `src/content/stories/luis.md`, rename it (e.g. `sarah.md`), update the details, set the next `number`, and add photos. It appears on the series page automatically. Set `featured: true` to show it in the homepage row (the five lowest-numbered featured stories show). The five current stories are examples (`example: true`) to replace.

## Run it locally

```
npm install
npm run dev
```

## Deploy (Cloudflare Pages)

1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
2. Choose this repository.
3. Framework preset: **Astro**. Build command: `npm run build`. Output directory: `dist`.
4. Save and deploy. Every push to `main` redeploys the site.
5. Custom domains → add your domain. Then update `site` in `astro.config.mjs` and `url` in `src/config/site.ts`.
