"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface AccordionItemData {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

interface AccordionProps {
  items: AccordionItemData[];
  defaultOpenId?: string;
  className?: string;
}

export default function Accordion({ items, defaultOpenId, className = "" }: AccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenId ? [defaultOpenId] : []);

  const toggleItem = (id: string) => {
    if (openIds.includes(id)) {
      setOpenIds(openIds.filter((item) => item !== id));
    } else {
      setOpenIds([...openIds, id]);
    }
  };

  return (
    <div className={`space-y-3 ${className}`}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);

        return (
          <div
            key={item.id}
            className="glass-card rounded-xl overflow-hidden border border-outline-variant/30 transition-all duration-200"
          >
            <button
              onClick={() => toggleItem(item.id)}
              className="w-full text-left p-5 flex justify-between items-center bg-surface-container-lowest hover:bg-surface-container-low transition-colors duration-200 focus:outline-none"
              aria-expanded={isOpen}
            >
              <h3 className="font-bold text-sm md:text-base text-primary font-manrope pr-4">
                {item.question}
              </h3>
              <div
                className={`w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center text-primary shrink-0 transition-transform duration-300 ${
                  isOpen ? "rotate-180 bg-primary text-white" : ""
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 pt-2 text-on-surface-variant text-sm leading-relaxed border-t border-outline-variant/20 bg-surface-bright">
                    <p>{item.answer}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
