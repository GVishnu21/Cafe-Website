"use client";

import { useId, useState } from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DietaryBadge } from "@/components/ui/Badge";
import { OrderIcon } from "@/components/ui/OrderIcon";
import { FadeIn } from "@/components/ui/FadeIn";
import { menu, orderLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Menu() {
  const [activeId, setActiveId] = useState(menu[0].id);
  const tabsId = useId();
  const active = menu.find((c) => c.id === activeId) ?? menu[0];

  return (
    <Section id="menu" className="bg-bg-elevated" ariaLabel="Menu">
      <SectionHeading
        eyebrow="Menu"
        title="Continental and Indian, done properly"
        description="Prices in INR. Ask your server about today's specials."
      />

      <div
        role="tablist"
        aria-label="Menu categories"
        className="mt-10 flex flex-wrap justify-center gap-2"
      >
        {menu.map((category) => {
          const isActive = category.id === activeId;
          return (
            <button
              key={category.id}
              role="tab"
              id={`${tabsId}-tab-${category.id}`}
              aria-selected={isActive}
              aria-controls={`${tabsId}-panel-${category.id}`}
              onClick={() => setActiveId(category.id)}
              className={cn(
                "focus-ring rounded-pill px-5 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-gold text-accent-contrast"
                  : "text-fg-muted hover:text-fg border border-[var(--color-border)]",
              )}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      <div
        key={active.id}
        role="tabpanel"
        id={`${tabsId}-panel-${active.id}`}
        aria-labelledby={`${tabsId}-tab-${active.id}`}
        className="mt-12 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2"
      >
        {active.items.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: i * 0.05 }}
            className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] pb-5"
          >
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-fg text-lg">{item.name}</h3>
                {item.tags?.map((tag) => (
                  <DietaryBadge key={tag} tag={tag} />
                ))}
              </div>
              <p className="text-fg-muted mt-1 text-sm">{item.description}</p>
            </div>
            <span className="font-display text-gold-600 shrink-0 text-lg">₹{item.price}</span>
          </motion.div>
        ))}
      </div>

      <div id="order" className="scroll-mt-24">
        <FadeIn className="mt-16 text-center">
          <p className="text-fg-muted text-sm font-semibold tracking-[0.18em] uppercase">
            Prefer delivery?
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            {orderLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring rounded-pill text-fg hover:bg-bg inline-flex items-center gap-2 border border-[var(--color-border)] px-5 py-2.5 text-sm font-medium transition-colors"
              >
                <OrderIcon name={link.name} />
                {link.name}
              </a>
            ))}
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}
