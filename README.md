# luisj.me

Personal portfolio and engineering leadership site for **Luis J Palomo Fleming**.

Live at [luisj.me](https://luisj.me) (also available at [luisjme-site.web.app](https://luisjme-site.web.app)).

## Tech Stack

- **Framework:** React 19 + TypeScript 5.9
- **Build:** Vite 8 with Oxc parser
- **Styling:** Tailwind CSS 4 + DaisyUI 5
- **Animations:** Motion (Framer Motion) — parallax, scroll reveals, mouse-tracking glow effects
- **Hosting:** Firebase Hosting with custom domain via Cloudflare DNS, deployed by GitHub Actions

## Getting Started

```bash
npm install
npm run dev          # local dev server at http://localhost:5173
npm run build        # production build to dist/
npm run preview      # preview production build locally
```

## Project Structure

```
src/
├── App.tsx                  # Root layout — assembles all sections
├── main.tsx                 # React entry point
├── index.css                # Tailwind config, theme variables, custom utilities
├── data/
│   ├── articles.ts          # LinkedIn article metadata
│   ├── experience.ts        # Work history entries
│   ├── projects.ts          # Side project entries
│   └── stats.ts             # Nav links, hero stats, tech stack list
└── components/
    ├── Navbar.tsx            # Fixed nav with mobile menu + scroll blur
    ├── Hero.tsx              # Parallax hero, portrait, stats, CTAs
    ├── About.tsx             # Bio + tech stack tags
    ├── Experience.tsx        # Timeline with company cards
    ├── Projects.tsx          # Project card grid
    ├── Articles.tsx          # Article list from LinkedIn
    ├── Contact.tsx           # CTA + contact links
    ├── Footer.tsx            # Copyright + social icons
    └── ui/
        ├── GlowCard.tsx      # Mouse-tracking radial glow card
        ├── SectionLabel.tsx   # `// Label` styled section header
        ├── Icons.tsx          # GitHub, LinkedIn, Download, Mail SVG icons
        └── animations.ts     # Shared fadeUp / stagger motion presets

scripts/
├── sync-linkedin-articles.mjs   # Fetch article metadata from LinkedIn URLs
└── generate-assets.py            # Generate favicons and OG image from portrait

public/
├── company-logos/                # Employer logos for experience section
├── luis-portrait.jpg             # Portrait photo
├── Luis_Palomo_Fleming_CV_public.pdf
└── favicon.*, og-image.jpg       # Generated assets
```

## Deployment

The site is deployed to Firebase Hosting (project and site `luisjme-site`). The custom domain `luisj.me` is managed through Cloudflare DNS (DNS-only mode, no proxy) pointing to Firebase's IP.

Every push to `main` builds the site and deploys it automatically with GitHub Actions (`.github/workflows/deploy.yml`). Pull requests only run the lint and build check. You can also re-run a deploy from the Actions tab (**Run workflow**).

The workflow authenticates to Google Cloud with keyless Workload Identity Federation, so no keys or secrets are stored in the repository:

- Workload Identity Pool `github-actions` / provider `github-luisjme-web`, limited to this repository's `main` branch.
- Service account `github-deployer@luisjme-site.iam.gserviceaccount.com` with `roles/firebasehosting.admin` and `roles/serviceusage.serviceUsageConsumer`.

Manual deploy (needs `firebase login` first):

```bash
npm run build
firebase deploy --only hosting
```

## Scripts

### Sync LinkedIn Articles

Fetches metadata (title, description, date) from a LinkedIn article URL and prints a TypeScript object ready to paste into `src/data/articles.ts`.

```bash
npm run sync:articles -- <linkedin-article-url>
```

### Generate Assets

Generates favicon PNGs (32, 192, 180) and OG image from the portrait photo.

```bash
python3 scripts/generate-assets.py
```

## License

MIT
