import React from "react";

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-obsidian px-6">
      <div className="flex flex-col items-center gap-3.5">
        <div className="h-9 w-9 rounded-full border-2 border-indigo-100 border-t-accent-primary animate-spin" />
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
          Loading
        </span>
      </div>
    </div>
  );
}
