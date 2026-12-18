import { Container, Button, headingFont } from "@/components/ui/UI";
import { Chilli } from "@/components/svg/Decorations";
export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <Chilli className="mx-auto w-24" />
      <h1 className={`${headingFont} mt-4 text-6xl font-bold text-[#C92127]`}>
        404
      </h1>
      <h2 className="mt-3 text-2xl font-bold">This page is off the menu.</h2>
      <p className="my-5 text-[#786B60]">
        Head back and explore more of SpicyVenue.
      </p>
      <Button href="/">Return home</Button>
    </Container>
  );
}
