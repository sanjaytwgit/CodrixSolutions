"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavLinks } from "@/constants";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const headerClass = scrolled
    ? "backdrop-blur bg-codrix-bg/60 border-b border-white/10"
    : "bg-transparent";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-0 ${headerClass}`}
    >
      <div className="container flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <div className="size-8 rounded-lg bg-codrix-primary blur-blob"></div>
          <span className="font-semibold tracking-tight text-2xl">
            Codrix Solutions
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {NavLinks.map((link) => {
            const isActive = pathname === link.href;
            const activeClass = isActive
              ? "text-codrix-text font-semibold"
              : "text-codrix-muted hover:text-codrix-text";

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition ${activeClass}`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link href="/contact" className="btn">
            Start a Project
          </Link>
        </nav>
        <Link href="/contact" className="md:hidden btn text-sm px-4 py-2">
          Contact
        </Link>
      </div>
    </header>
  );
}
