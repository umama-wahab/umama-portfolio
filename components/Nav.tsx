"use client";
import { useState } from "react";
import Link from "next/link";

const links = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Nav({ homePrefix = "/" }: { homePrefix?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-bone/90 backdrop-blur border-b border-parchment">
      <div className="max-w-content mx-auto px-6 md:px-10 h-[76px] flex items-center justify-between">
        <Link href={homePrefix} className="font-serif italic text-[19px] text-graphite">
          Umama Wahab
        </Link>

        <nav
          className={`
            md:flex md:items-center md:gap-8
            fixed md:static inset-x-0 top-[76px] md:top-auto bottom-0 md:bottom-auto
            bg-bone md:bg-transparent flex-col md:flex-row items-start md:items-center
            px-6 md:px-0 py-6 md:py-0 gap-0
            transition-all duration-200
            ${open ? "flex opacity-100 pointer-events-auto" : "hidden md:flex opacity-100"}
          `}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={`${homePrefix}${l.href}`}
              onClick={() => setOpen(false)}
              className="text-[14px] text-charcoal hover:text-graphite transition-colors w-full md:w-auto py-3 md:py-0 border-b md:border-b-0 border-parchment"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`${homePrefix}assets/umama-wahab-resume.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-4 md:mt-0 md:ml-2 inline-block bg-terracotta text-graphite text-[13px] font-medium px-4 py-2 rounded-md hover:bg-terracotta-dark transition-colors"
          >
            Resume
          </a>
        </nav>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className="md:hidden p-2"
        >
          <span className="block w-5 h-[1.5px] bg-graphite mb-[5px]" />
          <span className="block w-5 h-[1.5px] bg-graphite mb-[5px]" />
          <span className="block w-5 h-[1.5px] bg-graphite" />
        </button>
      </div>
    </header>
  );
}
