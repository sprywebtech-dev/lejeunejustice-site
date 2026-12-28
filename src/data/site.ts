/** Business details used in the header, footer, contact page, schema and forms. Change them here only. */
export const SITE = {
  url: 'https://lejeunejustice.theblancolawfirm.com',
  domain: 'lejeunejustice.theblancolawfirm.com',
  name: 'Camp Lejeune Justice Center',
  firmName: 'The Blanco Law Firm',
  legalName: 'The Blanco Law Firm, PC',
  firmUrl: 'https://theblancolawfirm.com/',
  firmDomain: 'theblancolawfirm.com',
  phone: '661-810-2027',
  phoneHref: 'tel:+16618102027',
  fax: '888-611-2060',
  email: 'ablanco@theblancolawfirm.com',
  street: '535 N. Brand Boulevard, Suite 700',
  city: 'Glendale',
  region: 'CA',
  postalCode: '91203',
} as const;

export const NAV = [
  { label: 'Camp Lejeune Water Lawsuit', href: '/' },
  { label: 'Why Choose Us', href: '/why-choose-us/' },
  { label: 'Water Contamination History', href: '/water-contamination-history/' },
  { label: 'FAQs', href: '/frequently-asked-questions/' },
] as const;

/** Shown on the Why Choose Us page and in the footer. */
export const STRENGTHS = [
  'Primary Focus is Camp Lejeune Justice Act Cases',
  'Record Setting Verdicts in Multiple States',
  'Over $500M in Compensation Claims Nationally',
  'Developed the Strategies Used by Firms Across the Nation',
] as const;

/** SimplyConvert chatbot account. Empty = no chatbot. */
export const SIMPLYCONVERT_HASH = 'e415608a2cb387ba2993617417754a9a';

/** Cloudflare Turnstile site key. Empty = off; set it at go-live (docs/DEPLOYMENT.md). */
export const TURNSTILE_SITEKEY = '0x4AAAAAAG_76lyXPcE9KknJ';
