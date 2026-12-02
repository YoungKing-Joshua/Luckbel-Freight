# LuckBel Limited website

Marketing site for LuckBel Limited (air import, air export, sea freight).
Next.js (App Router) + TypeScript, plain CSS, no UI framework.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

Requires Node 18.18+ (built with Node 22).

## Where to edit things

| What | Where |
| --- | --- |
| **Company facts, phone, email, address, hours, registration no.** | `content/site.ts` (all `[BRACKETED]` placeholders live here) |
| Service descriptions, "how a shipment works" steps | `content/site.ts` |
| Page copy | `app/page.tsx`, `app/about/page.tsx`, `app/services/page.tsx`, `app/contact/page.tsx` |
| Colours, spacing, type | CSS variables at the top of `app/globals.css` |
| Logo | `components/Logo.tsx` (site), `public/logo.svg` (standalone), `app/icon.svg` (favicon) |
| Image alt text | `public/images/manifest.json` |
| Contact page map | `components/MapPlaceholder.tsx`: a drawn stand-in; its directions link appears once the address in `content/site.ts` is filled in. Swap the SVG for a map embed if you want a live map. |

Search `content/site.ts` for `[` to see which placeholders are still unfilled.
Set `NEXT_PUBLIC_SITE_URL` in production so metadata, sitemap and robots use the real domain.

## Quote form → email

The form validates in the browser, then posts JSON to `/api/quote`
(`app/api/quote/route.ts`), which validates again and calls `lib/email.ts`.

Until an email provider is configured, requests are **logged to the server console only**.
To deliver them by email with Resend (no extra package needed), set:

```
RESEND_API_KEY=re_...
QUOTE_TO_EMAIL=quotes@yourdomain.com
QUOTE_FROM_EMAIL=website@yourdomain.com   # a sender verified in Resend
```

For another provider, replace the `deliver()` function in `lib/email.ts`.
See `.env.example` for all variables. The form includes a simple honeypot field for bots;
consider adding rate limiting or a CAPTCHA if spam appears.

## Images

Photos are **temporary Pixabay placeholders**, stored locally in `public/images/`.
Sources are listed in `CREDITS.md`. The site never calls Pixabay at runtime and never hotlinks.
In `npm run dev`, each placeholder photo shows a small "Placeholder photo" label (hidden in production builds).

The images were downloaded once by `scripts/fetch-images.mjs`, which uses a curated list of
Pixabay image IDs and the `PIXABAY_API_KEY` environment variable (never stored in the project).

```bash
npm run images         # downloads only missing images (0 API calls if all present)
npm run images:force   # re-downloads everything
```

- **Swap a stock photo:** change its `pixabayId` in `scripts/fetch-images.mjs`, delete the old file
  from `public/images/` and its entry from `manifest.json`, then run `npm run images`.
- **Use your own photo:** overwrite the file in `public/images/` (landscape, at least 1280px wide),
  update `width`/`height`/`alt` in `manifest.json`, and set `"placeholder": false`.
- If the key is missing or Pixabay fails, the script falls back to neutral picsum.photos images and says so.
