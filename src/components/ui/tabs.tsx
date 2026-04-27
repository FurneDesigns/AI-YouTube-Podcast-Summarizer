/**
 * Tabs primitive
 *
 * Animated underline tabs. Controlled component.
 *
 * Inputs: items (id, label, optional icon), value, onChange.
 * Outputs: tab list (renders children content elsewhere).
 *
 * Dependencies: framer-motion, cn util.
 */
"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  count?: number;
}

interface TabsProps {
  items: TabItem[];
  value: string;
  onChange: (id: string) => void;
  className?: string;
}

export function Tabs({ items, value, onChange, className }: TabsProps) {
  return (
    <div
      className={cn(
        "relative flex w-full flex-wrap items-center gap-1 rounded-2xl border border-white/10 bg-white/[0.03] p-1 backdrop-blur-xl",
        className
      )}
      role="tablist"
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            className={cn(
              "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors focus-ring md:px-4",
              active ? "text-white" : "text-foreground/60 hover:text-foreground/90"
            )}
          >
            {active && (
              <motion.span
                layoutId="tab-pill"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-full bg-[linear-gradient(110deg,var(--brand-1),var(--brand-2)_50%,var(--brand-3))] shadow-[0_6px_20px_-6px_rgba(168,85,247,0.6)]"
              />
            )}
            {item.icon && <span className="shrink-0 opacity-90">{item.icon}</span>}
            <span className="whitespace-nowrap">{item.label}</span>
            {typeof item.count === "number" && (
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[10px] font-semibold",
                  active ? "bg-white/20 text-white" : "bg-white/5 text-foreground/60"
                )}
              >
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
