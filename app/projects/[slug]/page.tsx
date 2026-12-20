import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  ExternalLink,
  Info,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import {
  BhuVistaInteractive3D,
  UnveilConsentConceptPreview,
} from "@/components/ProjectInteractiveVisuals";
import { getProjectBySlug, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="relative z-10 min-h-screen flex flex-col bg-obsidian">
      <Navbar isHome={false} />

      <main id="main-content" className="flex-1 pt-28 pb-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted transition-colors hover:text-accent-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Projects</span>
          </Link>

          <header className="mt-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-primary">
                {project.releaseGroup}
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-300" />
              <span className="rounded-full border border-line-strong bg-white px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                {project.statusLabel}
              </span>
            </div>

            <h1 className="mt-4 font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] text-ink">
              {project.title}
            </h1>

            {project.tagline && (
              <p className="mt-2.5 text-lg sm:text-xl font-medium text-accent-primary">
                &ldquo;{project.tagline}&rdquo;
              </p>
            )}

            <p className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
              {project.categoryLine}
            </p>

            {/* Primary External Action Button */}
            {project.externalAction && (
              <div className="mt-6">
                <a
                  href={project.externalAction.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-primary"
                >
                  <span>{project.externalAction.label}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            )}
          </header>

          {/* Embedded Playable YouTube Demo OR Bespoke Showcase Visual */}
          {project.youtube ? (
            <section className="mt-10" aria-label={`${project.title} Demo Video`}>
              <YouTubeEmbed
                videoId={project.youtube.videoId}
                title={project.youtube.title}
                youtubeUrl={project.youtube.url}
              />
            </section>
          ) : project.imagePath ? (
            <div className="mt-10 relative aspect-video w-full overflow-hidden rounded-3xl border border-line-strong bg-slate-950 shadow-card">
              <Image
                src={project.imagePath}
                alt={project.imageAlt ?? project.title}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
                priority
              />
            </div>
          ) : null}

          {/* Overview + Metadata Sidebar */}
          <section className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-4">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
                Overview
              </h2>
              {project.description.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-[1.75] text-ink-muted"
                >
                  {paragraph}
                </p>
              ))}

              {project.conciseNote && (
                <div className="mt-4 flex items-start gap-3 rounded-2xl border border-indigo-100 bg-accent-soft/60 p-4 text-sm text-ink-muted">
                  <Info className="h-4 w-4 shrink-0 text-accent-primary mt-0.5" />
                  <span>{project.conciseNote}</span>
                </div>
              )}
            </div>

            <aside className="lg:col-span-4">
              <div className="rounded-2xl glass-panel p-6 space-y-5">
                <div>
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-subtle">
                    Technologies
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-line-strong bg-surface-soft px-3 py-1 text-xs font-medium text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-line pt-4">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-subtle">
                    Categories
                  </h3>
                  <ul className="mt-2.5 space-y-1 text-sm text-ink-muted">
                    {project.categories.map((cat) => (
                      <li key={cat}>{cat}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </section>

          {/* Unveil: Development Status Breakdown + Interactive Sharing Preview */}
          {project.featureStatusBreakdown && (
            <section className="mt-14 space-y-7">
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
                  Development Status Breakdown
                </h2>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
                  {project.featureStatusBreakdown.note}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-2xl glass-panel p-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-accent-soft px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-accent-primary">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Core Foundation
                  </span>
                  <ul className="mt-5 space-y-4">
                    {project.featureStatusBreakdown.implemented.map((item) => (
                      <li key={item.label} className="border-b border-line pb-3.5 last:border-b-0 last:pb-0">
                        <h3 className="text-sm font-semibold text-ink">{item.label}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-ink-muted">{item.detail}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl glass-panel p-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-accent-lavender px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-accent-secondary">
                    <Clock3 className="h-3.5 w-3.5" />
                    Under Development
                  </span>
                  <ul className="mt-5 space-y-4">
                    {project.featureStatusBreakdown.inDevelopment.map((item) => (
                      <li key={item.label} className="border-b border-line pb-3.5 last:border-b-0 last:pb-0">
                        <h3 className="text-sm font-semibold text-ink">{item.label}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-ink-muted">{item.detail}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <UnveilConsentConceptPreview />
            </section>
          )}

          {/* BhuVista Interactive 3D Explorer */}
          {project.slug === "bhuvista" && (
            <section className="mt-14">
              <BhuVistaInteractive3D />
            </section>
          )}

          {/* Pipeline / Concept Flow */}
          {project.pipeline && (
            <section className="mt-14">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
                {project.pipeline.title}
              </h2>
              <div
                className={`mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 ${
                  project.pipeline.steps.length === 4
                    ? "lg:grid-cols-4"
                    : "lg:grid-cols-3"
                }`}
              >
                {project.pipeline.steps.map((step, index) => (
                  <div key={step.label} className="rounded-2xl glass-panel p-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-primary">
                      Step 0{index + 1}
                    </span>
                    <h3 className="mt-3 font-display text-base font-semibold text-ink">
                      {step.label}
                    </h3>
                    <p className="mt-1 text-xs text-ink-muted">{step.sublabel}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Architecture Highlights */}
          {project.architectureHighlights && (
            <section className="mt-14">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
                Technical Highlights
              </h2>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
                {project.architectureHighlights.map((highlight) => (
                  <div key={highlight.title} className="rounded-2xl glass-panel p-6">
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {highlight.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {highlight.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Key Features list (for non-status-split projects) */}
          {!project.featureStatusBreakdown && (
            <section className="mt-14">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
                Key Details
              </h2>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.keyFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3.5 text-sm text-ink"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-primary shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Next Project Navigation */}
          <div className="mt-16 border-t border-line pt-9 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-subtle">
                Next Project
              </span>
              <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                {nextProject.title}
              </h3>
            </div>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-primary self-start sm:self-auto"
            >
              <span>Explore {nextProject.title}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
