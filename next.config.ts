import type { NextConfig } from "next";

// next/image may only optimize remote images from the exact host and
// folder each broker logo is served from (see BROKER_LOGO_URL in
// lib/brokerage.ts). Derived from the logo URLs themselves rather than
// NEXT_PUBLIC_SUPABASE_URL: the logos live in the production Supabase
// Storage bucket, while Preview deployments point NEXT_PUBLIC_SUPABASE_URL
// at a different project -- a pattern built from that would block the
// logo in Preview. If neither logo var is set (or neither parses), no
// remote images are allowed at all.
const LOGO_URL_VARS = [
  process.env.NEXT_PUBLIC_BROKER_LOGO_URL,
  process.env.NEXT_PUBLIC_BROKER_LOGO_REVERSED_URL,
];

type RemotePattern = {
  protocol: "https";
  hostname: string;
  port: string;
  pathname: string;
};

function logoRemotePatterns(): RemotePattern[] {
  const patterns = new Map<string, RemotePattern>();
  for (const raw of LOGO_URL_VARS) {
    if (!raw) continue;
    let url: URL;
    try {
      url = new URL(raw);
    } catch {
      continue;
    }
    // Scoped to the folder holding the file -- for a Supabase public
    // object URL that's the bucket (or a folder within it), e.g.
    // /storage/v1/object/public/<bucket>/** -- not the whole host.
    const folder = url.pathname.slice(0, url.pathname.lastIndexOf("/"));
    const pattern: RemotePattern = {
      protocol: "https",
      hostname: url.hostname,
      port: url.port,
      pathname: `${folder}/**`,
    };
    patterns.set(`${pattern.hostname}:${pattern.port}${pattern.pathname}`, pattern);
  }
  return [...patterns.values()];
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: logoRemotePatterns(),
  },
};

export default nextConfig;
