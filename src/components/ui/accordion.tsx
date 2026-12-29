"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";

export interface AccordionItemData {
  id: string;
  title: string;
  content: React.ReactNode;
  contentLang?: string;
}

export interface AccordionProps {
  items: AccordionItemData[];
  defaultOpenId?: string;
}

export function Accordion({ items, defaultOpenId }: AccordionProps) {
  const [openId, setOpenId] = React.useState<string | null>(defaultOpenId ?? null);

  return (
    <div className="divide-y divide-ivory-300 overflow-hidden rounded-2xl border border-ivory-300 bg-ivory-50">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `accordion-panel-${item.id}`;
        const buttonId = `accordion-trigger-${item.id}`;

        return (
          <div key={item.id}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium text-plum-900 transition-colors hover:bg-ivory-200/50 sm:px-6 sm:py-5 cursor-pointer"
              >
                <span className="text-base sm:text-lg">{item.title}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-gold-600 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              lang={item.contentLang}
              className="px-5 pb-5 text-sm leading-relaxed text-ink-700 sm:px-6 sm:text-base"
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
