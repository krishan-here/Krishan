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

## Connect the contact form

Create `.env.local` from `.env.example` and add your Web3Forms access key:

```bash
VITE_WEB3FORMS_ACCESS_KEY=your-web3forms-access-key
```

For deployment, add the same variable to your hosting provider's environment
settings. Configure the access key in Web3Forms to allow
`https://krishan-code.vercel.app`.

The form sends the visitor's name, email, and project details to Web3Forms.
It includes a honeypot field for basic spam protection. If the access key is
missing, the form falls back to preparing a `mailto:` message.

## Deploy

Deploy the `dist/` directory to Vercel, Netlify, Render Static Site, GitHub
Pages, or another static host. For Vercel or Netlify, use `npm run build`
as the build command and `dist` as the output directory.

The production metadata in `index.html` is configured for
`https://krishan-code.vercel.app/`. Update it if the domain changes.
