import Link from "next/link";
import React from "react";
import type { CATEGORIES_WITH_STUDIES_QUERY_RESULT } from "../../sanity.types";

type IndexListProps = {
  categories: CATEGORIES_WITH_STUDIES_QUERY_RESULT;
};

export const IndexList = ({ categories }: IndexListProps) => {
  return (
    <div className="relative w-full grid grid-cols-3 gap-px">
      <div className="col-span-2 overflow-auto scroll-auto flex flex-col no-scrollbar">
        {categories.map((category) => (
          <div key={category._id} className="w-full grid grid-cols-6 border-b border-foreground/10">
            <div className="bg-background p-2">{category.title}</div>
            <div className="col-span-5 grid grid-cols-1 gap-px bg-foreground">
              {category.studies.map((study) => (
                <Link
                  key={study._id}
                  href={`/study/${study.slug}`}
                  className="flex items-center bg-background p-3 px-6 hover:bg-foreground hover:text-background transition-colors"
                >
                  {study.title}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="col-span-1 h-full p-4 flex items-center justify-center text-xl overflow-hidden">
        <div className="w-full aspect-3/4 max-w-xs flex items-center justify-center border border-foreground/20">
        </div>
      </div>
    </div>
  );
};
