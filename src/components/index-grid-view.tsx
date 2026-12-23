"use client";

import { ViewTransition } from "react";
import { StudyVisual, getStudyVisualTransitionName } from "./study-visual";
import type { STUDIES_INDEX_QUERY_RESULT } from "../../sanity.types";

type Study = STUDIES_INDEX_QUERY_RESULT[number];

type IndexGridProps = {
  studies: STUDIES_INDEX_QUERY_RESULT;
  selectedStudyId: string | null;
  onSelectStudy: (study: Study) => void;
};

export const IndexGrid = ({
  studies,
  selectedStudyId,
  onSelectStudy,
}: IndexGridProps) => {
  return (
    <div className="relative w-full overflow-auto scroll-auto no-scrollbar">
      <div className="w-full min-h-screen">
        <div className="bg-foreground">
          <div className="w-full grid grid-cols-2 lg:grid-cols-6 gap-px">
            {studies.map((study) => {
              const isSelected = selectedStudyId === study._id;
              const visualNode = (
                <div className="absolute inset-0 overflow-hidden">
                  <StudyVisual
                    visual={study.visual}
                    title={study.title}
                    sizes="(max-width: 1024px) 50vw, 16vw"
                    interactive={false}
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              );

              return (
                <div
                  key={study._id}
                  className="group relative aspect-3/4 flex flex-col justify-between bg-background overflow-hidden"
                >
                  {isSelected ? (
                    visualNode
                  ) : (
                    <ViewTransition
                      name={getStudyVisualTransitionName(study._id)}
                      share="morph"
                      default="none"
                    >
                      {visualNode}
                    </ViewTransition>
                  )}

                  <button
                    type="button"
                    onClick={() => onSelectStudy(study)}
                    aria-label={`View details for ${study.title ?? "study"}`}
                    className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground"
                  />

                  <div className="relative z-10 pointer-events-none flex items-center justify-between p-3 text-xs bg-background/85">
                    <span>{study.studyDate ?? ""}</span>
                    {study.pinned && (
                      <span className="uppercase tracking-wider font-medium">
                        Pinned
                      </span>
                    )}
                  </div>

                  <div className="relative z-20 pointer-events-none p-3 bg-background/90">
                    {study.liveUrl ? (
                      <a
                        href={study.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pointer-events-auto inline-block font-medium leading-snug underline-offset-4 hover:underline"
                      >
                        {study.title ?? "Untitled Study"}
                      </a>
                    ) : (
                      <div className="font-medium leading-snug">
                        {study.title}
                      </div>
                    )}
                    {study.tags && study.tags.length > 0 && (
                      <div className="mt-1 flex flex-wrap gap-1 text-xs opacity-70">
                        {study.tags.map((tag) => (
                          <span key={tag._id}>#{tag.name}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
