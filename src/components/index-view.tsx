"use client";

import { IndexGrid } from "./index-grid-view";
import { IndexList } from "./index-list-view";
import { useState } from "react";
import type { STUDIES_INDEX_QUERY_RESULT } from "../../sanity.types";

type Study = STUDIES_INDEX_QUERY_RESULT[number];

type IndexViewProps = {
  studies: STUDIES_INDEX_QUERY_RESULT;
  selectedStudyId: string | null;
  onSelectStudy: (study: Study) => void;
};

export const IndexView = ({
  studies,
  selectedStudyId,
  onSelectStudy,
}: IndexViewProps) => {
  const [view, setView] = useState<"grid" | "list">("list");

  return (
    <div className="bg- h-dvh flex flex-col overflow-hidden p-0">
      <div className="sticky top-0 z-10">
        <div className="shrink-0 w-full grid grid-cols-6 gap- bg-background">
          <div className="col-span-4 p-1">Navigation</div>

          <button
            type="button"
            onClick={() => setView("grid")}
            aria-pressed={view === "grid"}
            className={`text-left cursor-pointer transition-opacity p-1 ${
              view === "grid"
                ? "font-bold bg-foreground text-background"
                : "opacity-60 hover:opacity-100"
            }`}
          >
            Grid
          </button>

          <button
            type="button"
            onClick={() => setView("list")}
            aria-pressed={view === "list"}
            className={`text-left cursor-pointer transition-opacity p-1 ${
              view === "list"
                ? "font-bold bg-foreground text-background"
                : "opacity-60 hover:opacity-100"
            }`}
          >
            List
          </button>
        </div>

        <div className="w-full p-6 flex items-center justify-center bg-background border border-y border-x-0">
          Studies
        </div>
      </div>
      <div className="flex-1 min-h-0 flex bg-">
        {view === "grid" ? (
          <IndexGrid
            studies={studies}
            selectedStudyId={selectedStudyId}
            onSelectStudy={onSelectStudy}
          />
        ) : (
          <IndexList
            studies={studies}
            selectedStudyId={selectedStudyId}
            onSelectStudy={onSelectStudy}
          />
        )}
      </div>
    </div>
  );
};
