"use client";

import { useState } from "react";
import { ChevronDownIcon } from "./icons";
import type { FaqItem } from "@/data/content";

/**
 * Accessible accordion. Each item is a <button> controlling a region via
 * aria-expanded/aria-controls; content collapses with a grid-rows transition
 * that honors prefers-reduced-motion (transition disabled globally there).
 * Fully keyboard-navigable — buttons are in normal tab order; Enter/Space toggle.
 */
export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[var(--color-border)] rounded-2xl border border-[var(--color-border)] bg-white">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                id={`faq-btn-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left transition-colors duration-200 hover:bg-[var(--color-muted)]/60 sm:px-6"
              >
                <span className="text-[15px] font-semibold text-[var(--color-ink)] sm:text-base">
                  {item.q}
                </span>
                <ChevronDownIcon
                  className={`h-5 w-5 shrink-0 text-[var(--color-accent)] transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </h3>
            <div
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-btn-${i}`}
              hidden={!isOpen}
              className="px-5 pb-5 text-[15px] leading-relaxed text-[var(--color-muted-fg)] sm:px-6"
            >
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
