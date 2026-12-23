"use client";

import {
  ViewTransition,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  type PointerEvent as ReactPointerEvent,
  type SyntheticEvent,
} from "react";
import { StudyVisual, getStudyVisualTransitionName } from "./study-visual";
import type { STUDIES_INDEX_QUERY_RESULT } from "../../sanity.types";

type Study = STUDIES_INDEX_QUERY_RESULT[number];

type DetailsViewProps = {
  study: Study;
  onClose: () => void;
};

function isInsideDialogContent(event: ReactPointerEvent<HTMLDialogElement>): boolean {
  return (
    event.target instanceof Element &&
    event.target.closest("[data-dialog-keep]") !== null
  );
}

/** Modal dialog presenting a study's expanded visual, details, metadata, and external links. */
export const DetailsView = ({ study, onClose }: DetailsViewProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const pressedOutsideRef = useRef(false);
  const closingRef = useRef(false);
  const titleId = useId();

  useLayoutEffect(() => {
    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  useEffect(() => {
    const previouslyFocused = previouslyFocusedRef.current;
    return () => {
      if (
        previouslyFocused &&
        previouslyFocused.isConnected &&
        document.activeElement === document.body
      ) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, []);

  const triggerClose = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    onClose();
  };

  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    triggerClose();
  };

  const handleNativeClose = () => {
    triggerClose();
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDialogElement>) => {
    pressedOutsideRef.current = !isInsideDialogContent(event);
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDialogElement>) => {
    const releasedOutside = !isInsideDialogContent(event);
    const shouldDismiss = pressedOutsideRef.current && releasedOutside;
    pressedOutsideRef.current = false;
    if (shouldDismiss) {
      triggerClose();
    }
  };

  const hasFooterContent = Boolean(
    study.details ||
      study.visual?.caption ||
      (study.tags && study.tags.length > 0) ||
      (study.technologies && study.technologies.length > 0) ||
      study.liveUrl ||
      study.sourceUrl
  );

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      onCancel={handleCancel}
      onClose={handleNativeClose}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="study-dialog fixed inset-0 m-0 h-dvh w-dvw max-h-none max-w-none overflow-y-auto border-0 bg-transparent p-5 sm:p-8 text-foreground shadow-none"
    >
      <div className="my-auto flex w-full max-w-2xl flex-col gap-5">
        <ViewTransition
          enter="dialog-text-top-enter"
          exit="dialog-text-top-exit"
          default="none"
        >
          <header
            data-dialog-keep
            className="flex items-start justify-between gap-4 pb-1"
          >
            <div className="min-w-0">
              {(study.pinned || study.studyDate) && (
                <div className="mb-1 flex flex-wrap items-center gap-2 text-xs opacity-70">
                  {study.pinned && (
                    <span className="uppercase tracking-wider font-medium">
                      [Pinned]
                    </span>
                  )}
                  {study.studyDate && <span>{study.studyDate}</span>}
                </div>
              )}
              <h1
                id={titleId}
                className="text-lg sm:text-xl font-medium leading-snug tracking-tight"
              >
                {study.title ?? "Untitled Study"}
              </h1>
            </div>

            <button
              type="button"
              onClick={triggerClose}
              autoFocus
              aria-label="Close study details"
              className="shrink-0 cursor-pointer border border-foreground/25 bg-background/40 backdrop-blur-md px-3 py-1.5 text-xs uppercase tracking-wider hover:bg-foreground hover:text-background transition-colors"
            >
              Close
            </button>
          </header>
        </ViewTransition>

        <div className="flex items-center justify-center py-1">
          <ViewTransition
            name={getStudyVisualTransitionName(study._id)}
            share="morph"
            enter="dialog-visual-enter"
            exit="dialog-visual-exit"
            default="none"
          >
            <div
              data-dialog-keep
              className="relative w-[min(82vw,42dvh,27rem)] aspect-3/4 overflow-hidden bg-background shadow-[0_24px_60px_-15px_rgba(0,0,0,0.3)] ring-1 ring-foreground/15"
            >
              <StudyVisual
                visual={study.visual}
                title={study.title}
                sizes="(max-width: 640px) 82vw, 432px"
                className="object-cover"
                fallback={
                  <span className="flex h-full w-full items-center justify-center text-xs opacity-50">
                    No preview
                  </span>
                }
              />
            </div>
          </ViewTransition>
        </div>

        {hasFooterContent && (
          <ViewTransition
            enter="dialog-text-bottom-enter"
            exit="dialog-text-bottom-exit"
            default="none"
          >
            <footer data-dialog-keep className="flex flex-col gap-4 pt-1">
              {study.visual?.caption && (
                <p className="text-xs opacity-65">{study.visual.caption}</p>
              )}

              {study.details && (
                <p className="whitespace-pre-line text-sm leading-relaxed opacity-95">
                  {study.details}
                </p>
              )}

              {((study.tags && study.tags.length > 0) ||
                (study.technologies && study.technologies.length > 0)) && (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                  {study.tags && study.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 opacity-80">
                      {study.tags.map((tag) => (
                        <span key={tag._id}>#{tag.name}</span>
                      ))}
                    </div>
                  )}

                  {study.technologies && study.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {study.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-foreground/20 bg-background/35 backdrop-blur-md px-2 py-0.5 opacity-85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {(study.liveUrl || study.sourceUrl) && (
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {study.liveUrl && (
                    <a
                      href={study.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-foreground text-background px-3.5 py-2 text-xs font-medium uppercase tracking-wider hover:opacity-85 transition-opacity"
                    >
                      Hosted Study
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}

                  {study.sourceUrl && (
                    <a
                      href={study.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-foreground/25 bg-background/40 backdrop-blur-md px-3.5 py-2 text-xs font-medium uppercase tracking-wider hover:bg-foreground hover:text-background transition-colors"
                    >
                      Source Code
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              )}
            </footer>
          </ViewTransition>
        )}
      </div>
    </dialog>
  );
};
