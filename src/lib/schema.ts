import { SITE } from '../data/site';
import type { Faq } from '../data/faqs';

/** The firm is described once, on its main site; the same @id ties this site to it. */
const businessId = `${SITE.firmUrl}#business`;
const websiteId = `${SITE.url}/#website`;

const business = {
  '@type': 'LegalService',
  '@id': businessId,
  name: SITE.firmName,
  legalName: SITE.legalName,
  url: SITE.firmUrl,
  logo: `${SITE.url}/icon-512.png`,
  image: `${SITE.url}/og-image.jpg`,
  telephone: '+1-661-810-2027',
  faxNumber: '+1-888-611-2060',
  email: SITE.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.street,
    addressLocality: SITE.city,
    addressRegion: SITE.region,
    postalCode: SITE.postalCode,
    addressCountry: 'US',
  },
  knowsAbout: ['Camp Lejeune Justice Act', 'Camp Lejeune water contamination'],
};

type Options = { title: string; description: string; url: string; crumb?: string; faqs?: Faq[] };

export function pageGraph({ title, description, url, crumb, faqs }: Options) {
  const graph: Record<string, unknown>[] = [
    business,
    { '@type': 'WebSite', '@id': websiteId, url: `${SITE.url}/`, name: SITE.name, inLanguage: 'en-US', publisher: { '@id': businessId } },
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, inLanguage: 'en-US', isPartOf: { '@id': websiteId }, about: { '@id': businessId } },
  ];
  if (crumb) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
        { '@type': 'ListItem', position: 2, name: crumb, item: url },
      ],
    });
  }
  if (faqs) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
