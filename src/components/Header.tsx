"use client";

import Link from "next/link";
import Image from "@/components/SiteImage";
import { useRef, useState } from "react";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/oil-and-gas/services", label: "Services" },
  { href: "/oil-and-gas", label: "Catalogue" },
  { href: "/industries", label: "Industries" },
  { href: "/oil-and-gas/companies", label: "Companies" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Oillinko — Oil & Gas Equipment Sourcing & Procurement">
      <Image
        src="/images/Oillinko_Logo_Horizontal_WhiteBG.png"
        alt="Oillinko"
        width={139}
        height={40}
        priority
        className="h-10 w-auto rounded"
      />
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-oil-900/90 backdrop-blur" onBlur={(event) => {
      if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }} onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        event.preventDefault();
        setOpen(false);
        toggleRef.current?.focus();
      }
    }}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Logo />
        <nav aria-label="Main navigation" className="hidden items-center gap-4 text-sm text-muted lg:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="transition-colors hover:text-foreground">
              {n.label}
            </Link>
          ))}
          <Link
            href="/rfq"
            className="rounded bg-accent px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-accent-hi"
          >
            Request a Quote
          </Link>
        </nav>
        <button
          className="flex h-10 w-10 items-center justify-center rounded border border-line lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          ref={toggleRef}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>
      {open && (
        <nav id="mobile-navigation" aria-label="Main navigation" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-oil-900 px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3 text-muted">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="hover:text-foreground">
                {n.label}
              </Link>
            ))}
            <Link
              href="/rfq"
              onClick={() => setOpen(false)}
              className="rounded bg-accent px-4 py-2 text-center font-semibold text-black"
            >
              Request a Quote
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
