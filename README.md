# portfolio

Personal portfolio for [@uniStark](https://github.com/uniStark) — an original mission-control experience with immersive storytelling, real project visuals, and a cinematic dark interface. Designed for `portfolio-unistark.vercel.app` (or your custom domain).

[Live site](https://portfolio-unistark.vercel.app) · [Author](https://x.com/0xuniStark)

## ✨ Highlights

- **Immersive mission hero** — original orbital artwork, telemetry, and focused CTAs.
- **Chapter storytelling** — mission, selected builds, telemetry, principles, and contact.
- **Real project visuals** — local, owned assets with no third-party media hotlinks.
- **Responsive navigation** — desktop command bar and accessible mobile menu.
- **Geist Sans + Geist Mono** — editorial headlines with technical metadata.
- **Reduced-motion support** — motion remains optional, content remains available.

## 🛠 Stack

- Next.js 14 (App Router) · React 18 · TypeScript
- Tailwind CSS v3
- [Geist](https://vercel.com/font) — Sans + Mono
- [Framer Motion](https://www.framer.com/motion/) for entrance animation

## 🚀 Local development

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

### Docker

```bash
docker compose up --build
```

The production container is exposed at http://localhost:3000.

## 📦 Build

```bash
npm run build
npm start
```

## ☁️ Deploy to Vercel

### Via CLI

```bash
npm i -g vercel
vercel link
vercel --prod
```

### Via GitHub + Vercel UI

```bash
gh repo create portfolio --public --source=. --remote=origin --push
```

Then go to https://vercel.com/new, import the repo, click **Deploy**. No env vars required.

## 🎨 Customize

Edit these files for content:

| File | What to change |
|---|---|
| `lib/projects.ts` | Featured project list (5 entries) |
| `components/Hero.tsx` | Headline, blurb, coordinates, and primary CTAs |
| `components/MissionStatement.tsx` | Mission statement and positioning |
| `components/About.tsx` | Operating principles and prose |
| `components/Contact.tsx` | Channels (email / X / GitHub / etc.) |
| `tailwind.config.ts` | Colors and fonts (default accent: `#7CE0D3`) |
| `app/layout.tsx` | Page title, OG image, theme color |

## 🗂 Project structure

```
portfolio/
├── app/
│   ├── globals.css          # Tailwind + film-grain utility
│   ├── layout.tsx           # Geist font wiring, metadata
│   └── page.tsx             # Composes the sections
├── components/
│   ├── Nav.tsx              # Sticky glass nav
│   ├── Hero.tsx             # Immersive mission hero
│   ├── MissionStatement.tsx # Positioning statement
│   ├── FeaturedProjects.tsx # Editorial work list
│   ├── BuildTelemetry.tsx   # Project telemetry cards
│   ├── About.tsx            # Principles + prose
│   ├── Contact.tsx          # 4-channel grid
│   └── Footer.tsx           # © + status pulse
├── lib/
│   └── projects.ts          # Project data (single source of truth)
├── public/
│   └── favicon.svg          # Black square + teal dot
├── tailwind.config.ts       # Tokens, animations
└── package.json
```

## 📄 License

MIT — feel free to fork and rebrand for yourself.
