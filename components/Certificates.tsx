"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Award, ExternalLink, Maximize2, X, Copy, Check } from "lucide-react";
import { certificates, type Certificate } from "@/data/certificates";
import { SectionHeading, SmoothReveal } from "./SmoothReveal";

export function Certificates() {
  const [activeCert, setActiveCert] = useState<Certificate | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!activeCert) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveCert(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeCert]);

  const handleCopyCredential = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === id ? null : curr));
      }, 2000);
    } catch {
      // Ignore clipboard permission failures gracefully.
    }
  };

  return (
    <section
      id="certificates"
      className="relative py-24 sm:py-28 border-t border-line bg-obsidian"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Certificates"
          title="Verified Course Completions."
          description="Certificates awarded to Atharva Dhumal — click either card to inspect full resolution or open the original document."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {certificates.map((cert, index) => (
            <SmoothReveal key={cert.id} delay={index * 0.06} className="h-full">
              <article className="group h-full overflow-hidden rounded-3xl glass-panel glass-panel-hover flex flex-col">
                {/* Clickable Certificate Preview */}
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  aria-label={`Inspect ${cert.title} certificate`}
                  className="relative block aspect-[1.414/1] w-full overflow-hidden border-b border-line bg-white text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-inset"
                >
                  <Image
                    src={cert.previewImage}
                    alt={cert.previewAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain bg-[#FAFBF7] p-2 sm:p-3 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-slate-900/0 transition-colors duration-300 group-hover:bg-slate-900/10" />
                  <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-white/95 px-3 py-1.5 text-[11px] font-medium text-ink shadow-sm opacity-95 transition-transform duration-200 group-hover:scale-105">
                    <Maximize2 className="h-3.5 w-3.5 text-accent-primary" />
                    <span>Inspect</span>
                  </span>
                </button>

                {/* Certificate Metadata */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface-soft px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                        <Award
                          className={`h-3 w-3 ${
                            cert.accent === "secondary"
                              ? "text-accent-secondary"
                              : "text-accent-primary"
                          }`}
                        />
                        {cert.issuer}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-subtle">
                        Certificate {cert.index}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl sm:text-2xl font-semibold tracking-tight text-ink">
                      {cert.title}
                    </h3>

                    <p className="mt-1 text-sm text-ink-muted">
                      {cert.subtitle} · Signed by {cert.signatory}
                    </p>

                    {/* Credential ID row */}
                    <div className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-xl border border-line bg-surface-soft px-3 py-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                        ID:
                      </span>
                      <span className="font-mono text-[11px] text-ink break-all">
                        {cert.credentialId}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyCredential(cert.credentialId)}
                        aria-label={`Copy credential ID for ${cert.title}`}
                        className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium text-ink-muted transition-colors hover:bg-white hover:text-accent-primary"
                      >
                        {copiedId === cert.credentialId ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-600" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 pt-4 border-t border-line flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveCert(cert)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-accent-primary"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span>View Full Size</span>
                    </button>

                    <a
                      href={cert.fullFileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-white px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-accent-primary/45 hover:text-accent-primary"
                    >
                      <span>Open {cert.fileType}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            </SmoothReveal>
          ))}
        </div>
      </div>

      {/* Full-Resolution Lightbox Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveCert(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-900/65 p-4 sm:p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl border border-line-strong bg-white p-5 sm:p-7 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent-primary">
                    {activeCert.issuer} · {activeCert.subtitle}
                  </span>
                  <h3
                    id="certificate-modal-title"
                    className="mt-1 font-display text-xl sm:text-2xl font-semibold text-ink"
                  >
                    {activeCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certificate preview"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface-soft text-ink-muted hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 relative aspect-[1.414/1] w-full overflow-hidden rounded-2xl border border-line bg-[#FAFBF7]">
                <Image
                  src={activeCert.previewImage}
                  alt={activeCert.previewAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-line">
                <span className="font-mono text-[11px] text-ink-muted break-all">
                  Credential ID: {activeCert.credentialId}
                </span>
                <a
                  href={activeCert.fullFileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-accent-primary"
                >
                  <span>Open Original {activeCert.fileType}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
