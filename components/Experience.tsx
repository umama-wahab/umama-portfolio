import Reveal from "./Reveal";

const ROLES = [
  {
    when: "Completed \u2014 Jul 2026",
    title: "Full Stack Web Development Intern",
    org: "NexSoft Solutions",
    bullets: [
      "Built responsive, modern frontend interfaces with React and Next.js",
      "Contributed to full-stack feature development across the product lifecycle",
      "Implemented interface designs from Figma specifications",
      "Collaborated with cross-functional teams in an Agile environment",
    ],
  },
  {
    when: "Completed",
    title: "Intern",
    org: "Alkhidmat Foundation",
    bullets: [
      "Conducted research and prepared documentation reports",
      "Assisted in organizing community outreach programs",
      "Collaborated with the team on administrative and operational tasks",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-16 md:py-20 border-t border-parchment">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <Reveal>
          <span className="font-mono text-[12px] text-terracotta-dark tracking-wide block mb-3">
            Experience
          </span>
          <h2 className="font-serif font-medium text-[26px] md:text-[30px] mb-10 text-graphite">
            Where I&rsquo;ve worked
          </h2>
        </Reveal>

        <div className="flex flex-col">
          {ROLES.map((r, i) => (
            <Reveal key={r.org}>
              <div
                className={`grid md:grid-cols-[160px_1fr] gap-3 md:gap-8 py-7 border-t border-parchment ${
                  i === ROLES.length - 1 ? "border-b" : ""
                }`}
              >
                <div className="font-mono text-[12px] text-slate pt-0.5">{r.when}</div>
                <div>
                  <h3 className="font-serif font-medium text-[19px] mb-1 text-graphite">
                    {r.title}
                  </h3>
                  <div className="text-terracotta-dark text-[13.5px] mb-3">{r.org}</div>
                  <ul className="text-charcoal text-[14px] list-disc pl-5 space-y-1.5">
                    {r.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
