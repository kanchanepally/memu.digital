import type { NextConfig } from "next";

// Each world's demo is a folder of plain pages in /public: index.html and privacy.html.
// It shows at memu.digital/<folder> and at its own address.
// To add the next world, add one line here (the other steps are in README.md).
const worlds = [{ host: "care.memu.digital", folder: "care" }];

// The demos ask nothing of other sites except the questions form, and this policy holds them to that.
const demoPolicy = [
  {
    key: "Content-Security-Policy",
    value:
      "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; frame-src https://tally.so; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
  },
  { key: "Referrer-Policy", value: "no-referrer" },
  { key: "X-Content-Type-Options", value: "nosniff" },
];

// True only for a request that came in on this address. Next reads the value as a pattern, so the dots are escaped.
const onHost = (host: string) => [{ type: "host" as const, value: host.replace(/\./g, "\\.") }];

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      // Checked before pages and files, so on a demo's own address "/" and "/privacy" show the demo,
      // not the main site's pages of the same name.
      beforeFiles: worlds.flatMap(({ host, folder }) => [
        { source: "/", has: onHost(host), destination: `/${folder}/index.html` },
        { source: "/privacy", has: onHost(host), destination: `/${folder}/privacy.html` },
        { source: `/${folder}`, destination: `/${folder}/index.html` },
      ]),
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return worlds.flatMap(({ host, folder }) => [
      { source: `/${folder}`, headers: demoPolicy },
      { source: `/${folder}/:path*`, headers: demoPolicy },
      { source: "/", has: onHost(host), headers: demoPolicy },
      { source: "/privacy", has: onHost(host), headers: demoPolicy },
    ]);
  },
};

export default nextConfig;
