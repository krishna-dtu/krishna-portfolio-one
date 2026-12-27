# Krishna Joshi · Portfolio

This Next.js project serves the homepage and three project pages using React, TypeScript and Tailwind CSS. All illustrations, typefaces, screenshots and résumé files are local.

## Run the project

Use Node.js 22.13 or later. In the folder containing package.json, run

```sh
npm ci
npm run dev
```

Open the local address printed by Next.js, usually http://localhost:3000.

## Static hosting

Run `npm run build` to generate the site in `out/`. The download also includes a prebuilt copy in that folder. Upload its contents to the root of a static host that supports directory indexes. Keep the `_next/` folder.

To preview the prebuilt site on Windows with Python installed, run `py -m http.server 8080 --directory out` from the project root and open http://localhost:8080. On macOS or Linux use `python3` in place of `py`. Opening the HTML through the file manager skips the web server that resolves the asset and project URLs.

## Contact form

In the static site, **Open email draft** opens a visitor’s mail app with their message ready to send. The visitor can also copy the displayed address. The site stores no messages.

For optional server delivery, copy `.env.example` to `.env.local`. Set `RESEND_API_KEY` and a verified sender address in `CONTACT_FROM`. Set `CONTACT_ORIGIN` if you want to restrict requests to a specific origin. Keep these values on the server. Run `npm run build:server` followed by `npm start`. The server uses the contact API only when the mail settings are present at build time and runtime.

## Editing the site

| File | Contents |
| --- | --- |
| app/page.tsx | Introduction, about section, experience and contact |
| data/profile.ts | Contact links, dates, internship, skills and awards |
| data/projects.ts | Project notes, measurements, stack, demo and source links |
| components/Work.tsx | Project index and filters |
| app/work/[slug]/page.tsx | Project page template |
| app/globals.css | Colours, type, layout and breakpoints |
| app/controls.css | Forms, mobile navigation and dialogs |
| public/desk-oat.webp | Portrait illustration |
| public/work/prints.webp | Three project covers in one vertical strip |
| public/Krishna_Joshi_Resume.pdf | Document visitors download |
| public/resume-page.webp | Preview rendered from the same PDF |

After a résumé edit, replace the PDF and its matching preview, then update the PDF checksum in `tests/portfolio.test.ts`. Keep the preview dimensions in `components/SiteShell.tsx` in sync. Rebuild before deploying.

## Checks

Run `npm test` for the project and contact tests. Use `npm run typecheck` to check TypeScript. Run `npm run build` before deploying static changes.

The Ledger Copilot demo uses sample records and a mock assistant. Strata Dispatch simulates its vehicles and sensor data. GramAI is an academic prototype for human review.
