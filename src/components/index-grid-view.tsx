import React from "react";

export const IndexGrid = () => {
  return (
    <div className="relative w-full overflow-auto scroll-auto no-scrollbar">
      <div className=" w-full min-h-screen">
        <div className="bg-foreground">
          <div className="w-full grid grid-cols-2 lg:grid-cols-6 bg- gap-px">
            <div className="aspect-3/4 flex items-center justify-center text- bg-background">
              [ Catagory {1} ]
            </div>

            {Array.from({ length: 10 }).map((_, index) => (
              <div
                key={index}
                className="aspect-3/4 flex items-center justify-center bg-background"
              >
                Study {index + 1}
              </div>
            ))}

            <div className="aspect-3/4 flex items-center justify-center text- bg-background">
             [ Catagory {2} ]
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
      </div>
    </div>
  );
};
