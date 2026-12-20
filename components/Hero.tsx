"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { profile } from "@/data/profile";

const HeroConstellation3D = dynamic(
  () => import("./HeroConstellation3D").then((m) => m.HeroConstellation3D),
  { ssr: false }
);

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[92svh] flex items-center pt-28 pb-16 overflow-hidden bg-gradient-to-b from-white via-[#F8FAFE] to-[#F3F6FD]"
    >
      {/* Subtle architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 arch-grid [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_82%)]"
        aria-hidden="true"
      />

      {/* Restrained 3D node geometry */}
      <HeroConstellation3D />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent-primary/20 bg-white/90 px-3.5 py-1.5 shadow-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent-primary" />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                Interdisciplinary Developer
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-6xl lg:text-[4.2rem] font-semibold tracking-[-0.035em] leading-[1.04] text-ink"
            >
              {profile.hero.heading}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 text-sm sm:text-base font-medium text-accent-primary leading-relaxed"
            >
              {profile.headline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-2xl text-base sm:text-[1.08rem] leading-[1.7] text-ink-muted"
            >
              {profile.hero.subline}
            </motion.p>

            {/* Technical domain pills */}
            <motion.ul
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Engineering Domains"
              className="mt-7 flex flex-wrap gap-2"
            >
              {profile.hero.interests.map((interest) => (
                <li
                  key={interest}
                  className="rounded-full border border-line-strong bg-white/90 px-3 py-1 text-xs font-medium text-ink-muted"
                >
                  {interest}
                </li>
              ))}
            </motion.ul>

            {/* Primary Actions & Socials */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Link
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition-all hover:bg-accent-primary"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </Link>

              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-white px-6 py-3 text-sm font-medium text-ink transition-all hover:border-accent-primary/45 hover:text-accent-primary"
              >
                <span>Contact Me</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={profile.contact.github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-white text-ink-muted transition-colors hover:border-accent-primary/45 hover:text-accent-primary"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={profile.contact.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-white text-ink-muted transition-colors hover:border-accent-secondary/45 hover:text-accent-secondary"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Avatar Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[430px] aspect-square">
              {/* Soft border frame harmonizing directly with uploaded avatar colors */}
              <div className="relative h-full w-full overflow-hidden rounded-[2.25rem] border border-indigo-100 bg-white p-2 shadow-card">
                <div className="relative h-full w-full overflow-hidden rounded-[1.8rem] bg-[#EEF3FF]">
                  <Image
                    src={profile.avatarUrl}
                    alt={`${profile.name} portrait`}
                    fill
                    priority
                    sizes="(max-width: 640px) 340px, (max-width: 1024px) 400px, 430px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
