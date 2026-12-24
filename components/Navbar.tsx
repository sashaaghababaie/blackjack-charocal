"use client";

import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/site.config";
import AnimatedLogo from "./AnimatedLogo";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 ${open ? "max-md:bg-background" : ""}`}>
      {/* Fade behind the navbar, slightly taller than the bar itself. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-background via-background/80 to-transparent md:h-32"
      />
      <nav className="relative mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 md:h-24 md:px-10">
        <ul className="hidden items-center gap-10 md:flex lg:gap-14">
          {siteConfig.navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover-link text-sm font-medium lg:text-[0.9375rem]">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="flex size-10 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="منو"
          onClick={() => setOpen((value) => !value)}
        >
          <span className={`h-0.5 w-6 bg-current transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-current transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>

        <AnimatedLogo />
      </nav>

      {open && (
        <ul id="mobile-menu" className="relative border-b border-white/10 px-5 pb-4 md:hidden">
          {siteConfig.navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="block py-3 text-sm" onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
