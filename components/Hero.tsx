import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section id="top" className="pt-24 pb-20 md:pt-28 md:pb-24">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <span className="font-mono text-[12px] text-terracotta-dark tracking-wide block mb-5">
          Software Engineering &middot; NUST &middot; Available for internships
        </span>
        <Reveal>
          <h1 className="font-serif italic font-medium text-[34px] md:text-[56px] leading-[1.2] max-w-3xl mb-6 text-graphite">
            Building interfaces, and what runs them.
          </h1>
        </Reveal>
        <Reveal>
          <p className="text-[17px] text-charcoal max-w-lg mb-8">
            Full-stack developer and UI/UX designer, building products end to end &mdash;
            from the interface down to the API.
          </p>
        </Reveal>
        <Reveal>
          <div className="flex flex-wrap gap-4 items-center mb-9">
            <a
              href="#projects"
              className="bg-terracotta text-graphite text-[14px] font-medium px-6 py-3 rounded-md hover:bg-terracotta-dark transition-colors"
            >
              View projects
            </a>
            <a
              href="assets/umama-wahab-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-sage text-graphite text-[14px] font-medium px-6 py-3 rounded-md hover:bg-sage-dark transition-colors"
            >
              Download resume
            </a>
          </div>
        </Reveal>
        <Reveal>
          <div className="flex flex-wrap gap-2">
            {["React", "Next.js", "Node.js", "TypeScript", "Figma"].map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
