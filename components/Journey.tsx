"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe,
  Box,
  ScanEye,
  Cpu,
  Smartphone,
  BookOpen,
  ArrowUpRight,
} from "lucide-react";
import { journeyMilestones } from "@/data/journey";
import { SectionHeading, SmoothReveal } from "./SmoothReveal";

const iconMap = {
  Globe,
  Box,
  ScanEye,
  Cpu,
  Smartphone,
  BookOpen,
};

export function Journey() {
  const [activeId, setActiveId] = useState<string>(journeyMilestones[0].id);

  return (
    <section
      id="journey"
      className="relative py-24 sm:py-28 border-t border-line bg-white"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Engineering Journey"
          title="Building Across Technical Domains."
          description="An interactive overview of the domains I work across — focused on practical systems and capabilities rather than arbitrary dates."
        />

        <div className="mt-12 relative">
          <div
            className="pointer-events-none absolute left-[19px] sm:left-[23px] top-3 bottom-3 w-px bg-gradient-to-b from-accent-primary/45 via-accent-secondary/35 to-transparent"
            aria-hidden="true"
          />

          <div className="space-y-3.5">
            {journeyMilestones.map((milestone, index) => {
              const Icon = iconMap[milestone.icon];
              const isOpen = activeId === milestone.id;

              return (
                <SmoothReveal key={milestone.id} delay={index * 0.03}>
                  <div className="relative pl-12 sm:pl-16">
                    <button
                      type="button"
                      onClick={() => setActiveId(milestone.id)}
                      aria-label={`Select ${milestone.title}`}
                      className={`absolute left-0 top-4 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border transition-all duration-200 ${
                        isOpen
                          ? "border-accent-primary bg-accent-primary text-white shadow-sm"
                          : "border-line-strong bg-white text-ink-muted hover:border-accent-primary/45 hover:text-accent-primary"
                      }`}
                    >
                      <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={1.75} />
                    </button>

                    <div
                      className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                        isOpen
                          ? "border-accent-primary/30 bg-surface-soft/75 shadow-card"
                          : "border-line bg-white hover:border-line-strong"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveId(milestone.id)}
                        aria-expanded={isOpen}
                        className="w-full px-6 py-4 sm:px-7 sm:py-5 text-left flex flex-wrap items-center justify-between gap-3"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-accent-primary">
                              {milestone.phase}
                            </span>
                            <span className="h-1 w-1 rounded-full bg-slate-300" />
                            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                              {milestone.domainTag}
                            </span>
                          </div>
                          <h3 className="mt-1 font-display text-lg sm:text-xl font-semibold tracking-tight text-ink">
                            {milestone.title}
                          </h3>
                        </div>

                        <span
                          className={`font-mono text-[11px] uppercase tracking-wider ${
                            isOpen ? "text-accent-primary" : "text-ink-subtle"
                          }`}
                        >
                          {isOpen ? "Open" : "Expand +"}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <div className="px-6 pb-5 sm:px-7 sm:pb-6 pt-0 border-t border-line">
                              <p className="mt-4 text-sm sm:text-[0.95rem] leading-relaxed text-ink-muted max-w-3xl">
                                {milestone.summary}
                              </p>

                              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                                <div className="flex flex-wrap gap-2">
                                  {milestone.focusAreas.map((area) => (
                                    <span
                                      key={area}
                                      className="rounded-full border border-line-strong bg-white px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted"
                                    >
                                      {area}
                                    </span>
                                  ))}
                                </div>

                                {milestone.relatedProjectSlug && (
                                  <Link
                                    href={`/projects/${milestone.relatedProjectSlug}`}
                                    className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-primary hover:text-accent-secondary transition-colors"
                                  >
                                    <span>View Project</span>
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                  </Link>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </SmoothReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
