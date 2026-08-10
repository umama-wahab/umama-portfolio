export type Project = {
  slug: string;
  number: string;
  name: string;
  category: string;
  oneLiner: string;
  tags: string[];
  live: string;
  github: string;
  role: string;
  timeline: string;
  overview: string;
  problem: string;
  features: string[];
  process: string;
  technical: string;
  outcome: string;
};

export const projects: Project[] = [
  {
    slug: "orbit",
    number: "01",
    name: "Orbit",
    category: "Real-time social messaging platform",
    oneLiner: "Private and selective social communication, built around controlled visibility.",
    tags: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "Socket.io", "MongoDB"],
    live: "https://orbit-lovat-eta.vercel.app/",
    github: "https://github.com/umama-wahab/orbit",
    role: "Full-stack developer",
    timeline: "Personal project",
    overview:
      "Orbit is a real-time messaging platform built around selective visibility rather than an open, public feed. It gives people several distinct ways to communicate \u2014 from direct one-to-one chats to fully anonymous, identity-optional spaces \u2014 so the level of exposure is always a deliberate choice.",
    problem:
      "Most messaging platforms push users toward public feeds or offer little in the way of privacy-focused community spaces. Orbit explores a different model: meaningful interaction with controlled visibility, where people choose exactly how and with whom they engage.",
    features: [
      "Private one-to-one messaging and group chats",
      "Anonymous Circles for identity-optional group interaction",
      "A Confession Hub for low-pressure, anonymous sharing",
      "Live polls for real-time group input",
      "Temporary Circles that exist for a limited window before disappearing",
    ],
    process:
      "The interface was designed first, mapping out how visibility and anonymity should shift across each messaging mode \u2014 private chat, group, and anonymous circle \u2014 before any backend work began. From there, the real-time messaging layer was built around Socket.io, with MongoDB handling persistence for messages, circles, and user state.",
    technical:
      "The frontend (React via Vite, styled with Tailwind CSS) and backend (Node.js, Express, Socket.io) are deployed separately \u2014 the frontend on Vercel, the backend on Railway \u2014 which meant handling CORS and real-time connection handshakes across origins carefully. Authentication and message state needed to stay in sync across concurrent clients without noticeable lag.",
    outcome:
      "Orbit shipped as a working full-stack real-time application. Building it strengthened WebSocket architecture, real-time state synchronization across clients, structuring a backend API around several distinct interaction modes, and debugging cross-origin issues between separately hosted services.",
  },
  {
    slug: "looma",
    number: "02",
    name: "Looma",
    category: "Full-stack project & task management SaaS",
    oneLiner: "A unified workspace for organizing projects, tasks, and teams.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    live: "https://looma-brown.vercel.app/",
    github: "https://github.com/umama-wahab/Looma",
    role: "Full-stack developer",
    timeline: "Personal project",
    overview:
      "Looma is a project and task management application designed to unify the scattered tools small teams and students often rely on \u2014 replacing separate apps for tracking, tasks, and scheduling with one workspace.",
    problem:
      "Small teams and students often juggle several disconnected tools just to track projects, manage tasks, and coordinate schedules. Looma was built to bring project organization, task tracking, and team collaboration into a single, intuitive dashboard.",
    features: [
      "Create and manage multiple projects from a central dashboard",
      "Assign, track, and update tasks within each project",
      "Organize teams and coordinate through a built-in calendar",
      "Workspace settings and project-level analytics",
    ],
    process:
      "The dashboard architecture came first \u2014 deciding how projects, tasks, and teams would relate to each other before building the UI around that structure. The interface was designed to keep dense information (multiple projects, tasks, deadlines) scannable rather than overwhelming.",
    technical:
      "Built with Next.js, TypeScript, and Tailwind CSS on the frontend; Node.js and Express with a MongoDB database on the backend, communicating over REST APIs. The heavier engineering challenge was structuring CRUD operations across nested relationships \u2014 projects containing tasks, tasks belonging to team members \u2014 while keeping the dashboard's state consistent as data changed.",
    outcome:
      "Looma shipped as a full-stack, SaaS-style web application. The build deepened experience with dashboard architecture, complex state management, CRUD-heavy features, authentication, and designing for workflows that need to scale beyond a single user.",
  },
  {
    slug: "filmora",
    number: "03",
    name: "Filmora",
    category: "Movie discovery platform",
    oneLiner: "Browsing, searching, and exploring movies through a clean, entertainment-focused interface.",
    tags: ["React", "Tailwind CSS", "TMDB API"],
    live: "https://filmora-neon.vercel.app/",
    github: "https://github.com/umama-wahab/Filmora",
    role: "Frontend developer",
    timeline: "Personal project",
    overview:
      "Filmora is a movie discovery and browsing experience that pulls together trending titles, genre browsing, and detailed movie information into a single, visually clean interface.",
    problem:
      "Movie discovery is often scattered across platforms \u2014 one place to see what's trending, another to browse by genre, another for cast and rating details. Filmora brings that into one place.",
    features: [
      "Browse trending, popular, and top-rated movies",
      "Search titles and explore by genre",
      "View detailed movie information, including ratings, cast, and summaries",
      "Responsive layout tuned for quick browsing",
    ],
    process:
      "The interface prioritized fast scanning \u2014 grid-based browsing with clear visual hierarchy \u2014 since movie discovery is inherently about comparing many options quickly. Search and filtering were layered on top of the browsing views rather than treated as a separate mode.",
    technical:
      "Built with React and Tailwind CSS, pulling live data from a movie database API (TMDB) over REST. The main technical focus was handling asynchronous data fetching cleanly \u2014 loading states, pagination, and keeping the UI responsive while multiple API calls resolve.",
    outcome:
      "Filmora shipped as a responsive movie discovery platform. Building it strengthened API integration, asynchronous data fetching, state management, and building production-quality interfaces with real, live third-party data.",
  },
  {
    slug: "atmos-3d",
    number: "04",
    name: "Atmos",
    category: "Weather dashboard",
    oneLiner: "Live conditions, forecasts, and saved cities, presented through a clear, dashboard-style interface.",
    tags: ["React", "Tailwind CSS", "Weather API"],
    live: "https://atmos-3-d.vercel.app/",
    github: "https://github.com/umama-wahab/Atmos-3D",
    role: "Frontend developer",
    timeline: "Personal project",
    overview:
      "Atmos is a weather dashboard that presents live conditions and forecasts through a clean, data-forward interface \u2014 built to practice integrating and presenting real-time external data well, rather than just fetching and dumping it on screen.",
    problem:
      "Weather data changes constantly and comes with a lot of individual metrics. Atmos was built to explore how to present that kind of live, shifting data clearly \u2014 without the interface feeling cluttered or the numbers feeling disconnected from each other.",
    features: [
      "Current conditions alongside a five-day forecast",
      "Humidity, wind, pressure, and visibility metrics laid out at a glance",
      "Favorited cities for quick access",
      "Recent search history",
    ],
    process:
      "The dashboard layout was designed around information hierarchy first: which metrics matter most at a glance (temperature, conditions) versus supporting detail (pressure, visibility). Visual treatment stayed restrained and legible rather than leaning on heavy 3D or decorative effects.",
    technical:
      "Built with React and Tailwind CSS, pulling live data from a public weather API. Favorited cities and recent searches persist across sessions, which meant handling local state persistence alongside the live API data.",
    outcome:
      "Atmos strengthened skills in asynchronous data fetching, dynamic state management, and designing a dashboard that stays legible even as the underlying data keeps changing.",
  },
  {
    slug: "nova-cart",
    number: "05",
    name: "Nova Cart",
    category: "Luxury e-commerce frontend",
    oneLiner: "A premium fashion storefront exploring high-end e-commerce interface design.",
    tags: ["React", "Tailwind CSS"],
    live: "https://nova-cart-xi.vercel.app/",
    github: "https://github.com/umama-wahab/Nova_Cart",
    role: "Frontend developer",
    timeline: "Personal project",
    overview:
      "Nova Cart is a luxury-oriented e-commerce frontend spanning watches, sneakers, handbags, and jewelry \u2014 built to practice the kind of restrained, detail-driven interface that premium retail design demands.",
    problem:
      "Luxury retail interfaces live or die on restraint \u2014 too much visual noise undermines the premium feel. Nova Cart was built to practice product presentation and layout discipline within that constraint.",
    features: [
      "Browsable catalog spanning multiple luxury categories",
      "A clean, editorial storefront layout",
      "Componentized product displays for a consistent experience across categories",
    ],
    process:
      "Layout and typography were prioritized over interaction complexity \u2014 the goal was a storefront that felt considered through spacing, imagery, and hierarchy rather than through feature density.",
    technical:
      "Built with React and Tailwind CSS, structured around reusable, category-agnostic product components so the same layout logic could support watches, handbags, and jewelry without duplicated code.",
    outcome:
      "Nova Cart demonstrates modern UI design and reusable component architecture \u2014 practice in building interfaces that feel considered rather than templated.",
  },
  {
    slug: "glow-co",
    number: "06",
    name: "Glow & Co",
    category: "Cosmetics landing page",
    oneLiner: "An editorial brand landing page built around conversion-focused storytelling.",
    tags: ["React", "Tailwind CSS"],
    live: "https://glow-co-ten.vercel.app/",
    github: "https://github.com/umama-wahab/Glow-Co",
    role: "Frontend developer",
    timeline: "Personal project",
    overview:
      "Glow & Co is a single landing page for a cosmetics brand, focused on brand presentation and conversion-oriented structure rather than a full storefront build.",
    problem:
      "Built to explore conversion-focused landing page UX without falling back on a generic template \u2014 the goal was an editorial, premium brand identity that feels considered rather than transactional.",
    features: [
      "Featured product collections with hover interactions",
      "Customer testimonials and social proof sections",
      "Newsletter signup and brand-storytelling sections woven through the page",
    ],
    process:
      "As a landing page rather than a full site, structure mattered most: sequencing brand story, product highlights, and social proof to build toward the newsletter conversion point at a natural pace.",
    technical:
      "Built with React and Tailwind CSS as a single, fully designed landing page \u2014 no cart, checkout, or backend systems are implemented.",
    outcome:
      "Glow & Co showcases layout-driven brand storytelling alongside component-based frontend development, translating an editorial brand tone into interface and interaction design.",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
