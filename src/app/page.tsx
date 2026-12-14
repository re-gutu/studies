import HomeView from "@/components/home-view";
import { client } from "@/sanity/client";
import { CATEGORIES_WITH_STUDIES_QUERY } from "@/sanity/queries";

export default async function Home() {
  const categories = await client.fetch(
    CATEGORIES_WITH_STUDIES_QUERY,
    {},
    { next: { revalidate: 30 } }
  );

  return (
    <div className="">
      <main className="">
        <HomeView categories={categories} />
      </main>
    </div>
  );
}
