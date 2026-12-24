import type { NextConfig } from "next";

// The front page and the care demo are plain pages in /public, each one file.
// They ask nothing of other sites except the questions form, and this policy holds them to that.
const plainPagePolicy = [
  {
    key: "Content-Security-Policy",
    value:
      "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; frame-src https://tally.so; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
  },
  { key: "Referrer-Policy", value: "no-referrer" },
  { key: "X-Content-Type-Options", value: "nosniff" },
];

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      // Checked before pages and files, so these two addresses show the plain pages.
      // To bring back the earlier front page (app/page.tsx), delete the first line.
      beforeFiles: [
        { source: "/", destination: "/home.html" },
        { source: "/care", destination: "/care/index.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [
      { source: "/", headers: plainPagePolicy },
      { source: "/home.html", headers: plainPagePolicy },
      { source: "/care", headers: plainPagePolicy },
      { source: "/care/:path*", headers: plainPagePolicy },
    ];
  },
};

export default nextConfig;
