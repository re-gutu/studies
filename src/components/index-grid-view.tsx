import Image from "next/image";
import { urlFor } from "@/sanity/image";
import type { STUDIES_INDEX_QUERY_RESULT } from "../../sanity.types";

type IndexGridProps = {
  studies: STUDIES_INDEX_QUERY_RESULT;
};

export const IndexGrid = ({ studies }: IndexGridProps) => {
  return (
    <div className="relative w-full overflow-auto scroll-auto no-scrollbar">
      <div className="w-full min-h-screen">
        <div className="bg-foreground">
          <div className="w-full grid grid-cols-2 lg:grid-cols-6 gap-px">
            {studies.map((study) => (
              <div
                key={study._id}
                className="group relative aspect-3/4 flex flex-col justify-between bg-background overflow-hidden"
              >
                {study.visual?.image?.asset && (
                  <Image
                    src={urlFor(study.visual.image).width(600).height(800).url()}
                    alt={study.visual.alt ?? study.title ?? "Study cover"}
                    fill
                    sizes="(max-width: 1024px) 50vw, 16vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
                <div className="relative z-10 flex items-center justify-between p-3 text-xs bg-background/85">
                  <span>{study.studyDate ?? ""}</span>
                  {study.pinned && (
                    <span className="uppercase tracking-wider font-medium">
                      Pinned
                    </span>
                  )}
                </div>
                <div className="relative z-10 p-3 bg-background/90">
                  <div className="font-medium leading-snug">{study.title}</div>
                  {study.tags && study.tags.length > 0 && (
                    <div className="mt-1 flex flex-wrap gap-1 text-xs opacity-70">
                      {study.tags.map((tag) => (
                        <span key={tag._id}>#{tag.name}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
