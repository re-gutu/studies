import React from "react";
import Intro from "./intro";
import { IndexView } from "./index-view";
import type { STUDIES_INDEX_QUERY_RESULT } from "../../sanity.types";

type HomeViewProps = {
  studies: STUDIES_INDEX_QUERY_RESULT;
};

const HomeView = ({ studies }: HomeViewProps) => {
  return (
    <div className="w-full h-screen min-h-screen p-0">
      <Intro />
      <IndexView studies={studies} />
    </div>
  );
};

export default HomeView;
