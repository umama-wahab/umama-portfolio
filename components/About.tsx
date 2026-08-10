import Reveal from "./Reveal";

const SKILLS: [string, string[]][] = [
  ["Languages", ["Java", "JavaScript", "TypeScript", "Python", "SQL"]],
  ["Frontend", ["React", "Next.js", "Vite", "Tailwind CSS", "HTML", "CSS"]],
  ["Backend", ["Node.js", "Express", "REST APIs", "Socket.io"]],
  ["Databases", ["MongoDB", "MySQL", "SQLite"]],
  ["Tools & Platforms", ["Git", "GitHub", "Vercel", "Railway", "Figma"]],
];

export default function About() {
  return (
    <section id="about" className="py-16 md:py-20 border-t border-parchment">
      <div className="max-w-content mx-auto px-6 md:px-10 grid md:grid-cols-[1.1fr_0.9fr] gap-12 md:gap-16">
        <Reveal>
          <span className="font-mono text-[12px] text-terracotta-dark tracking-wide block mb-3">
            About
          </span>
          <h2 className="font-serif font-medium text-[26px] md:text-[30px] mb-5 text-graphite">
            Software engineering, with a design instinct.
          </h2>
          <div className="space-y-4 text-charcoal max-w-md">
            <p>
              I&rsquo;m a Software Engineering student at the National University of
              Sciences &amp; Technology (NUST), working across full-stack development
              and UI/UX design. I enjoy solving real problems through a mix of
              thoughtful design and clean engineering &mdash; and I learn best by
              building, not just studying theory.
            </p>
            <p>
              I like owning the whole process: research and user flows on one end,
              backend logic and deployment on the other. Most of my projects reflect
              that &mdash; full-stack builds where I designed the interface and then
              built what runs underneath it.
            </p>
            <p>
              Outside of coursework, I build personal projects to practice specific
              things deliberately: real-time systems, API integration, dashboard
              architecture, and premium interface design.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="flex flex-col gap-6">
            {SKILLS.map(([group, items]) => (
              <div key={group}>
                <h4 className="font-mono text-[12px] text-slate tracking-wide mb-3">
                  {group}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
