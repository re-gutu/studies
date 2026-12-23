"use client";

import { startTransition, useState } from "react";
import Intro from "./intro";
import { IndexView } from "./index-view";
import { DetailsView } from "./details-view";
import { DURATION, useTwoStepScroll } from "@/lib/use-two-step-scroll";
import type { STUDIES_INDEX_QUERY_RESULT } from "../../sanity.types";

type HomeViewProps = {
  studies: STUDIES_INDEX_QUERY_RESULT;
};

const HomeView = ({ studies }: HomeViewProps) => {
  const [selectedStudyId, setSelectedStudyId] = useState<string | null>(null);

  const selectedStudy =
    studies.find((study) => study._id === selectedStudyId) ?? null;

  const { rootRef, introRef, indexRef, position, introHeight, goTo } =
    useTwoStepScroll(!selectedStudy);

  const handleSelectStudy = (study: STUDIES_INDEX_QUERY_RESULT[number]) => {
    startTransition(() => {
      setSelectedStudyId(study._id);
    });
  };

  const handleCloseDetails = () => {
    startTransition(() => {
      setSelectedStudyId(null);
    });
  };

  return (
    <div className="w-full p-0">
      <div ref={rootRef} className="h-dvh overflow-clip">
        <div
          className="h-full transition-transform ease-in-out motion-reduce:transition-none"
          style={{
            transform: `translateY(${position === "index" ? -introHeight : 0}px)`,
            transitionDuration: `${DURATION}ms`,
          }}
        >
          <div ref={introRef}>
            <Intro />
          </div>
          <div
            ref={indexRef}
            className={`h-dvh overscroll-contain ${
              position === "index" ? "overflow-y-auto" : "overflow-hidden"
            }`}
            // Keyboard users tabbing into the index bring it into view
            onFocus={(e) => {
              if (e.target.matches(":focus-visible")) goTo("index");
            }}
          >
            <IndexView
              studies={studies}
              selectedStudyId={selectedStudyId}
              onSelectStudy={handleSelectStudy}
            />
          </div>
        </div>
      </div>
      {selectedStudy && (
        <DetailsView study={selectedStudy} onClose={handleCloseDetails} />
      )}
    </div>
  );
};

export default HomeView;
