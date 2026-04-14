"use client";

import ScrollReveal from "./ScrollReveal";

const socialLinks = [
  { label: "VIMEO", href: "https://vimeo.com" },
  { label: "INSTAGRAM", href: "https://instagram.com" },
  { label: "LINKEDIN", href: "https://linkedin.com" },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative px-8 flex flex-col items-center justify-center text-center overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #161620 0%, var(--bg-primary) 100%)",
        minHeight: "60vh",
        paddingTop: "var(--spacing-2xl)",
        paddingBottom: "var(--spacing-xl)",
      }}
    >
      {/* Decorative gradient orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255,92,0,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Top VHS bar */}
      <div
        className="absolute top-0 left-0 right-0 overflow-hidden"
        style={{ height: "3px" }}
      >
        <div
          className="absolute top-0 left-0 h-full"
          style={{ width: "40%", background: "var(--accent-tertiary)" }}
        />
        <div
          className="absolute top-0 h-full"
          style={{
            left: "42%",
            width: "8%",
            background: "var(--accent-primary)",
            opacity: 0.5,
          }}
        />
        <div
          className="absolute top-0 h-full"
          style={{
            left: "52%",
            width: "4%",
            background: "var(--accent-secondary)",
            opacity: 0.3,
          }}
        />
      </div>

      <ScrollReveal>
        <div
          className="font-body uppercase tracking-[6px] mb-4"
          style={{
            fontSize: "var(--text-caption)",
            color: "var(--accent-tertiary)",
          }}
        >
          FINAL STAGE
        </div>
        <h2
          className="font-display uppercase tracking-[4px]"
          style={{
            fontSize: "clamp(40px, 5vw, 64px)",
            color: "var(--text-heading)",
          }}
        >
          UN PROJET ?
        </h2>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <p
          className="font-display italic tracking-[2px] mt-4"
          style={{
            fontSize: "clamp(28px, 3vw, 40px)",
            color: "var(--accent-primary)",
          }}
        >
          Parlons-en.
        </p>
      </ScrollReveal>

      <ScrollReveal delay={0.2}>
        <a
          href="mailto:contact@exemple.com"
          className="inline-block font-display uppercase tracking-[2px] mt-12 transition-all relative overflow-hidden group"
          style={{
            background: "var(--accent-primary)",
            color: "var(--bg-primary)",
            padding: "18px 48px",
            fontSize: "14px",
            borderRadius: "var(--radius-md)",
            transitionDuration: "var(--duration-standard)",
            transitionTimingFunction: "var(--ease-out)",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.background = "var(--text-heading)";
            el.style.boxShadow =
              "4px 4px 0 var(--accent-primary), 0 0 30px rgba(255, 92, 0, 0.2)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.background = "var(--accent-primary)";
            el.style.boxShadow = "none";
          }}
        >
          ME CONTACTER
        </a>
      </ScrollReveal>

      <ScrollReveal delay={0.3}>
        <div className="flex items-center gap-8 mt-12">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body uppercase tracking-[2px] transition-all"
              style={{
                fontSize: "var(--text-caption)",
                color: "var(--text-muted)",
                transitionDuration: "var(--duration-micro)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "var(--accent-secondary)";
                e.currentTarget.style.textShadow =
                  "0 0 8px rgba(57, 255, 20, 0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "var(--text-muted)";
                e.currentTarget.style.textShadow = "none";
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </ScrollReveal>

      {/* Bottom copyright */}
      <div
        className="mt-20 font-body uppercase tracking-[2px]"
        style={{
          fontSize: "var(--text-micro)",
          color: "var(--text-dim)",
        }}
      >
        © 2024 ARCADE — TOUS DROITS RÉSERVÉS
      </div>
    </section>
  );
}
