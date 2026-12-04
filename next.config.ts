import type { NextConfig } from "next";

// next/image may only optimize remote images from this project's own
// Supabase Storage public buckets (the broker logo lives there -- see
// BROKER_LOGO_URL in lib/brokerage.ts). Derived from
// NEXT_PUBLIC_SUPABASE_URL so the project host isn't hardcoded; if that's
// unset or not a valid URL, no remote images are allowed at all.
function supabaseStoragePattern() {
  const raw = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!raw) return [];
  try {
    const url = new URL(raw);
    const protocol = url.protocol.replace(":", "");
    if (protocol !== "https" && protocol !== "http") return [];
    return [
      {
        protocol: protocol as "https" | "http",
        hostname: url.hostname,
        port: url.port,
        pathname: "/storage/v1/object/public/**",
      },
    ];
  } catch {
    return [];
  }
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: supabaseStoragePattern(),
  },
};

export default nextConfig;
