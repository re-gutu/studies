import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "next-sanity";
import { client } from "@/sanity/client";
import { urlFor } from "@/sanity/image";
import { STUDY_QUERY } from "@/sanity/queries";

export default async function StudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = await client.fetch(
    STUDY_QUERY,
    { slug },
    { next: { revalidate: 30 } }
  );

  if (!study) return notFound();

  return (
    <div className="h-screen flex flex-col">
      <div>
        <div className="shrink-0 w-full grid grid-cols-6 bg-background">
          <div className="col-span-4 p-1 pl-8">
            <Link href="/" className="hover:underline">
              &larr; Studies
            </Link>
          </div>
          <div className="text-left p-1 opacity-70">
            {study.category?.title ?? "Uncategorized"}
          </div>
          <div className="text-left p-1" />
        </div>
        <div className="w-full p-6 pl-8 flex items-center bg-background border border-y border-x-0">
          <h1 className="text-xl font-medium">{study.title}</h1>
        </div>
      </div>
      <div className="bg-foreground flex-1 min-h-0 flex">
        <div className="w-full grid grid-cols-6 gap-px">
          <div className="col-span-2 bg-background p-8 overflow-auto space-y-4">
            {Array.isArray(study.body) && study.body.length > 0 ? (
              <PortableText value={study.body} />
            ) : (
              <p className="opacity-60">No detail contents yet.</p>
            )}
          </div>
          <div className="col-span-4 bg-foreground">
            <div className="w-full h-full min-h-0 grid grid-cols-3 grid-rows-2 gap-px">
              {study.visuals && study.visuals.length > 0 ? (
                study.visuals.map((visual, index) => (
                  <div
                    key={visual._key}
                    className="relative w-full h-full flex flex-col items-center justify-center bg-background p-3 px-6"
                  >
                    {visual.asset ? (
                      <Image
                        src={urlFor(visual).width(800).height(600).url()}
                        alt={visual.alt ?? `Visual ${index + 1}`}
                        width={800}
                        height={600}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span>Visual {index + 1}</span>
                    )}
                    {visual.caption && (
                      <span className="mt-2 text-xs opacity-70">
                        {visual.caption}
                      </span>
                    )}
                  </div>
                ))
              ) : (
                <div className="col-span-3 row-span-2 flex items-center justify-center bg-background p-6 opacity-60">
                  Add visuals to this study in Sanity Studio.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
