"use client";

import { useState } from "react";
import { faqItems, FAQItem } from "@/data/faq";
import ScrollReveal from "./ScrollReveal";

function FAQAccordion({ item, index }: { item: FAQItem; index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <ScrollReveal delay={index * 0.06}>
      <div
        className="cursor-pointer transition-all"
        style={{
          borderBottom: "1px solid var(--border)",
        }}
        onClick={() => setIsOpen(!isOpen)}
      >
        <button
          className="w-full flex items-center justify-between py-6 text-left cursor-pointer group"
          aria-expanded={isOpen}
        >
          <div className="flex items-center gap-4 pr-8">
            <span
              className="font-body flex-shrink-0"
              style={{
                fontSize: "var(--text-caption)",
                color: isOpen
                  ? "var(--accent-primary)"
                  : "var(--text-dim)",
                transition: "color 0.2s ease",
              }}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span
              className="font-display uppercase tracking-[1px] transition-colors"
              style={{
                fontSize: "clamp(16px, 2vw, 22px)",
                color: isOpen
                  ? "var(--accent-primary)"
                  : "var(--text-heading)",
                transitionDuration: "var(--duration-micro)",
              }}
            >
              {item.question}
            </span>
          </div>
          <span
            className="text-[20px] flex-shrink-0 transition-transform"
            style={{
              color: "var(--accent-primary)",
              transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
              transitionDuration: "var(--duration-standard)",
              transitionTimingFunction: "var(--ease-out)",
            }}
          >
            +
          </span>
        </button>

        <div
          className="overflow-hidden transition-all"
          style={{
            maxHeight: isOpen ? "400px" : "0px",
            opacity: isOpen ? 1 : 0,
            transitionDuration: "var(--duration-standard)",
            transitionTimingFunction: "var(--ease-out)",
          }}
        >
          <p
            className="font-body leading-[1.8] pb-6 pl-10 pr-12"
            style={{
              fontSize: "var(--text-body)",
              color: "var(--text-muted)",
            }}
          >
            {item.answer}
          </p>
        </div>
      </div>
    </ScrollReveal>
  );
}

export default function FAQSection() {
  return (
    <section
      id="faq"
      className="px-8 py-24 md:py-32 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, var(--bg-surface) 0%, #161620 100%)",
      }}
    >
      {/* Subtle dot pattern background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="max-w-[700px] mx-auto relative">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div
              className="font-body uppercase tracking-[6px] mb-4"
              style={{
                fontSize: "var(--text-caption)",
                color: "var(--accent-info)",
              }}
            >
              HELP MENU
            </div>
            <h2
              className="font-display uppercase tracking-[4px]"
              style={{
                fontSize: "clamp(40px, 5vw, 64px)",
                color: "var(--text-heading)",
              }}
            >
              FAQ
            </h2>
            <div
              className="w-16 h-[2px] mx-auto mt-6"
              style={{
                background:
                  "linear-gradient(to right, var(--accent-info), transparent)",
              }}
            />
          </div>
        </ScrollReveal>

        <div
          className="p-6 md:p-8 rounded-lg"
          style={{
            background: "rgba(20, 20, 20, 0.5)",
            border: "1px solid var(--border)",
          }}
        >
          {faqItems.map((faq, i) => (
            <FAQAccordion key={i} item={faq} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
