import Link from "next/link";
import Reveal from "./Reveal";
import { projects } from "@/lib/projects";

function ProjectPreview({ name, slug }: { name: string; slug: string }) {
  return (
    <div className="relative aspect-[4/3] rounded-md border border-parchment overflow-hidden bg-oat">
      <img
        src={`/projects/${slug}.png`}
        alt={`${name} project screenshot`}
        className="w-full h-full object-cover"
      />
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-16 md:py-20 border-t border-parchment">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <Reveal>
          <span className="font-mono text-[12px] text-terracotta-dark tracking-wide block mb-3">
            Selected work
          </span>
          <h2 className="font-serif font-medium text-[26px] md:text-[32px] mb-3 text-graphite max-w-lg">
            Things I&rsquo;ve built, end to end
          </h2>
          <p className="text-charcoal max-w-lg mb-14">
            Each project covers the problem, my role, the stack, and the outcome
            &mdash; not just a link and a screenshot.
          </p>
        </Reveal>

        <div className="flex flex-col gap-20 md:gap-28">
          {projects.map((p, i) => {
            const reversed = i % 2 === 1;
            return (
              <Reveal key={p.slug}>
                <div
                  className={`grid md:grid-cols-2 gap-8 md:gap-14 items-center ${
                    reversed ? "md:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <ProjectPreview name={p.name} slug={p.slug} />
                  <div>
                    <span className="font-mono text-[12px] text-slate block mb-3">
                      {p.number} &mdash; {p.category}
                    </span>
                    <h3 className="font-serif font-medium text-[26px] md:text-[30px] mb-3 text-graphite">
                      {p.name}
                    </h3>
                    <p className="text-charcoal mb-5">{p.oneLiner}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {p.tags.map((t) => (
                        <span key={t} className="tag">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-5 text-[13.5px]">
                      <Link
                        href={`/projects/${p.slug}/`}
                        className="border-b border-graphite pb-[1px] text-graphite hover:text-terracotta-dark hover:border-terracotta-dark transition-colors"
                      >
                        View case study
                      </Link>
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-b border-terracotta-dark pb-[1px] text-terracotta-dark hover:text-graphite hover:border-graphite transition-colors"
                      >
                        Live demo
                      </a>
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-b border-slate pb-[1px] text-slate hover:text-graphite hover:border-graphite transition-colors"
                      >
                        GitHub
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
