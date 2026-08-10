import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-20 border-t border-parchment">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <Reveal>
          <span className="font-mono text-[12px] text-terracotta-dark tracking-wide block mb-3">
            Contact
          </span>
          <h2 className="font-serif font-medium text-[26px] md:text-[32px] mb-3 text-graphite max-w-lg">
            Open to software engineering and UI/UX internships.
          </h2>
          <p className="text-charcoal max-w-md mb-8">
            The fastest way to reach me is by email &mdash; I read every message.
          </p>
          <div className="flex flex-wrap gap-4 mb-10">
            <a
              href="mailto:umamawahab412@gmail.com"
              className="bg-terracotta text-graphite text-[14px] font-medium px-6 py-3 rounded-md hover:bg-terracotta-dark transition-colors"
            >
              Email me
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
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="bg-oat border border-parchment rounded-md p-6">
              <h4 className="font-mono text-[11px] text-slate tracking-wide mb-2">Email</h4>
              <a href="mailto:umamawahab412@gmail.com" className="text-[14.5px] text-graphite break-words">
                umamawahab412@gmail.com
              </a>
            </div>
            <div className="bg-oat border border-parchment rounded-md p-6">
              <h4 className="font-mono text-[11px] text-slate tracking-wide mb-2">GitHub</h4>
              <a
                href="https://github.com/umama-wahab"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14.5px] text-graphite break-words"
              >
                github.com/umama-wahab
              </a>
            </div>
            <div className="bg-oat border border-parchment rounded-md p-6">
              <h4 className="font-mono text-[11px] text-slate tracking-wide mb-2">LinkedIn</h4>
              <a
                href="https://www.linkedin.com/in/umama-wahab"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14.5px] text-graphite break-words"
              >
                linkedin.com/in/umama-wahab
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
