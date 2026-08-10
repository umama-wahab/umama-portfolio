# Umama Wahab — Portfolio

A personal portfolio built to showcase my work, experience, education, and projects as a Software Engineering student.

The site features a warm editorial visual system, responsive layouts, individual project case studies, and subtle motion designed to keep the interface clean and focused.



---

## Tech Stack

* **Next.js 14** — App Router & static export
* **React 18**
* **TypeScript**
* **Tailwind CSS**
* **Framer Motion**
* **Vercel** — deployment

---

## What's Included

* Personal introduction and profile
* About & skills
* Work experience
* Education
* Selected projects
* Individual project case studies
* Resume
* Contact information
* Responsive design
* Subtle fade-in animations
* Static-site generation

---

## Projects

The portfolio includes case studies for my selected projects, covering areas such as:

* Full-stack web applications
* E-commerce interfaces
* UI/UX projects
* Social platforms
* Interactive web experiences

Project information is maintained in:

```text
lib/projects.ts
```

---

## Project Structure

```text
portfolio-next/
├── app/
│   ├── projects/
│   │   └── [slug]/
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Education.tsx
│   ├── Experience.tsx
│   ├── Hero.tsx
│   ├── Projects.tsx
│   └── Footer.tsx
│
├── lib/
│   └── projects.ts
│
├── public/
│   ├── assets/
│   └── projects/
│
├── .github/
│   └── workflows/
│
├── package.json
└── README.md
```

---

## Running Locally

Clone the repository:

```bash
git clone https://github.com/umama-wahab/umama-portfolio.git
cd umama-portfolio
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## Production Build

Create a production build with:

```bash
npm run build
```

The project is configured for static export and can be deployed to platforms such as Vercel, Netlify, or GitHub Pages.

---

## Updating Content

Most portfolio content can be updated without changing the overall design.

| Content              | Location                       |
| -------------------- | ------------------------------ |
| Hero                 | `components/Hero.tsx`          |
| About & skills       | `components/About.tsx`         |
| Experience           | `components/Experience.tsx`    |
| Education            | `components/Education.tsx`     |
| Projects             | `lib/projects.ts`              |
| Contact              | `components/Contact.tsx`       |
| Footer               | `components/Footer.tsx`        |
| Site metadata        | `app/layout.tsx`               |
| Project case studies | `app/projects/[slug]/page.tsx` |
| Resume               | `public/assets/`               |

---

## Design

The visual direction is based on a warm editorial palette with:

* Bone white
* Oat beige
* Terracotta
* Sage
* Dark ink tones

Typography combines **Fraunces** with **IBM Plex Sans/Mono**, with restrained motion and minimal visual distractions.

---

## Deployment

The portfolio is deployed through **Vercel** and can also be exported as a static site.

Every update pushed to the `main` branch can be connected to an automatic deployment workflow.

---

## About

**Umama Wahab**
Software Engineering Student · NUST

Interested in building thoughtful interfaces and the systems that power them.

* GitHub: [@umama-wahab](https://github.com/umama-wahab)


---

