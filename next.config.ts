import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // The original Vercel address still served a full copy of the site, so
  // Google saw two sites and split the credit. Send it to the real domain.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "greenline-steel.vercel.app" }],
        destination: "https://www.greenlinelawncarellc.com/:path*",
        permanent: true,
      },
      // Edging is part of every mowing visit, so its page was folded into
      // the lawn mowing page.
      {
        source: "/services/edging-and-trimming",
        destination: "/services/mowing",
        permanent: true,
      },
      // City pages for areas outside the real Hayward-centered routes were
      // retired. Send anyone with an old link to the service areas page.
      ...["berkeley", "alameda", "richmond", "el-cerrito"].map((city) => ({
        source: `/areas/${city}`,
        destination: "/areas",
        permanent: true,
      })),
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
