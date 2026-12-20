"use client";

import React from "react";
import { motion } from "framer-motion";

interface SmoothRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}

export function SmoothReveal({
  children,
  delay = 0,
  className,
  yOffset = 14,
}: SmoothRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className = "",
}: SectionHeadingProps) {
  return (
    <SmoothReveal className={`max-w-3xl ${className}`}>
      <div className="mb-4 inline-flex items-center gap-3">
        <span className="h-[2px] w-7 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary" />
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent-primary">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.03em] text-ink leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-[1.05rem] text-ink-muted leading-relaxed">
          {description}
        </p>
      )}
    </SmoothReveal>
  );
}
