# memu.digital

The public site. A Next.js app (`app/`) plus the care demo, which is plain pages in `public/care/`.

## The front page and the care demo

**The front page** is `app/page.tsx`, a page of the app like the others. It has the same menu, footer, fonts and light and dark themes as every other page.

- Its working parts are three small components: `components/HandOver.tsx` (the phone screen: it opens on All my worlds, then plays one day of six things handed over by itself, and you can pick any one of the six; the pictures are in `components/HandOverPictures.tsx`), `components/ModelSwitch.tsx` and `components/WhatWasSent.tsx`.
- Its own styles are in `app/home.css`. Everything else comes from `app/globals.css`.
- The family and every detail on it are made up.

**The care demo** is `public/care/index.html`. Its privacy note is `public/care/privacy.html`.

- It answers at two addresses: `memu.digital/care` and `care.memu.digital`. On `care.memu.digital`, `/` is the demo and `/privacy` is its privacy note. `next.config.ts` does this.
- It uses the fonts in `public/fonts/` and asks nothing of any other site. `next.config.ts` sets a policy that holds it to that (the only outside thing allowed is the Tally questions form).
- Links to the demo are plain `<a>` links, not `<Link>`, because it is a plain file.

### Adding a world's demo

Each world's demo has its own address (`care.memu.digital` now, `home.memu.digital` and others later), all from this one codebase.

1. Add the folder under `public/`, with an `index.html` and a `privacy.html` (for example `public/home/`).
2. Add one entry to the `worlds` list in `next.config.ts` (for example `{ host: "home.memu.digital", folder: "home" }`). The rewrites and the policy are built from that list.
3. Add the address to the Vercel project.
4. Add the DNS record Vercel asks for.

`care.memu.digital` itself needs steps 3 and 4 before it answers.

**Still to fill:** `FORM_ID` in `public/care/index.html` is the Tally form for the demo's questions (the questions are in `memu-platform/sites/care/survey.txt`; the form needs one hidden field named `reached`). Until it is filled, the demo's last step offers the early-access form instead.

**Where the pages come from:** the care demo's working copy is `memu-platform/sites/care/`. The copy here differs only in addresses (fonts, links between pages) and the last step's fallback. The front page began as `memu-platform/sites/home/`; its words now live in `app/page.tsx` and the components above.

**Building where Google Fonts cannot be reached:** `app/layout.tsx` fetches fonts at build time. Vercel can; a closed network cannot.

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
