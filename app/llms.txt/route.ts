import { AGENT_LICENSE, BROKER_NAME } from '@/lib/brokerage';

// Generated (and prerendered at build time) rather than a static file in
// /public, so the brokerage name comes from lib/brokerage.ts like
// everywhere else. Content is otherwise unchanged from the former
// public/llms.txt.
export const dynamic = 'force-static';

const BODY = `# Enjoy Properties

> San Antonio, TX real estate practice run by Tyler Ashbaugh, a licensed Texas REALTOR® (TREC Lic. #${AGENT_LICENSE}) with ${BROKER_NAME}, and a software engineer of 22 years.

Enjoy Properties (enjoyproperties.us) helps buyers, sellers, renters, landlords, and real estate investors in San Antonio and the surrounding area. Tyler brings 22 years of software engineering rigor to real estate: clear numbers, honest projections, no hype.

## Pages

- [Home](https://www.enjoyproperties.us/): buying, selling, and renting entry points.
- [Invest](https://www.enjoyproperties.us/invest): investment property cash flow and cap rate calculator.
- [FAQ](https://www.enjoyproperties.us/faq): common questions about working with Tyler and the site.
- [Contact](https://www.enjoyproperties.us/contact): get in touch.

## About Tyler Ashbaugh

Licensed Texas REALTOR® with ${BROKER_NAME} (TREC Lic. #${AGENT_LICENSE}), serving San Antonio, TX and surrounding areas. 22 years of professional software engineering experience, applied to real estate analysis and client service.

## Contact

Phone: (210) 419-2016
Site: https://www.enjoyproperties.us
`;

export function GET() {
  return new Response(BODY, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
