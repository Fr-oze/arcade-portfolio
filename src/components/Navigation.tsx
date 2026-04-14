"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "PROJETS", href: "#projets" },
  { label: "FAQ", href: "#faq" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[9998] transition-all"
      style={{
        background: scrolled ? "rgba(20, 20, 20, 0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(8px)" : "none",
        borderBottom: scrolled
          ? "1px solid var(--text-dim)"
          : "1px solid transparent",
        transitionDuration: "var(--duration-standard)",
        transitionTimingFunction: "var(--ease-out)",
      }}
    >
      <div className="max-w-[1400px] mx-auto flex items-center justify-between px-8 py-4">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="font-display text-[18px] tracking-[2px] uppercase transition-colors"
          style={{
            color: "var(--accent-primary)",
            transitionDuration: "var(--duration-micro)",
          }}
        >
          ARCADE
        </a>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className="font-body text-[11px] tracking-[2px] uppercase transition-colors hover:text-accent-secondary"
              style={{
                color: "var(--text-muted)",
                transitionDuration: "var(--duration-micro)",
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
