import {
  Container,
  SectionHeading,
  Photo,
  Button,
  headingFont,
} from "@/components/ui/UI";
import { Reveal, Parallax } from "@/components/animations/Motion";
export default function Experiences() {
  return (
    <section className="py-12 sm:py-16 lg:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Everyday and extraordinary"
            title={
              <>
                Made for <span className="text-[#C92127]">your table.</span>
              </>
            }
          />
        </Reveal>
        <div className="mt-7 grid gap-4 sm:mt-10 sm:gap-5 md:grid-cols-[1fr_1fr]">
          <Reveal>
            <div className="group flex h-full flex-col overflow-hidden rounded-[24px] sm:rounded-[30px] border border-[#E9DED2] bg-[#FFF8EF]">
              <Parallax className="aspect-[1.8]">
                <Photo
                  src="/images/corporate.webp"
                  alt="Healthy office lunch buffet"
                  className="h-full"
                />
              </Parallax>
              <div className="flex flex-1 flex-col p-5 sm:p-7 lg:p-9">
                <h3 className={`${headingFont} text-3xl font-bold sm:text-4xl`}>
                  Feed your team, beautifully.
                </h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-[#786B60]">
                  Flexible meal programmes for offices, hostels and
                  institutions. Build your recurring plan around your people.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <Button href="/catering/corporate" variant="green">
                    Corporate meals
                  </Button>
                  <Button href="/catering/hostel" variant="outline">
                    Hostel catering
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="group flex h-full flex-col overflow-hidden rounded-[24px] sm:rounded-[30px] border border-[#E9DED2] bg-[#FDE8E5]">
              <Parallax className="aspect-[1.8]">
                <Photo
                  src="/images/wedding.webp"
                  alt="Elegant wedding buffet arrangement"
                  className="h-full"
                />
              </Parallax>
              <div className="flex flex-1 flex-col p-5 sm:p-7 lg:p-9">
                <h3 className={`${headingFont} text-3xl font-bold sm:text-4xl`}>
                  Make moments unforgettable.
                </h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-[#786B60]">
                  From traditional weddings to intimate celebrations, create a
                  gathering with a menu worthy of the moment.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <Button href="/catering/wedding">Wedding catering</Button>
                  <Button href="/catering/events" variant="outline">
                    Private events
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
