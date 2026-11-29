<<<<<<< HEAD
# Hamsa Murthy Chess Coaching

A Next.js App Router site for online and Bangalore-based chess coaching. The editable marketing content lives in `src/config/siteConfig.ts`.

## Local development

1. Install dependencies with `pnpm install`.
2. Copy `.env.example` to `.env.local` and set the public site URL. Add the Resend values to enable email delivery; without them, booking requests are logged by the API route during development.
3. Start the development server with `pnpm dev` and open `http://localhost:3000`.
4. Check the production build with `pnpm build`.

## Main folders

- `app/`: App Router layout, homepage, contact API, sitemap, and robots routes.
- `src/config/`: site copy and editable coach, class, schedule, and contact details.
- `src/components/hero/`: responsive hero and procedural React Three Fiber chess scene.
- `src/components/sections/`: one component per landing-page section.
- `src/lib/`: shared contact form validation.
- `public/images/`: generated hero fallback artwork.

Replace every `[ADD ...]` and `[SAMPLE ...]` value in the site config before launch. Set `NEXT_PUBLIC_SITE_URL` to the final domain and configure the three Resend variables in local and Vercel environments.
=======
# HM-Chess
>>>>>>> a1dc98cec28276a0672dc1fb015ebe8a83b196c0
