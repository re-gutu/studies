import React from "react";
import Intro from "./intro";
import { IndexView } from "./index-view";
import type { CATEGORIES_WITH_STUDIES_QUERY_RESULT } from "../../sanity.types";

type HomeViewProps = {
  categories: CATEGORIES_WITH_STUDIES_QUERY_RESULT;
};

const HomeView = ({ categories }: HomeViewProps) => {
  return (
    <div className="w-full h-screen min-h-screen p-0">
      <Intro />
      <IndexView categories={categories} />
    </div>
  );
};

export default HomeView;
