"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Layout,
  Server,
  BrainCircuit,
  Cpu,
  Box,
  Database,
} from "lucide-react";
import { skillCategories, type SkillIconName } from "@/data/skills";
import { SectionHeading } from "./SmoothReveal";

const iconRegistry: Record<SkillIconName, React.ElementType> = {
  Code2,
  Layout,
  Server,
  BrainCircuit,
  Cpu,
  Box,
  Database,
};

export function Skills() {
  const [selectedId, setSelectedId] = useState<string>("all");

  const visibleCategories =
    selectedId === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedId);

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-28 border-t border-line bg-obsidian"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-7">
          <SectionHeading
            eyebrow="Technical Skills"
            title="Technologies I Work With."
            description="Grouped by domain and grounded in actual projects across software, AI, robotics, Android, and spatial engineering."
          />

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedId("all")}
              className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-colors ${
                selectedId === "all"
                  ? "border-accent-primary/45 bg-accent-soft text-accent-primary font-medium"
                  : "border-line bg-white text-ink-muted hover:border-line-strong hover:text-ink"
              }`}
            >
              All
            </button>
            {skillCategories.map((cat) => {
              const active = selectedId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedId(cat.id)}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-colors ${
                    active
                      ? "border-accent-secondary/45 bg-accent-lavender text-accent-secondary font-medium"
                      : "border-line bg-white text-ink-muted hover:border-line-strong hover:text-ink"
                  }`}
                >
                  {cat.shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className={`mt-12 grid gap-5 ${
            selectedId === "all"
              ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              : "grid-cols-1 max-w-2xl"
          }`}
        >
          {visibleCategories.map((category) => {
            const Icon = iconRegistry[category.icon];
            const isFullWidth =
              selectedId === "all" && category.id === "databases-tools";

            return (
              <motion.article
                layout
                key={category.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={`rounded-2xl glass-panel glass-panel-hover p-6 sm:p-7 flex flex-col justify-between ${
                  isFullWidth
                    ? "md:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-10"
                    : ""
                }`}
              >
                <div className={isFullWidth ? "lg:max-w-md" : ""}>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-subtle">
                      {category.index}
                    </span>
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                        category.accent === "secondary"
                          ? "border-violet-100 bg-accent-lavender text-accent-secondary"
                          : "border-indigo-100 bg-accent-soft text-accent-primary"
                      }`}
                    >
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-ink">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {category.description}
                  </p>
                </div>

                <ul
                  aria-label={`${category.title} skills`}
                  className={`mt-5 flex flex-wrap gap-2 ${
                    isFullWidth ? "lg:mt-0 lg:flex-1 lg:justify-end" : ""
                  }`}
                >
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-line-strong bg-surface-soft px-3 py-1.5 text-xs sm:text-[0.82rem] font-medium text-ink"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
