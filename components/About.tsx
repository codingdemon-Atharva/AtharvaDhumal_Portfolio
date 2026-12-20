"use client";

import React from "react";
import { Compass, Layers, Network } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading, SmoothReveal } from "./SmoothReveal";

const iconMap = {
  Layers,
  Compass,
  Network,
};

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28 border-t border-line bg-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="About Me" title={profile.about.heading} />
          </div>

          <SmoothReveal delay={0.08} className="lg:col-span-7 space-y-5">
            {profile.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "text-lg sm:text-xl leading-relaxed text-ink font-normal"
                    : "text-base leading-[1.75] text-ink-muted"
                }
              >
                {paragraph}
              </p>
            ))}
          </SmoothReveal>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
          {profile.about.pillars.map((pillar, index) => {
            const Icon = iconMap[pillar.icon];
            return (
              <SmoothReveal key={pillar.number} delay={index * 0.06} className="h-full">
                <article className="h-full rounded-2xl border border-line bg-surface-soft/75 p-7 transition-all duration-300 hover:border-accent-primary/30 hover:bg-white hover:shadow-card flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-medium tracking-[0.18em] text-accent-primary">
                        {pillar.number} — {pillar.title}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-100 bg-white text-accent-primary">
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-ink">
                      {pillar.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-line">
                    {pillar.domains.map((domain) => (
                      <span
                        key={domain}
                        className="rounded-md bg-white border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted"
                      >
                        {domain}
                      </span>
                    ))}
                  </div>
                </article>
              </SmoothReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
