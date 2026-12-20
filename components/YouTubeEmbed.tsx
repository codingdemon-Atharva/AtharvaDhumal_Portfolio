"use client";

import React, { useState } from "react";
import { ExternalLink, Play } from "lucide-react";

interface YouTubeEmbedProps {
  videoId: string;
  title: string;
  youtubeUrl?: string;
}

export function YouTubeEmbed({ videoId, title, youtubeUrl }: YouTubeEmbedProps) {
  const watchUrl = youtubeUrl ?? `https://youtu.be/${videoId}`;
  const embedSrc = `https://www.youtube.com/embed/${videoId}?rel=0`;

  return (
    <div className="space-y-3">
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-line-strong bg-slate-900 shadow-card">
        <iframe
          src={embedSrc}
          title={title}
          className="absolute inset-0 h-full w-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
          Embedded Demo · Click play to watch inline
        </span>
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-primary hover:text-accent-secondary transition-colors"
        >
          <span>Watch on YouTube</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}

interface VideoThumbnailButtonProps {
  videoId: string;
  thumbnailUrl: string;
  fallbackImagePath?: string;
  title: string;
  onPlay: () => void;
}

export function VideoThumbnailButton({
  videoId,
  thumbnailUrl,
  fallbackImagePath,
  title,
  onPlay,
}: VideoThumbnailButtonProps) {
  const [src, setSrc] = useState(thumbnailUrl);

  const handleError = () => {
    const hqUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
    if (src !== hqUrl && src !== fallbackImagePath) {
      setSrc(hqUrl);
    } else if (fallbackImagePath && src !== fallbackImagePath) {
      setSrc(fallbackImagePath);
    }
  };

  return (
    <button
      type="button"
      onClick={onPlay}
      aria-label={`Play demo video for ${title}`}
      className="group/thumb relative block aspect-video w-full overflow-hidden bg-slate-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-inset"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={`${title} video thumbnail`}
        onError={handleError}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover/thumb:scale-[1.03]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/45 via-slate-950/10 to-transparent transition-opacity duration-300 group-hover/thumb:opacity-90" />

      <div className="absolute inset-0 flex items-center justify-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/95 px-4 py-2 text-xs font-semibold text-ink shadow-md transition-transform duration-300 group-hover/thumb:scale-105">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-primary text-white">
            <Play className="h-3 w-3 fill-current ml-0.5" />
          </span>
          <span>Play Demo</span>
        </span>
      </div>
    </button>
  );
}
