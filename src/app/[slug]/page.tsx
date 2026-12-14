import { cache, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { client } from "@/sanity/client";
import { urlFor } from "@/sanity/image";
import { STUDY_QUERY } from "@/sanity/queries";

const getStudy = cache(async (slug: string) => {
  return client.fetch(STUDY_QUERY, { slug }, { next: { revalidate: 30 } });
});

function isDirectVideoUrl(url: string) {
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);
}

export default function StudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="h-screen flex flex-col">
      <div className="shrink-0 w-full grid grid-cols-6 bg-background">
        <div className="col-span-4 p-1 pl-8">
          <Link href="/" className="hover:underline">
            &larr; Studies
          </Link>
        </div>
        <Suspense fallback={<StudyLinksFallback />}>
          <StudyLinks params={params} />
        </Suspense>
      </div>

      <Suspense fallback={<StudyContentFallback />}>
        <StudyContent params={params} />
      </Suspense>
    </div>
  );
}

function StudyLinksFallback() {
  return (
    <>
      <div className="text-left p-1">
        <span className="opacity-40">Live</span>
      </div>
      <div className="text-left p-1">
        <span className="opacity-40">Source</span>
      </div>
    </>
  );
}

async function StudyLinks({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = await getStudy(slug);

  if (!study) return <StudyLinksFallback />;

  return (
    <>
      <div className="text-left p-1">
        {study.liveUrl ? (
          <a
            href={study.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Live &nearr;
          </a>
        ) : (
          <span className="opacity-40">Live</span>
        )}
      </div>
      <div className="text-left p-1">
        {study.sourceUrl ? (
          <a
            href={study.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Source &nearr;
          </a>
        ) : (
          <span className="opacity-40">Source</span>
        )}
      </div>
    </>
  );
}

function StudyContentFallback() {
  return (
    <>
      <div className="shrink-0 w-full p-6 pl-8 flex items-center justify-between bg-background border border-y border-x-0">
        <div className="h-7 w-48 bg-foreground/10" />
        <div className="h-4 w-24 bg-foreground/10" />
      </div>
      <div className="bg-foreground flex-1 min-h-0 flex">
        <div className="w-full grid grid-cols-6 gap-px">
          <div className="col-span-2 bg-background p-8 space-y-6">
            <div className="h-4 w-full bg-foreground/10" />
            <div className="h-4 w-5/6 bg-foreground/10" />
            <div className="h-4 w-2/3 bg-foreground/10" />
          </div>
          <div className="col-span-4 bg-background" />
        </div>
      </div>
    </>
  );
}

async function StudyContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = await getStudy(slug);

  if (!study) notFound();

  return (
    <>
      <div className="shrink-0 w-full p-6 pl-8 flex items-center justify-between bg-background border border-y border-x-0">
        <h1 className="text-xl font-medium">{study.title}</h1>
        <div className="flex items-center gap-4 text-sm opacity-70">
          {study.pinned && (
            <span className="uppercase tracking-wider text-xs">Pinned</span>
          )}
          {study.studyDate && <span>{study.studyDate}</span>}
        </div>
      </div>

      <div className="bg-foreground flex-1 min-h-0 flex">
        <div className="w-full grid grid-cols-6 gap-px">
          <div className="col-span-2 bg-background p-8 overflow-auto space-y-6">
            {study.details ? (
              <p className="leading-relaxed whitespace-pre-line">
                {study.details}
              </p>
            ) : (
              <p className="opacity-60">No details added yet.</p>
            )}

            {study.tags && study.tags.length > 0 && (
              <div>
                <h2 className="text-xs uppercase tracking-wider opacity-60 mb-2">
                  Tags
                </h2>
                <div className="flex flex-wrap gap-2">
                  {study.tags.map((tag) => (
                    <span
                      key={tag._id}
                      className="text-xs px-2 py-1 border border-foreground/20"
                    >
                      {tag.title}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {study.technologies && study.technologies.length > 0 && (
              <div>
                <h2 className="text-xs uppercase tracking-wider opacity-60 mb-2">
                  Technologies
                </h2>
                <div className="flex flex-wrap gap-2">
                  {study.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 bg-foreground/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="col-span-4 bg-foreground overflow-auto">
            <div className="w-full h-full min-h-0 grid grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-px">
              {study.visuals && study.visuals.length > 0 ? (
                study.visuals.map((visual, index) => (
                  <figure
                    key={visual._key}
                    className="relative w-full h-full min-h-64 flex flex-col justify-between bg-background p-4"
                  >
                    <div className="relative flex-1 min-h-48 w-full overflow-hidden">
                      {visual.mediaType === "video" && visual.videoUrl ? (
                        isDirectVideoUrl(visual.videoUrl) ? (
                          <video
                            src={visual.videoUrl}
                            controls
                            playsInline
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center border border-foreground/15 p-4 text-center">
                            <a
                              href={visual.videoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline text-sm"
                            >
                              Watch Video &nearr;
                            </a>
                          </div>
                        )
                      ) : visual.image?.asset ? (
                        <Image
                          src={urlFor(visual.image).width(900).url()}
                          alt={
                            visual.alt ??
                            visual.caption ??
                            `Visual ${index + 1}`
                          }
                          fill
                          sizes="(max-width: 1024px) 50vw, 25vw"
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center opacity-50 text-sm">
                          Visual {index + 1}
                        </div>
                      )}
                    </div>
                    {visual.caption && (
                      <figcaption className="mt-2 text-xs opacity-70">
                        {visual.caption}
                      </figcaption>
                    )}
                  </figure>
                ))
              ) : study.cover?.asset ? (
                <figure className="col-span-full relative w-full h-full min-h-64 bg-background p-4">
                  <div className="relative w-full h-full min-h-64">
                    <Image
                      src={urlFor(study.cover).width(1200).url()}
                      alt={study.cover.alt ?? study.title ?? "Study cover"}
                      fill
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className="object-contain"
                    />
                  </div>
                </figure>
              ) : (
                <div className="col-span-full flex items-center justify-center bg-background p-6 opacity-60">
                  No visuals added yet.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
