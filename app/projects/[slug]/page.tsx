import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { projects, getProject } from "@/lib/projects";
import type { Metadata } from "next";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getProject(params.slug);
  if (!project) return {};
  return {
    title: `${project.name} \u2014 Umama Wahab`,
    description: project.oneLiner,
    openGraph: {
      title: `${project.name} \u2014 Umama Wahab`,
      description: project.oneLiner,
    },
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) {
    return (
      <>
      <Nav homePrefix="../../" />
        <main className="max-w-content mx-auto px-6 md:px-10 py-24">
          <p>Project not found.</p>
          <Link href="../../#projects" className="text-terracotta-dark">
            Back to projects
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Nav homePrefix="../../" />
      <main>
        <section className="pt-16 pb-8 md:pt-20">
          <div className="max-w-content mx-auto px-6 md:px-10">
            <Reveal>
              <Link href="../../#projects" className="text-[13px] text-charcoal hover:text-graphite inline-block mb-7">
                &larr; All projects
              </Link>
              <span className="font-mono text-[12px] text-slate block mb-3">
                {project.number} &mdash; {project.category}
              </span>
              <h1 className="font-serif italic font-medium text-[30px] md:text-[44px] mb-4 text-graphite">
                {project.name}
              </h1>
              <p className="text-charcoal text-[15px] mb-6 max-w-xl">{project.oneLiner}</p>
            </Reveal>
          </div>
        </section>

        <div className="max-w-content mx-auto px-6 md:px-10">
          <Reveal>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6 py-7 border-t border-b border-parchment mb-8">
              <div>
                <h4 className="font-mono text-[11px] text-slate mb-2">Role</h4>
                <p className="text-[13.5px] text-charcoal">{project.role}</p>
              </div>
              <div>
                <h4 className="font-mono text-[11px] text-slate mb-2">Timeline</h4>
                <p className="text-[13.5px] text-charcoal">{project.timeline}</p>
              </div>
              <div className="col-span-2 md:col-span-1">
                <h4 className="font-mono text-[11px] text-slate mb-2">Stack</h4>
                <p className="text-[13.5px] text-charcoal">{project.tags.join(", ")}</p>
              </div>
              <div>
                <h4 className="font-mono text-[11px] text-slate mb-2">Live</h4>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13.5px] text-terracotta-dark border-b border-terracotta-dark"
                >
                  View demo
                </a>
              </div>
              <div>
                <h4 className="font-mono text-[11px] text-slate mb-2">GitHub</h4>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13.5px] text-terracotta-dark border-b border-terracotta-dark"
                >
                  View repo
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="aspect-[16/9] rounded-md border border-parchment mb-12 overflow-hidden bg-oat">
              <img
                src={`/projects/${project.slug}.png`}
                alt={`${project.name} screenshot`}
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal className="max-w-2xl pb-20">
            <h2 className="font-serif font-medium text-[22px] mt-0 mb-3 text-graphite">Overview</h2>
            <p className="text-charcoal mb-8">{project.overview}</p>

            <h2 className="font-serif font-medium text-[22px] mb-3 text-graphite">The problem</h2>
            <p className="text-charcoal mb-8">{project.problem}</p>

            <h2 className="font-serif font-medium text-[22px] mb-3 text-graphite">Features</h2>
            <ul className="text-charcoal list-disc pl-5 space-y-1.5 mb-8">
              {project.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>

            <h2 className="font-serif font-medium text-[22px] mb-3 text-graphite">Process</h2>
            <p className="text-charcoal mb-8">{project.process}</p>

            <h2 className="font-serif font-medium text-[22px] mb-3 text-graphite">Technical implementation</h2>
            <p className="text-charcoal mb-8">{project.technical}</p>

            <h2 className="font-serif font-medium text-[22px] mb-3 text-graphite">Outcome</h2>
            <p className="text-charcoal">{project.outcome}</p>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
