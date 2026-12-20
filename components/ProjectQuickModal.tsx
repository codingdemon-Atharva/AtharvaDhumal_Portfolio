"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Clock3, ExternalLink, X } from "lucide-react";
import type { Project } from "@/data/projects";
import { YouTubeEmbed } from "./YouTubeEmbed";

interface ProjectQuickModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectQuickModal({ project, onClose }: ProjectQuickModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-900/55 p-4 sm:p-6 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-line-strong bg-white p-6 sm:p-8 shadow-2xl"
          >
            {/* Header row */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-primary">
                    {project.releaseGroup}
                  </span>
                  <span className="rounded-full border border-line bg-surface-soft px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    {project.statusLabel}
                  </span>
                </div>
                <h3
                  id="quick-modal-title"
                  className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink"
                >
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                  {project.categoryLine}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface-soft text-ink-muted transition-colors hover:border-accent-primary/45 hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Embedded YouTube Player OR Showcase Image */}
            <div className="mt-6">
              {project.youtube ? (
                <YouTubeEmbed
                  videoId={project.youtube.videoId}
                  title={project.youtube.title}
                  youtubeUrl={project.youtube.url}
                />
              ) : project.imagePath ? (
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-line bg-slate-950">
                  <Image
                    src={project.imagePath}
                    alt={project.imageAlt ?? project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 720px"
                    className="object-cover"
                  />
                </div>
              ) : null}
            </div>

            <div className="mt-6 space-y-3 text-sm sm:text-[0.95rem] leading-relaxed text-ink-muted">
              {project.description.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {project.featureStatusBreakdown && (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="rounded-2xl border border-indigo-100 bg-accent-soft/60 p-4">
                  <h4 className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent-primary">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Core Foundation
                  </h4>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-ink-muted">
                    {project.featureStatusBreakdown.implemented.map((item) => (
                      <li key={item.label}>• {item.label}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-violet-100 bg-accent-lavender/65 p-4">
                  <h4 className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent-secondary">
                    <Clock3 className="h-3.5 w-3.5" />
                    Under Development
                  </h4>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-ink-muted">
                    {project.featureStatusBreakdown.inDevelopment.map((item) => (
                      <li key={item.label}>• {item.label}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-line bg-surface-soft px-3 py-1 text-[11px] font-medium text-ink-muted"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 pt-5 border-t border-line flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-medium text-ink-muted hover:text-ink transition-colors"
              >
                Close
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                {project.externalAction && (
                  <a
                    href={project.externalAction.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-white px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-accent-primary/45 hover:text-accent-primary"
                  >
                    <span>{project.externalAction.label}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <Link
                  href={`/projects/${project.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2 text-xs sm:text-sm font-medium text-white transition-colors hover:bg-accent-primary"
                >
                  <span>Open Full Page</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
