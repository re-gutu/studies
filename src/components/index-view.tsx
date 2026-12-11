"use client";

import { IndexGrid } from "./index-grid-view";
import { IndexList } from "./index-list-view";
import { useState } from "react";

export const IndexView = () => {
  const [view, setView] = useState<"grid" | "list">("list");

  return (
    <div className="bg- h-dvh flex flex-col overflow-hidden">
      <div className="sticky top-0 z-10">
        <div className="shrink-0 w-full grid grid-cols-6 gap- mt-px bg-background">
          <div className="col-span-4 p-2">Navigation</div>

          <button
            type="button"
            onClick={() => setView("grid")}
            aria-pressed={view === "grid"}
            className={`text-left cursor-pointer transition-opacity p-2 ${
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
            className={`text-left cursor-pointer transition-opacity p-2 ${
              view === "list"
                ? "font-bold bg-foreground text-background"
                : "opacity-60 hover:opacity-100"
            }`}
          >
            List
          </button>
        </div>

        <div className="w-full p-8 flex items-center justify-center bg-background border border-y border-x-0 border-b-0">
          Title
        </div>
      </div>
      <div className="flex-1 min-h-0 flex bg-">
        {view === "grid" ? <IndexGrid /> : <IndexList />}
      </div>{" "}
    </div>
  );
};
