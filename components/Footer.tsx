import Image from 'next/image';
import Link from 'next/link';
import { CONSUMER_PROTECTION_URL } from '@/lib/constants';
import {
  BROKER_LOGO_ALT,
  BROKER_LOGO_REVERSED_URL,
  BROKER_LOGO_URL,
  IABS_URL,
  brokerIdentificationLine,
} from '@/lib/brokerage';

// The footer background is dark (bg-ink), so it uses the reversed
// (white-text) logo. If only the standard dark-text logo is configured,
// it gets a light backing so it doesn't vanish into the background.
// Nothing renders while NEXT_PUBLIC_BROKER_LOGO_URL is unset.
const FOOTER_LOGO = BROKER_LOGO_URL
  ? BROKER_LOGO_REVERSED_URL
    ? { src: BROKER_LOGO_REVERSED_URL, className: 'h-10 w-auto' }
    : { src: BROKER_LOGO_URL, className: 'h-10 w-auto rounded bg-paper px-2 py-1' }
  : null;

function EqualHousingIcon() {
  return (
    <svg
      viewBox="0 0 36 36"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className="shrink-0 text-paper/70"
    >
      <circle cx="18" cy="18" r="16.5" />
      <path d="M9 17 L18 9 L27 17" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11.5 15.5 V26 H24.5 V15.5" strokeLinejoin="round" />
      <path d="M16 26 V20 H20 V26" strokeLinejoin="round" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div>
          <p className="font-display text-lg font-semibold">Enjoy Properties</p>
          <p className="mt-2 text-sm text-paper/70">
            San Antonio real estate — buying, selling, and leasing, backed by real market data.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-paper/50">Explore</p>
          <ul className="mt-3 space-y-2 text-sm text-paper/80">
            <li><Link href="/#buy" className="hover:text-gold">Buy</Link></li>
            <li><Link href="/#rent" className="hover:text-gold">Rent</Link></li>
            <li><Link href="/#list-rental" className="hover:text-gold">List a Rental</Link></li>
            <li><Link href="/invest" className="hover:text-gold">Invest</Link></li>
            <li><Link href="/faq" className="hover:text-gold">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-paper/50">Contact</p>
          <p className="mt-3 text-sm text-paper/80">
            <a href="tel:+12104192016" className="hover:text-gold">210-419-2016</a>
          </p>
        </div>
      </div>
      <div className="border-t border-paper/10 px-4 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-center sm:flex-row sm:justify-center sm:text-left">
          {/* The identification line stays a single run of text, so agent
              and broker names always share the same size and weight (TREC
              §535.155); the logo is in addition to it. Rendered 40px tall
              with width auto, so the browser keeps the hosted file's own
              aspect ratio -- width/height below only reserve layout space
              and pick the srcset size. */}
          {FOOTER_LOGO && (
            <Image
              src={FOOTER_LOGO.src}
              alt={BROKER_LOGO_ALT}
              width={160}
              height={40}
              className={FOOTER_LOGO.className}
            />
          )}
          <p className="text-sm font-medium text-paper/90">{brokerIdentificationLine()}</p>
        </div>
        <div className="mt-2 flex flex-col items-center gap-1 text-center text-xs text-paper/60">
          <a
            href={IABS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gold"
          >
            Texas Real Estate Commission Information About Brokerage Services
          </a>
          <a
            href={CONSUMER_PROTECTION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gold"
          >
            Texas Real Estate Commission Consumer Protection Notice
          </a>
        </div>
        <div className="mt-3 flex flex-col items-center justify-center gap-1.5 text-center sm:flex-row sm:gap-2">
          <EqualHousingIcon />
          <p className="text-xs text-paper/60">
            Tyler Ashbaugh is committed to compliance with all federal, state, and local fair
            housing laws. Equal Housing Opportunity.
          </p>
        </div>
        <p className="mt-4 text-center text-xs text-paper/60">
          <Link href="/privacy" className="underline hover:text-gold">Privacy Policy</Link>
          {' · '}
          <Link href="/terms" className="underline hover:text-gold">Terms and Conditions</Link>
        </p>
        <p className="mt-4 text-center text-xs text-paper/40">
          © {new Date().getFullYear()} Enjoy Properties.
        </p>
      </div>
    </footer>
  );
}
