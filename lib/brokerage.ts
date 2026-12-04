// Single source of truth for the sponsoring brokerage. Every place on the
// site, in email/SMS templates, and in metadata that names the broker
// imports from here, so a future brokerage change is a one-file edit
// (plus README.md, which can't import).
//
// Values match TREC's license record exactly.

export const AGENT_NAME = 'Tyler Ashbaugh';
export const AGENT_LICENSE = '833862-SA';

export const BROKER_NAME = 'JBGoodwin Realtors, Inc.';
export const BROKER_SHORT_NAME = 'JBGoodwin';

// Stored for reference only -- deliberately not displayed anywhere on
// the site.
export const BROKER_LICENSE = '401735-BB';

// The brokerage's public office -- used as the JSON-LD `address` (see
// lib/structured-data.ts). Not a personal address.
export const BROKER_OFFICE_ADDRESS = {
  streetAddress: '607 E. Sonterra Blvd, Suite 108',
  addressLocality: 'San Antonio',
  addressRegion: 'TX',
  postalCode: '78258',
  addressCountry: 'US',
} as const;

// Broker logos are hosted outside this repo (Supabase Storage public
// bucket) and never committed. Standard = dark text, for light
// backgrounds; reversed = white text on transparent, for dark
// backgrounds. NEXT_PUBLIC_* values are inlined at build time, so a
// change needs a redeploy. The host must match images.remotePatterns in
// next.config.ts. While unset, no logo renders anywhere.
export const BROKER_LOGO_URL = process.env.NEXT_PUBLIC_BROKER_LOGO_URL || null;
export const BROKER_LOGO_REVERSED_URL = process.env.NEXT_PUBLIC_BROKER_LOGO_REVERSED_URL || null;
export const BROKER_LOGO_ALT = 'JB Goodwin REALTORS';

// Pending: set once the new IDX search site is live. The header's
// "Search Homes" link renders only when this is set AND
// NEXT_PUBLIC_SHOW_IDX is "true" (see SHOW_IDX below).
export const IDX_SEARCH_URL: string | null = null;

// Completed TREC IABS form for this brokerage, served from /public.
// Site-relative, so absolute contexts (email) must prefix SITE_URL.
// `npm run build` fails if the file is missing -- see
// scripts/check-required-assets.mjs.
export const IABS_URL = '/iabs.pdf';

export const SHOW_IDX = process.env.NEXT_PUBLIC_SHOW_IDX === 'true' && IDX_SEARCH_URL !== null;

export function brokerIdentificationLine(): string {
  return `${AGENT_NAME}, REALTOR® | ${BROKER_NAME} | TREC Lic. #${AGENT_LICENSE}`;
}

// For SMS copy where the broker name ends a sentence: avoids a doubled
// period when the name itself ends in one ("Inc.").
export function brokerNameEndingSentence(): string {
  return BROKER_NAME.endsWith('.') ? BROKER_NAME : `${BROKER_NAME}.`;
}
