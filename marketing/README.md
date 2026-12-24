# memu.digital

The public site. A Next.js app (`app/`) plus two plain pages in `public/`.

## The front page and the care demo

- `/` shows `public/home.html`: the front page, one file, no build step.
- `/care` shows `public/care/index.html`: the care demo. Its privacy note is `public/care/privacy.html`.
- Both use the fonts in `public/fonts/` and ask nothing of any other site. `next.config.ts` sends the two addresses to these files and sets a policy that holds them to that (the only outside thing allowed is the Tally questions form).
- The earlier front page is still in `app/page.tsx`. To bring it back, delete the first rewrite in `next.config.ts`.
- Links to these two pages are plain `<a>` links, not `<Link>`, because they are plain files.

**Still to fill:** `FORM_ID` in `public/care/index.html` is the Tally form for the demo's questions (the questions are in `memu-platform/sites/care/survey.txt`; the form needs one hidden field named `reached`). Until it is filled, the demo's last step offers the early-access form instead.

**Where the pages come from:** the working copies are `memu-platform/sites/home/` and `memu-platform/sites/care/`. The copies here differ only in addresses (fonts, links between pages) and the last step's fallback.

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
