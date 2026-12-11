import React from "react";

const page = () => {
  return (
    <div className="h-screen flex flex-col">
      <div>
        <div className="shrink-0 w-full grid grid-cols-6 gap- bg-background">
          <div className="col-span-4 p-1 pl-8">Navigation</div>
          <button className="text-left ">Button</button>
          <button className="text-left ">Button</button>
        </div>
        <div className="w-full p-6 pl-8 flex items-center justify- bg-background border border-y border-x-0">
          Title
        </div>
      </div>
      <div className="bg-foreground flex-1 min-h-0 flex ">
        <div className="w-full grid grid-cols-6 gap-px">
          <div className="col-span-2 bg-background p-8">Detail Contents</div>
          <div className="col-span-4 bg-foreground">
            <div className="w-full h-full min-h-0 grid grid-cols-3 grid-rows-2 gap-px">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="w-full h-full flex items-center justify- aspect- bg-background p-3 px-6"
                >
                  Visual {index + 1}
                </div>
              ))}{" "}
              {/* <div className="w-full aspect-3/4 max-w-xl flex items-center justify-center border border-"></div> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
