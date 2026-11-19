# uptake-web

Uptakecentre landing page (Phase 1): one long-scroll page in Bangla and English, plus a registration form that emails each entry.

Stack: Next.js 16 (App Router, TypeScript), Tailwind CSS v4, Motion, Phosphor icons, nodemailer. Config and patterns adapted from `sondipon-consumer`.

## Run

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev                   # http://localhost:3000 -> redirects to /bn
```

## Where things live

| What | Where |
|---|---|
| All page text (Bangla / English) | `src/content/bn.ts`, `src/content/en.ts` |
| Phone, WhatsApp, Facebook, video ids | `.env.local` and `src/lib/site.ts` (`VIDEOS`) |
| Page sections | `src/components/sections/` |
| Registration form | `src/components/form/RegistrationForm.tsx`, API in `src/app/api/register/route.ts` |
| Colours, radii, fonts | `src/app/globals.css` (tokens at the top) |
| Original client draft content | `docs/draft-content.md` |

Routes: `/bn`, `/en`, `/bn/register`, `/en/register`. `/` redirects to `/bn`.

## Registration emails

Set `SMTP_*`, `MAIL_FROM` and `REGISTRATION_TO` in `.env.local`. Without `SMTP_HOST`, registrations are only printed in the server log (useful in development). The endpoint validates input, rate-limits to 5 submissions per 10 minutes per IP, and has a honeypot field against bots.

## Still placeholder (waiting on client)

- Logo (currently a "U" wordmark in `src/components/ui/BrandMark.tsx`)
- Phone / WhatsApp / Facebook (env)
- Sample class video and 2 teacher intro videos (YouTube ids in `src/lib/site.ts`)
- Teacher photos (initials shown for now, see `Teachers.tsx`)
- Schedule, fees, support-class frequency (static dummy values; portal later)
- Free PDF behaviour (currently asks on WhatsApp)
- Articles and footer resource links (go to home until pages exist)
