# Deployment

Pushing to `main` deploys to production once Workers Builds is connected.

| What | Value |
| --- | --- |
| Repo | `sprywebtech-dev/lejeunejustice-site` |
| Worker | `lejeunejustice` (review: https://lejeunejustice.sprywebtech.workers.dev/) |
| D1 | `lejeunejustice-leads` (created 2026-12-28) |
| Secrets | `BREVO_API_KEY`, `FORM_RECIPIENTS`, and `TURNSTILE_SECRET` at go-live |

## Go-live notes

- **DNS:** `lejeunejustice` is an A record to the old WordPress server (131.186.0.120) in the theblancolawfirm.com zone. Delete it,
  then add `lejeunejustice.theblancolawfirm.com` as the Worker's custom domain. Keep the old hosting until the new site is checked.
- **Email:** sent from `noreply@theblancolawfirm.com`, a domain already authenticated in Brevo for the main site.
- **Turnstile:** set `TURNSTILE_SITEKEY` in `src/data/site.ts` and `TURNSTILE_HOSTNAMES` to `lejeunejustice.theblancolawfirm.com` in
  `wrangler.jsonc`, and add the `TURNSTILE_SECRET` secret. The main site's widget may be reused: check that it accepts the subdomain.
- **Google Analytics:** the main site's Zaraz setup (G-1FQG9R7NHD) covers the whole zone. The site already loads Zaraz.
- **Search Console:** a Domain property for theblancolawfirm.com covers this subdomain. Otherwise put an HTML-tag value in
  `src/components/seo/Analytics.astro`. Submit `/sitemap-index.xml`.
