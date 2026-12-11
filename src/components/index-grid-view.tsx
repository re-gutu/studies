import React from "react";

export const IndexGrid = () => {
  return (
    <div className=" w-full bg-foreground/80 min-h-screen">
      <div className="w-full grid grid-cols-2 lg:grid-cols-6 bg- gap-px p-px">
        <div className="col-span-6 p-2 flex items-center justify-center bg-background">
          Navigation
        </div>

        <div className="col-span-6 p-8 flex items-center justify-center bg-background">
          Title
        </div>

        <div className="aspect-3/4 flex items-center justify-center text-background bg-">
          Catagory {1}
        </div>

        {Array.from({ length: 10 }).map((_, index) => (
          <div
            key={index}
            className="aspect-3/4 flex items-center justify-center bg-background"
          >
            Study {index + 1}
          </div>
        ))}

        <div className="aspect-3/4 flex items-center justify-center text-background bg-">
          Catagory {2}
        </div>

        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="aspect-3/4 flex items-center justify-center bg-background"
          >
            Study {index + 1}
          </div>
        ))}
      </div>
    </div>
  );
};
