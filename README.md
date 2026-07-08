# Umama Wahab — Personal Portfolio v2

Dark Obsidian + Satin Gold edition. Built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## ✉️ Setting Up Contact Form (Formspree)

The contact form sends messages directly to your email via Formspree:

1. Go to [formspree.io](https://formspree.io) and sign up (free)
2. Click **New Form** → give it a name → confirm your email
3. Copy the endpoint — looks like `https://formspree.io/f/xyzabc`
4. Open `src/components/sections/Contact.tsx`
5. Replace `YOUR_FORM_ID` in this line:
   ```
   const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";
   ```
6. Done — messages now land in **umamawahab412@gmail.com**

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── sections/    ← Navbar, Hero, About, Education, Skills,
│   │                   Projects, Experience, Achievements, Contact, Footer
│   └── ui/          ← GlassCard, SectionHeading, ScrollProgress,
│                       BackgroundOrbs, ParticleCanvas, LoadingScreen
├── lib/
│   ├── data.ts      ← All portfolio content lives here
│   └── utils.ts
└── types/index.ts
```

## 🎨 Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| Background | `#121212` | Page background |
| Surface/Card | `#1A1A1A` | Glass cards |
| Text Primary | `#F5F5F7` | Headings, body |
| Text Secondary | `#A1A1AA` | Subtext, labels |
| Accent Gold | `#D4AF37` | CTAs, highlights, links |

## 🌐 Deploy to Vercel

```bash
npx vercel
```
Or connect your GitHub repo at [vercel.com](https://vercel.com) — zero config needed.
