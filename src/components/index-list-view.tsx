"use client";

import { ViewTransition, startTransition, useState } from "react";
import { StudyVisual, getStudyVisualTransitionName } from "./study-visual";
import type { STUDIES_INDEX_QUERY_RESULT } from "../../sanity.types";

type Study = STUDIES_INDEX_QUERY_RESULT[number];

type IndexListProps = {
  studies: STUDIES_INDEX_QUERY_RESULT;
  selectedStudyId: string | null;
  onSelectStudy: (study: Study) => void;
};

export const IndexList = ({
  studies,
  selectedStudyId,
  onSelectStudy,
}: IndexListProps) => {
  const [activeId, setActiveId] = useState<string | null>(
    studies[0]?._id ?? null
  );
  const activeStudy =
    studies.find((study) => study._id === activeId) ?? studies[0] ?? null;

  const isActiveSelected =
    activeStudy !== null && selectedStudyId === activeStudy._id;

  const handleOpenStudy = (study: Study) => {
    startTransition(() => {
      setActiveId(study._id);
      onSelectStudy(study);
    });
  };

  const previewNode = (
    <div className="relative h-full w-full overflow-hidden">
      <StudyVisual
        visual={activeStudy?.visual ?? null}
        title={activeStudy?.title ?? null}
        sizes="(max-width: 768px) 100vw, 320px"
        interactive={false}
        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        fallback={
          <span className="flex h-full w-full items-center justify-center text-xs opacity-50">
            No preview
          </span>
        }
      />
    </div>
  );

  return (
    <div className="relative w-full grid grid-cols-3 gap-px">
      <div className="col-span-2 overflow-auto scroll-auto flex flex-col no-scrollbar">
        <div className="w-full grid grid-cols-1 gap-px bg-foreground">
          {studies.map((study) => (
            <div
              key={study._id}
              onMouseEnter={() => setActiveId(study._id)}
              className="relative grid grid-cols-6 items-center bg-background p-3 px-6 hover:bg-foreground hover:text-background transition-colors"
            >
              <button
                type="button"
                onClick={() => handleOpenStudy(study)}
                onFocus={() => setActiveId(study._id)}
                aria-label={`View details for ${study.title ?? "study"}`}
                className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground"
              />

              <span className="col-span-3 font-medium flex items-center gap-2 relative z-20 pointer-events-none">
                {study.pinned && (
                  <span className="text-xs uppercase tracking-wider opacity-60">
                    [Pinned]
                  </span>
                )}
                {study.liveUrl ? (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pointer-events-auto underline-offset-4 hover:underline"
                  >
                    {study.title ?? "Untitled Study"}
                  </a>
                ) : (
                  <span>{study.title}</span>
                )}
              </span>

              <span className="col-span-2 flex flex-wrap gap-1.5 text-xs opacity-70 relative z-10 pointer-events-none">
                {study.tags?.map((tag) => (
                  <span key={tag._id}>#{tag.name}</span>
                ))}
              </span>

              <span className="col-span-1 text-right text-xs opacity-60 relative z-10 pointer-events-none">
                {study.studyDate ?? ""}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="col-span-1 h-full p-4 flex items-center justify-center overflow-hidden">
        {activeStudy ? (
          <button
            type="button"
            onClick={() => onSelectStudy(activeStudy)}
            aria-label={`View details for ${activeStudy.title ?? "study"}`}
            className="group relative w-full aspect-3/4 max-w-xs flex items-center justify-center border border-foreground/20 overflow-hidden bg-background cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            {isActiveSelected ? (
              previewNode
            ) : (
              <ViewTransition
                name={getStudyVisualTransitionName(activeStudy._id)}
                share="morph"
                default="none"
              >
                {previewNode}
              </ViewTransition>
            )}
          </button>
        ) : (
          <div className="relative w-full aspect-3/4 max-w-xs flex items-center justify-center border border-foreground/20 overflow-hidden bg-background">
            <span className="text-xs opacity-50">No preview</span>
          </div>
        )}
      </div>
    </div>
  );
};
