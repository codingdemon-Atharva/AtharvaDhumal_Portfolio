"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Clock3,
  ExternalLink,
  Play,
  ShieldCheck,
  Smartphone,
  Terminal,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import type { Project } from "@/data/projects";
import { VideoThumbnailButton } from "./YouTubeEmbed";

interface ProjectCardProps {
  project: Project;
  onPlayDemo: (project: Project) => void;
}

function StatusPill({ project }: { project: Project }) {
  if (project.statusTone === "published") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-emerald-700">
        <CheckCircle2 className="h-3 w-3" />
        {project.statusLabel}
      </span>
    );
  }
  if (project.statusTone === "in-dev") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-violet-50 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-violet-700">
        <Clock3 className="h-3 w-3" />
        {project.statusLabel}
      </span>
    );
  }
  if (project.statusTone === "prototype") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-sky-700">
        <Sparkles className="h-3 w-3" />
        {project.statusLabel}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-indigo-700">
      <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
      {project.statusLabel}
    </span>
  );
}

function PublishedProductVisual({ project }: { project: Project }) {
  if (project.visualKind === "safepaste") {
    return (
      <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-[#EEF2FF] via-[#F4F6FF] to-[#E9E5FF] p-6 flex flex-col justify-between border-b border-line">
        <div className="pointer-events-none absolute inset-0 arch-grid opacity-70" aria-hidden="true" />
        <div className="relative flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/80 bg-white/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-indigo-700">
            <Terminal className="h-3 w-3" />
            VS Code Marketplace
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-ink-subtle">
            Extension
          </span>
        </div>

        <div className="relative my-auto flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-indigo-200 bg-white shadow-sm text-accent-primary">
            <ShieldCheck className="h-7 w-7" strokeWidth={1.75} />
          </div>
          <div>
            <div className="font-display text-2xl font-semibold tracking-tight text-ink">
              SafePaste
            </div>
            <div className="text-xs text-ink-muted">
              Official Published Developer Tool
            </div>
          </div>
        </div>

        <div className="relative font-mono text-[10px] text-ink-subtle truncate">
          safepaste.safepaste
        </div>
      </div>
    );
  }

  if (project.visualKind === "agromedic") {
    return (
      <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-[#ECFDF5] via-[#F2F7FF] to-[#EFEBFF] p-6 flex flex-col justify-between border-b border-line">
        <div className="pointer-events-none absolute inset-0 arch-grid opacity-60" aria-hidden="true" />
        <div className="relative flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-700">
            <Smartphone className="h-3 w-3" />
            Google Play Store
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-ink-subtle">
            Android App
          </span>
        </div>

        <div className="relative my-auto flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-emerald-200/80 bg-white shadow-sm text-emerald-600">
            <Smartphone className="h-7 w-7" strokeWidth={1.75} />
          </div>
          <div>
            <div className="font-display text-2xl font-semibold tracking-tight text-ink">
              AgroMedic
            </div>
            <div className="text-xs text-ink-muted">
              Published on Google Play
            </div>
          </div>
        </div>

        <div className="relative font-mono text-[10px] text-ink-subtle truncate">
          agromedic.myapp
        </div>
      </div>
    );
  }

  // BNBEE minimal showcase card
  return (
    <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-[#F8FAFE] via-[#EEF2FF] to-[#F3F0FF] p-6 flex flex-col justify-between border-b border-line">
      <div className="pointer-events-none absolute inset-0 arch-grid opacity-70" aria-hidden="true" />
      <div className="relative flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-white/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
          External Showcase
        </span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-ink-subtle">
          Project {project.number}
        </span>
      </div>

      <div className="relative my-auto">
        <div className="font-display text-3xl font-semibold tracking-[-0.03em] text-ink">
          {project.title}
        </div>
        <div className="mt-1 text-xs text-ink-muted">
          Software Development Showcase
        </div>
      </div>

      <div className="relative font-mono text-[10px] text-ink-subtle">
        Details pending full documentation
      </div>
    </div>
  );
}

export function ProjectCard({ project, onPlayDemo }: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="group relative h-full overflow-hidden rounded-3xl glass-panel glass-panel-hover flex flex-col"
    >
      {/* Top Preview Area: YouTube Thumbnail / Bespoke Image / Crisp Published Visual */}
      <div className="relative overflow-hidden border-b border-line">
        {project.youtube ? (
          <VideoThumbnailButton
            videoId={project.youtube.videoId}
            thumbnailUrl={project.youtube.thumbnailUrl}
            fallbackImagePath={project.imagePath}
            title={project.title}
            onPlay={() => onPlayDemo(project)}
          />
        ) : project.imagePath ? (
          <Link
            href={`/projects/${project.slug}`}
            className="relative block aspect-video w-full overflow-hidden bg-slate-950"
          >
            <Image
              src={project.imagePath}
              alt={project.imageAlt ?? project.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
            />
          </Link>
        ) : (
          <PublishedProductVisual project={project} />
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-subtle">
              {project.releaseGroup}
            </span>
            <StatusPill project={project} />
          </div>

          <h3 className="mt-4 font-display text-xl sm:text-[1.4rem] font-semibold tracking-tight text-ink">
            {project.title}
          </h3>

          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-accent-primary">
            {project.categoryLine}
          </p>

          <p className="mt-3 text-sm leading-[1.65] text-ink-muted">
            {project.shortDescription}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-line bg-surface-soft px-2.5 py-1 text-[11px] font-medium text-ink-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 pt-4 border-t border-line flex flex-wrap items-center gap-2.5">
          {project.youtube && (
            <button
              type="button"
              onClick={() => onPlayDemo(project)}
              className="inline-flex items-center gap-1.5 rounded-full bg-accent-primary px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#3A58E8]"
            >
              <Play className="h-3 w-3 fill-current" />
              <span>Play Demo</span>
            </button>
          )}

          {project.externalAction && (
            <a
              href={project.externalAction.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-accent-primary"
            >
              <span>{project.externalAction.label}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}

          <Link
            href={`/projects/${project.slug}`}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
              project.youtube || project.externalAction
                ? "border border-line-strong bg-white text-ink hover:border-accent-primary/45 hover:text-accent-primary"
                : "bg-ink text-white hover:bg-accent-primary"
            }`}
          >
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
