import HomeView from "@/components/home-view";
import { client } from "@/sanity/client";
import { STUDIES_INDEX_QUERY } from "@/sanity/queries";

export default async function Home() {
  const studies = await client.fetch(
    STUDIES_INDEX_QUERY,
    {},
    { next: { revalidate: 30 } }
  );

  return (
    <div className="">
      <main className="">
        <HomeView studies={studies} />
      </main>
    </div>
  );
}
