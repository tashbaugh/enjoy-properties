import { SITE_URL, SITE_NAME } from '@/lib/constants';
import { AGENT_LICENSE, AGENT_NAME, BROKER_NAME, BROKER_OFFICE_ADDRESS } from '@/lib/brokerage';

// Validated against the live schema.org type definitions (RealEstateAgent,
// its LocalBusiness/Organization/Thing ancestors, areaServed,
// EducationalOccupationalCredential, WebSite, BreadcrumbList/ListItem,
// PostalAddress) and against Google's own Search Central docs for
// LocalBusiness and Breadcrumb rich results.
//
// `address` is the sponsoring brokerage's public office (the business
// location Tyler operates from as a sponsored agent; see
// BROKER_OFFICE_ADDRESS in lib/brokerage.ts), not a personal address --
// required alongside `name` per Google's LocalBusiness guidance, and
// placed on RealEstateAgent itself (not nested under parentOrganization)
// since that's the LocalBusiness-typed entity Google's parser evaluates.
export function realEstateAgentJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: AGENT_NAME,
    url: SITE_URL,
    image: `${SITE_URL}/tyler-headshot.jpg`,
    telephone: '+1-210-419-2016',
    areaServed: 'San Antonio, TX and surrounding areas',
    address: {
      '@type': 'PostalAddress',
      ...BROKER_OFFICE_ADDRESS,
    },
    parentOrganization: {
      '@type': 'Organization',
      name: BROKER_NAME,
    },
    // Ordered by entity weight: industry directory, then social. Add the
    // current brokerage's agent-profile URL (and a Google Business Profile
    // link, if one is confirmed to be Tyler's own) ahead of these once
    // available.
    sameAs: [
      'https://www.realtor.com/realestateagents/67ed1a765c4dd52b64252b2e',
      'https://www.facebook.com/tylerashbaughrealtor/',
      'https://www.instagram.com/tylerashbaughrealtor/',
      'https://www.linkedin.com/in/tylerashbaugh',
    ],
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'license',
      name: 'Texas Real Estate Commission Sales Agent License',
      identifier: AGENT_LICENSE,
      recognizedBy: {
        '@type': 'GovernmentOrganization',
        name: 'Texas Real Estate Commission',
      },
    },
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
  };
}

// Google's documented BreadcrumbList shape specifically (position/name/item
// as a flat URL string on each ListItem), not schema.org's own alternate
// nested-item example -- both validate against schema.org's vocabulary, but
// only the flat form matches what Google's rich-result parser expects.
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      // path === '/' needs special-casing: SITE_URL + '/' would resolve
      // to ".../us/", a trailing slash that doesn't byte-match the
      // canonical homepage URL used everywhere else (".../us", no
      // trailing slash) -- same page either way, but not worth the
      // inconsistency.
      item: item.path === '/' ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

// Google's documented FAQPage shape (mainEntity -> Question ->
// acceptedAnswer -> Answer). The items passed in must match what's
// actually rendered visibly on the page -- Google's guidelines require
// FAQPage structured data to reflect real, visible on-page content, not
// hidden/supplementary text.
export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
