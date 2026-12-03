// Runs as `prebuild`, so both local `npm run build` and Vercel builds fail
// when a legally required static asset is missing, rather than shipping a
// site whose footer links to a 404.
//
// public/iabs.pdf: the completed TREC Information About Brokerage
// Services form. TREC requires the IABS link on the homepage of a
// license holder's website; the footer (site-wide, homepage included)
// and the welcome email link to it via IABS_URL in lib/brokerage.ts.
import { existsSync, openSync, readSync, closeSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const REQUIRED_PDFS = ['public/iabs.pdf'];

const errors = [];
for (const rel of REQUIRED_PDFS) {
  const abs = path.join(root, rel);
  if (!existsSync(abs)) {
    errors.push(`${rel} is missing`);
    continue;
  }
  const fd = openSync(abs, 'r');
  const header = Buffer.alloc(5);
  readSync(fd, header, 0, 5, 0);
  closeSync(fd);
  if (header.toString('latin1') !== '%PDF-') {
    errors.push(`${rel} exists but is not a PDF`);
  }
}

if (errors.length > 0) {
  console.error('check-required-assets: build blocked --');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
