"use client";

import React, { useState } from "react";
import { Mail, Github, Linkedin, Check, Copy, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { SmoothReveal } from "./SmoothReveal";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-28 border-t border-line bg-gradient-to-b from-[#F8FAFE] to-[#EEF2FC]"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SmoothReveal className="rounded-3xl border border-indigo-100 bg-white p-8 sm:p-12 lg:p-14 text-center shadow-card">
          <div className="mx-auto inline-flex items-center gap-3 mb-5">
            <span className="h-[2px] w-7 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent-primary">
              Get In Touch
            </span>
            <span className="h-[2px] w-7 rounded-full bg-gradient-to-l from-accent-primary to-accent-secondary" />
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-[3rem] font-semibold tracking-[-0.03em] leading-[1.1] text-ink max-w-3xl mx-auto">
            {profile.contact.heading}
          </h2>

          <p className="mt-5 max-w-2xl mx-auto text-base sm:text-[1.05rem] leading-relaxed text-ink-muted">
            {profile.contact.supportingText}
          </p>

          {/* Primary Contact Actions */}
          <div className="mt-9 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            <a
              href={profile.contact.email.href}
              className="group rounded-2xl border border-line-strong bg-surface-soft/70 p-5 transition-all hover:border-accent-primary/45 hover:bg-white hover:shadow-card"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent-primary">
                  <Mail className="h-[18px] w-[18px]" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-ink-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-primary" />
              </div>
              <div className="mt-4 font-display text-base font-semibold text-ink">
                Email Me
              </div>
              <div className="mt-1 text-xs text-ink-muted break-all">
                {profile.contact.email.address}
              </div>
            </a>

            <a
              href={profile.contact.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-line-strong bg-surface-soft/70 p-5 transition-all hover:border-accent-primary/45 hover:bg-white hover:shadow-card"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent-primary">
                  <Github className="h-[18px] w-[18px]" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-ink-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-primary" />
              </div>
              <div className="mt-4 font-display text-base font-semibold text-ink">
                GitHub Profile
              </div>
              <div className="mt-1 text-xs text-ink-muted truncate">
                @{profile.contact.github.handle}
              </div>
            </a>

            <a
              href={profile.contact.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-line-strong bg-surface-soft/70 p-5 transition-all hover:border-accent-secondary/45 hover:bg-white hover:shadow-card"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-lavender text-accent-secondary">
                  <Linkedin className="h-[18px] w-[18px]" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-ink-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-secondary" />
              </div>
              <div className="mt-4 font-display text-base font-semibold text-ink">
                LinkedIn Profile
              </div>
              <div className="mt-1 text-xs text-ink-muted truncate">
                in/{profile.contact.linkedin.handle}
              </div>
            </a>
          </div>

          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-white px-5 py-2.5 text-xs font-medium text-ink transition-colors hover:border-accent-primary/45 hover:text-accent-primary"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-ink-muted" />
                  <span>Copy Email Address</span>
                </>
              )}
            </button>
          </div>
        </SmoothReveal>
      </div>
    </section>
  );
}
