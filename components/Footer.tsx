export default function Footer() {
  return (
    <footer className="border-t border-parchment mt-10 py-10">
      <div className="max-w-content mx-auto px-6 md:px-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-6 text-[13px] text-charcoal">
          <a href="mailto:umamawahab412@gmail.com" className="hover:text-graphite transition-colors">
            umamawahab412@gmail.com
          </a>
          <a
            href="https://github.com/umama-wahab"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-graphite transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/umama-wahab"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-graphite transition-colors"
          >
            LinkedIn
          </a>
        </div>
        <p className="text-[12.5px] text-slate">&copy; 2026 Umama Wahab</p>
      </div>
    </footer>
  );
}
