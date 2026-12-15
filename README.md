# Work Portfolio

A responsive single-page portfolio for a web developer, built with React,
Vite, and TypeScript.

## Install and run

```bash
npm install
npm run dev
```

The development server prints the local URL in the terminal.

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Update portfolio content

Edit `src/data/portfolio.ts`. It contains:

- Personal brand, email, location, availability, and social URLs
- Navigation items
- Rotating hero phrases
- Services
- Projects and project links
- Skills
- Process steps
- Experience

Project technology lists should only contain confirmed technologies. The
current project entries deliberately show pending notes when repository
details are not confirmed.

The `personal.contactEndpoint` value is empty by default. With no endpoint,
the contact form validates the fields, prepares a `mailto:` message, and
shows a clear status. It does not claim to send a message to a server.

## Connect the contact form

Set `personal.contactEndpoint` to an HTTPS form endpoint that accepts JSON.
The form sends:

```json
{
  "name": "Name",
  "email": "email@example.com",
  "details": "Project details"
}
```

The endpoint should return a successful HTTP response. For a service such
as Formspree, use its JSON endpoint and configure allowed recipients in that
service. The form includes a honeypot field for basic spam protection.

## Deploy

Deploy the `dist/` directory to Vercel, Netlify, Render Static Site, GitHub
Pages, or another static host. For Vercel or Netlify, use `npm run build`
as the build command and `dist` as the output directory.

Replace `public/favicon.svg` and `public/og-image-placeholder.svg` with
final brand assets when supplied. Update the Open Graph image URL and page
title in `index.html` as part of final brand setup.
