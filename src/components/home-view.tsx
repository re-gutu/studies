import React from "react";
import Intro from "./intro";
import { IndexGrid } from "./index-grid-view";

const HomeView = () => {
  return (
    <div className="w-full h-screen">
        <Intro />
        <IndexGrid />
    </div>
  );
};

export default HomeView;
