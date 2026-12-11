import React from "react";

export const IndexList = () => {
  return (
    <div className="relative w-full grid grid-cols-4 gap-px">
      <div className="col-span-3 overflow-auto scroll-auto flex flex-col">
        <div className="w-full grid grid-cols-6 border border-b border-x-0">
          <div className=" bg-background p-2 ">Catagory 1</div>
          <div className="col-span-5 grid grid-col-1 gap-px bg-foreground">
            {Array.from({ length: 7 }).map((_, index) => (
              <div
                key={index}
                className="flex items-center justify-center bg-background p-4"
              >
                Study {index + 1}
              </div>
            ))}
          </div>
        </div>
        <div className="w-full grid grid-cols-6">
          <div className=" bg-background p-2 ">Catagory 1</div>
          <div className="col-span-5 grid grid-col-1 gap-px bg-foreground">
            {Array.from({ length: 18 }).map((_, index) => (
              <div
                key={index}
                className="flex items-center justify-center bg-background p-4"
              >
                Study {index + 1}
              </div>
            ))}
          </div>
        </div>
        
      </div>
      <div className="col-span-1 h-full p-4 flex items-center justify-center text-background bg-foreground text-xl overflow-hidden">
        <div className="w-full aspect-3/4 max-w-xs flex items-center justify-center border border-background">
        </div>
      </div>
    </div>
  );
};
