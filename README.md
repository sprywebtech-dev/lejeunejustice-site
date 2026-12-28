# Camp Lejeune Justice Center

Astro site for lejeunejustice.theblancolawfirm.com (The Blanco Law Firm), hosted on Cloudflare Workers.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server (form submissions are simulated) |
| `npm run preview:worker` | Build and run with the real form handler on http://localhost:8788 |
| `npm run build` | Build to `dist/` |
| `npm run db:migrate:local` / `db:migrate` | Create the leads table locally / in production |
| `npm run leads` | Show the last 20 leads |

## Editing

- **Phone, email, address, menu, footer points, chatbot account:** `src/data/site.ts`
- **FAQ:** `src/data/faqs.ts` (the FAQ schema uses the same text)
- **Pages:** `src/pages/`
- **"If So, You May Already Qualify" band:** `src/components/sections/QualifyBand.astro`
- **Colors, fonts, buttons, form styles:** `src/styles/global.css`
- **Form fields:** `src/data/forms.ts`. A new field also needs `FIELD_LABELS`, `REQUIRED` and the INSERT in `worker/index.js`, and a D1 migration.

Deployment and go-live: `docs/DEPLOYMENT.md`.
