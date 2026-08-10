import Reveal from "./Reveal";

export default function Education() {
  return (
    <section id="education" className="py-16 md:py-20 border-t border-parchment">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <Reveal>
          <span className="font-mono text-[12px] text-terracotta-dark tracking-wide block mb-3">
            Education
          </span>
          <h2 className="font-serif font-medium text-[26px] md:text-[30px] mb-10 text-graphite">
            Academic background
          </h2>
        </Reveal>

        <Reveal>
          <div className="grid md:grid-cols-[160px_1fr] gap-3 md:gap-8 py-7 border-t border-b border-parchment">
            <div className="font-mono text-[12px] text-slate pt-0.5">Expected 2028</div>
            <div>
              <h3 className="font-serif font-medium text-[19px] mb-1 text-graphite">
                BS Software Engineering
              </h3>
              <div className="text-terracotta-dark text-[13.5px] mb-2">
                National University of Sciences &amp; Technology (NUST)
              </div>
              <p className="text-charcoal text-[14px]">CGPA: 3.72</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
