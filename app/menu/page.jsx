import { Button, PageHero } from "@/components/ui/UI";
import MenuBrowser from "@/components/menu/MenuBrowser";
import FinalCTA from "@/components/home/FinalCTA";
import { metadataFor } from "@/lib/seo";
export const metadata = metadataFor(
  "Explore Our Menu",
  "Explore Indian cuisines and menu inspirations for your catering enquiry.",
  "/menu",
);
export default function Page() {
  return (
    <>
      <PageHero
        variant="featured"
        eyebrow="Explore our menu"
        title={
          <>
            Flavours worth{" "}
            <span className="text-[#F7BA65]">sharing.</span>
          </>
        }
        description="Browse Indian favourites, filter by cuisine and food preference, and build a menu inspiration for your gathering."
        image="/images/biryani.webp"
      >
        <Button href="/get-quote">Plan your menu</Button>
      </PageHero>
      <MenuBrowser />
      <FinalCTA />
    </>
  );
}
