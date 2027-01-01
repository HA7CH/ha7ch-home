import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    // Some agent fetchers reject text/markdown. Keep the standard SKILL.md
    // URL and Markdown body, served as universally readable UTF-8 text.
    return [{ source: "/SKILL.md", headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }] }];
  },
  // The combined OG routes read local font/SVG files at runtime; bundle them
  // into each serverless function so production doesn't 500 on a missing file.
  outputFileTracingIncludes: {
    "/fde-camp/[[...path]]": ["./private/fde-camp-20260913/*.enc"],
    "/writing/[slug]/og-combined": ["./public/fonts/**", "./public/ha7ch.svg"],
    "/writing/[slug]/en/og-combined": ["./public/fonts/**", "./public/ha7ch.svg"],
    "/writing/[slug]/zh/og-combined": ["./public/fonts/**", "./public/ha7ch.svg"],
  },
  async redirects() {
    // The event system moved out to mee7 (the AI-bouncer event SaaS). Old URLs keep working
    // forever: landing pages, OG cards and pairing links all 301 to the new home.
    return [
      // Keep both language variants, Markdown exports and image URLs addressable.
      { source: "/writing", destination: "https://blog.ha7ch.com/", permanent: true },
      { source: "/writing/:path*", destination: "https://blog.ha7ch.com/writing/:path*", permanent: true },
      {
        source: "/event",
        destination: "https://mee7.ha7ch.com",
        permanent: true,
      },
      {
        source: "/event/:path*",
        destination: "https://mee7.ha7ch.com/e/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
