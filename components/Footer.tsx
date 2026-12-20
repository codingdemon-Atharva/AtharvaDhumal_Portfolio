import React from "react";
import Link from "next/link";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white py-9">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-2.5 text-center sm:text-left">
          <span className="font-display text-sm font-semibold tracking-tight text-ink">
            {profile.name}
          </span>
          <span className="hidden sm:inline text-slate-300">·</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
            {profile.tagline}
          </span>
        </div>

        <div className="flex items-center gap-5 text-xs text-ink-muted">
          <Link href="/#projects" className="hover:text-accent-primary transition-colors">
            Projects
          </Link>
          <Link href="/#certificates" className="hover:text-accent-primary transition-colors">
            Certificates
          </Link>
          <Link href="/#journey" className="hover:text-accent-primary transition-colors">
            Journey
          </Link>
          <a
            href={profile.contact.github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent-primary transition-colors"
          >
            GitHub
          </a>
          <a
            href={profile.contact.linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent-primary transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
