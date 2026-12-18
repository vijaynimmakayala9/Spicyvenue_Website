import { notFound } from "next/navigation";
import { categories } from "@/data/site";
import { PageHero, Button } from "@/components/ui/UI";
import MenuBrowser from "@/components/menu/MenuBrowser";
import { metadataFor } from "@/lib/seo";
export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}
export async function generateMetadata({ params }) {
  const { category } = await params;
  const item = categories.find((c) => c.slug === category);
  return item
    ? metadataFor(
        item.name + " Menu",
        `Discover ${item.name.toLowerCase()} menu inspiration at SpicyVenue.`,
        `/menu/${item.slug}`,
      )
    : {};
}
export default async function Page({ params }) {
  const { category } = await params;
  const item = categories.find((c) => c.slug === category);
  if (!item) notFound();
  return (
    <>
      <PageHero
        variant="featured"
        eyebrow="Menu category"
        title={item.name}
        description="Explore this selection of food inspirations and customise your own menu for your next gathering."
        image={item.image}
      >
        <Button
          href="/menu"
          variant="outline"
          className="!border-white/35 !bg-white/10 !text-white hover:!border-white hover:!bg-white/20 hover:!text-white"
        >
          All dishes
        </Button>
      </PageHero>
      <MenuBrowser initial={item.slug} />
    </>
  );
}
