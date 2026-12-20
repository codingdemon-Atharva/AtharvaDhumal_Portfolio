import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-obsidian px-6 text-center">
      <div className="max-w-md rounded-3xl glass-panel p-10">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent-primary">
          404 · Not Found
        </span>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink">
          Page Not Located
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          The page or project you requested does not exist.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return Home</span>
        </Link>
      </div>
    </main>
  );
}
