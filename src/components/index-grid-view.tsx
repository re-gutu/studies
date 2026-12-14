import Link from "next/link";
import React from "react";
import type { CATEGORIES_WITH_STUDIES_QUERY_RESULT } from "../../sanity.types";

type IndexGridProps = {
  categories: CATEGORIES_WITH_STUDIES_QUERY_RESULT;
};

export const IndexGrid = ({ categories }: IndexGridProps) => {
  return (
    <div className="relative w-full overflow-auto scroll-auto no-scrollbar">
      <div className="w-full min-h-screen">
        <div className="bg-foreground">
          <div className="w-full grid grid-cols-2 lg:grid-cols-6 gap-px">
            {categories.map((category) => (
              <React.Fragment key={category._id}>
                <div className="aspect-3/4 flex items-center justify-center bg-background p-4 text-center">
                  [ {category.title} ]
                </div>
                {category.studies.map((study) => (
                  <Link
                    key={study._id}
                    href={`/study/${study.slug}`}
                    className="aspect-3/4 flex items-center justify-center bg-background p-4 text-center hover:bg-foreground hover:text-background transition-colors"
                  >
                    {study.title}
                  </Link>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
