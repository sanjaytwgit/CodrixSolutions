"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavLinks } from "@/constants";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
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
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`absolute top-0 left-0 right-0 z-50 transition-all duration-0 ${headerClass}`}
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
        <div className="flex items-center gap-4 md:hidden">
          <Link href="/contact" className="btn text-sm px-4 py-2">
            Contact
          </Link>
          <div className="relative">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-codrix-text hover:bg-white/10 transition"
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 12h.01M12 12h.01M19 12h.01"
                />
              </svg>
            </button>
            {isMobileMenuOpen && (
              <div className="absolute right-0 top-12 mt-2 w-48 bg-codrix-bg/95 backdrop-blur border border-white/10 rounded-lg shadow-lg py-2">
                {NavLinks.map((link) => {
                  const isActive = pathname === link.href;
                  const activeClass = isActive
                    ? "text-codrix-text font-semibold bg-white/5"
                    : "text-codrix-muted hover:text-codrix-text hover:bg-white/5";

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`block px-4 py-2 transition ${activeClass}`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
