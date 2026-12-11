import React from "react";
import Intro from "./intro";
import { IndexView } from "./index-view";

const HomeView = () => {
  return (
    <div className="w-full h-screen min-h-screen">
        {/* <Intro /> */}
        <IndexView />
    </div>
  );
};

export default HomeView;
