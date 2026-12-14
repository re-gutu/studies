"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { urlFor } from "@/sanity/image";
import type { STUDIES_INDEX_QUERY_RESULT } from "../../sanity.types";

type IndexListProps = {
  studies: STUDIES_INDEX_QUERY_RESULT;
};

export const IndexList = ({ studies }: IndexListProps) => {
  const [activeId, setActiveId] = useState<string | null>(
    studies[0]?._id ?? null
  );
  const activeStudy =
    studies.find((study) => study._id === activeId) ?? studies[0] ?? null;

  return (
    <div className="relative w-full grid grid-cols-3 gap-px">
      <div className="col-span-2 overflow-auto scroll-auto flex flex-col no-scrollbar">
        <div className="w-full grid grid-cols-1 gap-px bg-foreground">
          {studies.map((study) => (
            <Link
              key={study._id}
              href={`/${study.slug}`}
              onMouseEnter={() => setActiveId(study._id)}
              onFocus={() => setActiveId(study._id)}
              className="grid grid-cols-6 items-center bg-background p-3 px-6 hover:bg-foreground hover:text-background transition-colors"
            >
              <span className="col-span-3 font-medium flex items-center gap-2">
                {study.pinned && (
                  <span className="text-xs uppercase tracking-wider opacity-60">
                    [Pinned]
                  </span>
                )}
                {study.title}
              </span>
              <span className="col-span-2 flex flex-wrap gap-1.5 text-xs opacity-70">
                {study.tags?.map((tag) => (
                  <span key={tag._id}>#{tag.title}</span>
                ))}
              </span>
              <span className="col-span-1 text-right text-xs opacity-60">
                {study.studyDate ?? ""}
              </span>
            </Link>
          ))}
        </div>
      </div>
      <div className="col-span-1 h-full p-4 flex items-center justify-center overflow-hidden">
        <div className="relative w-full aspect-3/4 max-w-xs flex items-center justify-center border border-foreground/20 overflow-hidden bg-background">
          {activeStudy?.cover?.asset ? (
            <Image
              src={urlFor(activeStudy.cover).width(600).height(800).url()}
              alt={activeStudy.cover.alt ?? activeStudy.title ?? "Study cover"}
              fill
              sizes="(max-width: 768px) 100vw, 320px"
              className="object-cover"
            />
          ) : (
            <span className="text-xs opacity-50">No preview</span>
          )}
        </div>
      </div>
    </div>
  );
};
