import Image from "next/image";
import type { ReactNode } from "react";
import { urlFor } from "@/sanity/image";
import type { STUDIES_INDEX_QUERY_RESULT } from "../../sanity.types";

type StudyVisualData = STUDIES_INDEX_QUERY_RESULT[number]["visual"];

type StudyVisualProps = {
  visual: StudyVisualData;
  title: string | null;
  sizes: string;
  className?: string;
  interactive?: boolean;
  fallback?: ReactNode;
};

/** Returns a valid CSS custom-ident for a study's shared ViewTransition name. */
export function getStudyVisualTransitionName(studyId: string): string {
  return `study-visual-${studyId.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
}

const DIRECT_VIDEO_EXTENSIONS = /\.(mp4|webm|mov|ogg)(\?.*)?$/i;

function getEmbedUrl(rawUrl: string): string | null {
  try {
    const url = new URL(rawUrl);
    const host = url.hostname.replace(/^www\./, "");

    if (host === "youtube.com" || host === "m.youtube.com") {
      const videoId = url.searchParams.get("v");
      if (videoId) return `https://www.youtube.com/embed/${videoId}`;
      if (url.pathname.startsWith("/embed/")) return rawUrl;
    }

    if (host === "youtu.be") {
      const videoId = url.pathname.slice(1);
      if (videoId) return `https://www.youtube.com/embed/${videoId}`;
    }

    if (host === "vimeo.com") {
      const videoId = url.pathname.split("/").filter(Boolean)[0];
      if (videoId) return `https://player.vimeo.com/video/${videoId}`;
    }

    if (host === "player.vimeo.com" && url.pathname.startsWith("/video/")) {
      return rawUrl;
    }
  } catch {
    return null;
  }

  return null;
}

/** Renders a study's image or video visual, with an optional fallback when no media is available. */
export const StudyVisual = ({
  visual,
  title,
  sizes,
  className = "object-cover",
  interactive = true,
  fallback = null,
}: StudyVisualProps) => {
  if (visual?.mediaType === "video" && visual.videoUrl) {
    if (DIRECT_VIDEO_EXTENSIONS.test(visual.videoUrl)) {
      return (
        <video
          src={visual.videoUrl}
          aria-label={visual.alt ?? title ?? "Study video"}
          autoPlay
          loop
          muted
          playsInline
          className={`absolute inset-0 h-full w-full ${className}`}
        />
      );
    }

    const embedUrl = getEmbedUrl(visual.videoUrl);
    if (embedUrl) {
      return (
        <iframe
          src={embedUrl}
          title={visual.alt ?? title ?? "Study video"}
          allow="autoplay; fullscreen; picture-in-picture"
          tabIndex={interactive ? undefined : -1}
          className={`absolute inset-0 h-full w-full border-0 ${
            interactive ? "" : "pointer-events-none"
          }`}
        />
      );
    }

    return (
      <div className="flex h-full w-full items-center justify-center p-4 text-center text-xs opacity-70">
        Video: {visual.caption ?? visual.alt ?? "External link"}
      </div>
    );
  }

  if (visual?.image?.asset) {
    return (
      <Image
        src={urlFor(visual.image).width(900).height(1200).url()}
        alt={visual.alt ?? title ?? "Study cover"}
        fill
        sizes={sizes}
        className={className}
      />
    );
  }

  return <>{fallback}</>;
};
