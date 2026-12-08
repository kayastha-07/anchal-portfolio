# Anchal Kumar Shrivastav’s portfolio

The portfolio uses React, TypeScript and Vite. The home page includes the project walkthrough, engineering dashboard and contact form. The hackathon awards also have a standalone page at `/achievements`.

## Local development

Install the locked dependencies with `npm ci`, then run `npm run dev`. Use `npx tsc --noEmit` to check the TypeScript sources. Build with `npm run build` and serve the resulting `dist` directory with `npm run preview`.

## Contact and deployment

Vercel serves the Vite build and runs `api/contact.ts` at `/api/contact`. To test the function locally with configured services, run `vercel dev` in a linked Vercel project. Vite’s dev and preview servers serve the frontend. The email link remains available when form verification is unavailable.

| Environment variable | Purpose |
| --- | --- |
| `VITE_RECAPTCHA_SITE_KEY` | Public reCAPTCHA v2 checkbox key at build time. The existing `RECAPTCHA_SITE_KEY` name is also supported. |
| `RECAPTCHA_SECRET_KEY` | Server-side verification for the matching reCAPTCHA key. |
| `SUPABASE_URL`, `SUPABASE_ANON_KEY` | Server-side access to the existing `contact_messages` table. The configured role needs insert access. |
| `EMAIL_USER`, `EMAIL_PASS` | Sending account and credentials for Gmail notifications. |

Register the deployed domain with the reCAPTCHA key and rebuild the frontend when the public key changes. Configure the remaining variables on the server. The form attempts both message storage and email notification.
